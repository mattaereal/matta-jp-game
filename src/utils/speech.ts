import type { JpPhrase } from '../types/game';
import {
  AUDIO_ENGINE_ID,
  AUDIO_MANIFEST,
  MALE_AUDIO_MANIFEST,
} from '../data/audioManifest';
import { resolveAssetUrl } from './assets';
import { cleanSpeechText, toSpeechText } from './jpText';

export type AudioEngine = 'neural' | 'open-jtalk' | 'webspeech' | 'unavailable';
export type VoiceGender = 'female' | 'male';

export interface SpeakOptions {
  slow?: boolean;
  enabled?: boolean;
  voiceGender?: VoiceGender;
  delayMs?: number;
  /**
   * When true, single-character kana such as は / へ / を are pronounced as
   * literal kana sounds (/ha/, /he/, /wo/) rather than grammatical particles
   * (/wa/, /e/, /o/).
   */
  literalKana?: boolean;
}

export interface SpeechState {
  isSpeaking: boolean;
  audioEngine: AudioEngine;
  hasJapaneseWebSpeechVoice: boolean;
  autoplayBlocked: boolean;
  lastError?: string | null;
  audioContextState?: string;
}

type AudioContextCtor = typeof AudioContext;

const MAX_CACHE_ENTRIES = 80;
const KEEP_ALIVE_DITHER_AMP = 0.00025; // ~-72 dB inaudible non-zero PCM to defeat DAC/Bluetooth noise gates
const KEEP_ALIVE_WARMUP_SEC = 0.22; // 220 ms cold-channel DAC wake-up before first syllable
const START_LEAD_SEC = 0.015; // 15 ms scheduling lead
const FADE_IN_SEC = 0.012; // 12 ms smooth onset
const FADE_OUT_SEC = 0.015; // 15 ms smooth interruption fade
const FADE_OUT_STOP_SEC = 0.018; // Stop slightly after fade-out ramp completes
const KEEP_ALIVE_IDLE_MS = 8000; // Stop keep-alive after 8s of inactivity

const rawAudioCache = new Map<string, ArrayBuffer>();
const decodedAudioCache = new Map<string, AudioBuffer>();
const inFlightFetches = new Map<string, Promise<ArrayBuffer>>();

let cachedJaVoice: SpeechSynthesisVoice | null = null;
let audioCtx: AudioContext | null = null;
let activeSource: AudioBufferSourceNode | null = null;
let activeGain: GainNode | null = null;
let activeStartAt = 0;
let keepAliveBuffer: AudioBuffer | null = null;
let keepAliveBufferSampleRate = 0;
let keepAliveSource: AudioBufferSourceNode | null = null;
let keepAliveStartedAt = 0;
let keepAliveIdleTimer: number | null = null;
let sharedAudio: HTMLAudioElement | null = null;
let activeBlobUrl: string | null = null;
let activeUtterance: SpeechSynthesisUtterance | null = null;
interface BlockedSpeechRequest {
  phraseOrText: JpPhrase | string;
  options?: SpeakOptions;
}

let pendingPlayTimer: number | null = null;
let pendingPlayCancel: (() => void) | null = null;
let pendingWebSpeechTimer: number | null = null;
let playRequestId = 0;
let lastBlockedRequest: BlockedSpeechRequest | null = null;

const listeners = new Set<() => void>();

function getLru<V>(map: Map<string, V>, key: string): V | undefined {
  const val = map.get(key);
  if (val !== undefined) {
    map.delete(key);
    map.set(key, val);
  }
  return val;
}

function setLru<V>(
  map: Map<string, V>,
  key: string,
  value: V,
  limit: number
): void {
  if (map.has(key)) {
    map.delete(key);
  } else if (map.size >= limit) {
    const oldestKey = map.keys().next().value;
    if (oldestKey !== undefined) {
      map.delete(oldestKey);
    }
  }
  map.set(key, value);
}

function formatError(prefix: string, err: unknown): string {
  if (err instanceof Error && err.message) {
    return `${prefix}: ${err.message}`;
  }
  if (typeof err === 'string' && err) {
    return `${prefix}: ${err}`;
  }
  return prefix;
}

function isAutoplayBlockedError(err: unknown): boolean {
  if (err instanceof DOMException || err instanceof Error) {
    if (err.name === 'NotAllowedError') return true;
    if (
      /notallowed|user didn't interact|autoplay|gesture|play\(\) failed because/i.test(
        err.message
      )
    ) {
      return true;
    }
  }
  return false;
}

function getAudioContextCtor(): AudioContextCtor | null {
  if (typeof window === 'undefined') return null;
  const win = window as Window &
    typeof globalThis & { webkitAudioContext?: AudioContextCtor };
  return win.AudioContext ?? win.webkitAudioContext ?? null;
}

function hasBundledClips(): boolean {
  return Object.keys(AUDIO_MANIFEST).length > 0;
}

function getJapaneseVoice(
  voiceGender?: VoiceGender
): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return null;
  }
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return cachedJaVoice;

  const jaVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('ja'));
  if (!jaVoices.length) {
    cachedJaVoice = null;
    return null;
  }

  const genderPreferred =
    voiceGender === 'male'
      ? jaVoices.find((v) => /keita|otoya|ichiro|hattori/i.test(v.name))
      : jaVoices.find((v) => /nanami|kyoko|haruka|ayumi|o-ren/i.test(v.name));

  const preferred =
    genderPreferred ||
    jaVoices.find((v) => /google|kyoko|haruka|nanami|o-ren/i.test(v.name)) ||
    jaVoices[0] ||
    null;

  cachedJaVoice = preferred;
  return preferred;
}

function detectInitialEngine(): AudioEngine {
  if (typeof window === 'undefined') {
    return hasBundledClips() ? AUDIO_ENGINE_ID : 'unavailable';
  }
  if (
    hasBundledClips() &&
    (Boolean(getAudioContextCtor()) || typeof Audio !== 'undefined')
  ) {
    return AUDIO_ENGINE_ID;
  }
  if ('speechSynthesis' in window) {
    return 'webspeech';
  }
  return 'unavailable';
}

let currentState: SpeechState = {
  isSpeaking: false,
  audioEngine: detectInitialEngine(),
  hasJapaneseWebSpeechVoice: Boolean(getJapaneseVoice()),
  autoplayBlocked: false,
  lastError: null,
  audioContextState: undefined,
};

function setSpeechState(patch: Partial<SpeechState>): void {
  const next: SpeechState = { ...currentState, ...patch };
  if (
    next.isSpeaking === currentState.isSpeaking &&
    next.audioEngine === currentState.audioEngine &&
    next.hasJapaneseWebSpeechVoice === currentState.hasJapaneseWebSpeechVoice &&
    next.autoplayBlocked === currentState.autoplayBlocked &&
    next.lastError === currentState.lastError &&
    next.audioContextState === currentState.audioContextState
  ) {
    return;
  }
  currentState = next;
  for (const listener of listeners) {
    listener();
  }
}

export function getSpeechState(): SpeechState {
  return currentState;
}

export function subscribeSpeechState(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  const refreshVoices = () => {
    const voice = getJapaneseVoice();
    setSpeechState({ hasJapaneseWebSpeechVoice: Boolean(voice) });
  };
  window.speechSynthesis.onvoiceschanged = refreshVoices;
  refreshVoices();
}

// Passively unlock an existing suspended AudioContext on any user gesture
if (typeof window !== 'undefined') {
  const unlockAudioContext = () => {
    if (audioCtx && audioCtx.state === 'suspended') {
      void audioCtx.resume().catch(() => undefined);
    }
  };
  window.addEventListener('pointerdown', unlockAudioContext, {
    capture: true,
    passive: true,
  });
  window.addEventListener('keydown', unlockAudioContext, {
    capture: true,
    passive: true,
  });
}

// Immediately release the inaudible keep-alive stream when the tab is hidden to save battery
if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      stopKeepAlive();
    }
  });
}

function getOrCreateAudioContext(): AudioContext | null {
  if (audioCtx && audioCtx.state !== 'closed') {
    return audioCtx;
  }
  const Ctor = getAudioContextCtor();
  if (!Ctor) return null;

  try {
    const ctx = new Ctor();
    ctx.onstatechange = () => {
      if (audioCtx === ctx) {
        if (ctx.state !== 'running') {
          stopKeepAlive();
        }
        setSpeechState({ audioContextState: ctx.state });
      }
    };
    audioCtx = ctx;
    setSpeechState({ audioContextState: ctx.state });
    return ctx;
  } catch (err) {
    setSpeechState({ lastError: formatError('AudioContext init failed', err) });
    return null;
  }
}

export function resolveSpeechText(
  phraseOrText: JpPhrase | string,
  literalKana?: boolean
): string {
  if (typeof phraseOrText !== 'string') {
    if (literalKana) {
      const literalSource = cleanSpeechText(
        phraseOrText.tts ?? (phraseOrText.kana || phraseOrText.ruby)
      );
      if (literalSource === 'は') return 'ハ';
      if (literalSource === 'へ') return 'ヘ';
      if (literalSource === 'を') return 'ヲ';
    }
    return toSpeechText(phraseOrText);
  }
  const cleaned = cleanSpeechText(phraseOrText);
  if (literalKana) {
    if (cleaned === 'は') return 'ハ';
    if (cleaned === 'へ') return 'ヘ';
    if (cleaned === 'を') return 'ヲ';
    return cleaned;
  }
  if (cleaned === 'は') return 'わ';
  if (cleaned === 'へ') return 'え';
  if (cleaned === 'を') return 'お';
  return cleaned;
}

function lookupAudioPath(
  text: string,
  voiceGender?: VoiceGender
): string | undefined {
  if (voiceGender === 'male') {
    return MALE_AUDIO_MANIFEST[text] ?? AUDIO_MANIFEST[text];
  }
  return AUDIO_MANIFEST[text] ?? MALE_AUDIO_MANIFEST[text];
}

function resolveAudioUrl(clipIdOrPath: string): string {
  const assetPath = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(clipIdOrPath)
    ? clipIdOrPath
    : clipIdOrPath.startsWith('/')
      ? clipIdOrPath
      : `/audio/${clipIdOrPath}.mp3`;
  const resolved = resolveAssetUrl(assetPath);

  if (typeof document !== 'undefined' && document.baseURI) {
    try {
      return new URL(resolved, document.baseURI).toString();
    } catch {
      // Fallback to resolved path
    }
  }
  return resolved;
}

function fetchAudioBytes(url: string): Promise<ArrayBuffer> {
  const cached = getLru(rawAudioCache, url);
  if (cached) {
    return Promise.resolve(cached);
  }

  const existing = inFlightFetches.get(url);
  if (existing) {
    return existing;
  }

  const fetchPromise = fetch(url, { credentials: 'same-origin' })
    .then(async (response) => {
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const contentType = response.headers.get('content-type') || '';
      if (contentType.toLowerCase().includes('text/html')) {
        throw new Error('Unexpected HTML response');
      }
      const bytes = await response.arrayBuffer();
      if (bytes.byteLength === 0) {
        throw new Error('Empty audio payload');
      }
      setLru(rawAudioCache, url, bytes, MAX_CACHE_ENTRIES);
      return bytes;
    })
    .finally(() => {
      inFlightFetches.delete(url);
    });

  inFlightFetches.set(url, fetchPromise);
  return fetchPromise;
}

function decodeAudioBuffer(
  ctx: AudioContext,
  bytes: ArrayBuffer
): Promise<AudioBuffer> {
  // Always slice because decodeAudioData detaches the passed ArrayBuffer
  const copy = bytes.slice(0);
  return new Promise<AudioBuffer>((resolve, reject) => {
    let settled = false;
    const onSuccess = (buffer: AudioBuffer) => {
      if (settled) return;
      settled = true;
      resolve(buffer);
    };
    const onError = (err: unknown) => {
      if (settled) return;
      settled = true;
      reject(
        err instanceof Error ? err : new Error('Unable to decode audio data')
      );
    };

    try {
      const maybePromise = ctx.decodeAudioData(copy, onSuccess, onError);
      if (maybePromise && typeof maybePromise.then === 'function') {
        maybePromise.then(onSuccess, onError);
      }
    } catch (err) {
      onError(err);
    }
  });
}

function raceTimeout<T>(promise: Promise<T>, ms: number): Promise<T | void> {
  return new Promise<T | void>((resolve) => {
    const timer = window.setTimeout(() => resolve(undefined), ms);
    promise.then(
      (val) => {
        window.clearTimeout(timer);
        resolve(val);
      },
      () => {
        window.clearTimeout(timer);
        resolve(undefined);
      }
    );
  });
}

function getSharedAudio(): HTMLAudioElement {
  if (!sharedAudio) {
    sharedAudio = new Audio();
    sharedAudio.preload = 'auto';
  }
  return sharedAudio;
}

function revokeActiveBlobUrl(): void {
  if (activeBlobUrl) {
    try {
      URL.revokeObjectURL(activeBlobUrl);
    } catch {
      // Ignore revoke errors
    }
    activeBlobUrl = null;
  }
}

function clearPendingPlayTimer(): void {
  if (pendingPlayTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(pendingPlayTimer);
    pendingPlayTimer = null;
  }
  if (pendingPlayCancel) {
    const cancel = pendingPlayCancel;
    pendingPlayCancel = null;
    cancel();
  }
}

function waitForEarliestPlay(
  earliestPlayAt: number,
  reqId: number
): Promise<boolean> {
  if (reqId !== playRequestId) {
    return Promise.resolve(false);
  }
  if (earliestPlayAt <= 0 || typeof window === 'undefined') {
    return Promise.resolve(true);
  }
  const remaining = Math.ceil(earliestPlayAt - performance.now());
  if (remaining <= 0) {
    return Promise.resolve(true);
  }
  clearPendingPlayTimer();
  return new Promise<boolean>((resolve) => {
    let settled = false;
    const finish = (ok: boolean) => {
      if (settled) return;
      settled = true;
      resolve(ok);
    };
    pendingPlayCancel = () => finish(false);
    pendingPlayTimer = window.setTimeout(() => {
      pendingPlayTimer = null;
      pendingPlayCancel = null;
      finish(reqId === playRequestId);
    }, remaining);
  });
}

function clearPendingWebSpeechTimer(): void {
  if (pendingWebSpeechTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(pendingWebSpeechTimer);
    pendingWebSpeechTimer = null;
  }
}

function clearKeepAliveIdleTimer(): void {
  if (keepAliveIdleTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(keepAliveIdleTimer);
    keepAliveIdleTimer = null;
  }
}

function getOrCreateKeepAliveBuffer(ctx: AudioContext): AudioBuffer {
  const sampleRate = ctx.sampleRate || 44100;
  if (keepAliveBuffer && keepAliveBufferSampleRate === sampleRate) {
    return keepAliveBuffer;
  }
  const frameCount = Math.max(1, Math.round(sampleRate));
  const buffer = ctx.createBuffer(1, frameCount, sampleRate);
  const channel = buffer.getChannelData(0);
  for (let i = 0; i < frameCount; i++) {
    channel[i] = (Math.random() * 2 - 1) * KEEP_ALIVE_DITHER_AMP;
  }
  keepAliveBuffer = buffer;
  keepAliveBufferSampleRate = sampleRate;
  return buffer;
}

function stopKeepAlive(): void {
  clearKeepAliveIdleTimer();
  if (!keepAliveSource) return;
  const src = keepAliveSource;
  keepAliveSource = null;
  keepAliveStartedAt = 0;
  src.onended = null;
  try {
    src.stop();
  } catch {
    // Source may already be stopped
  }
  try {
    src.disconnect();
  } catch {
    // Ignore disconnect errors
  }
}

function scheduleKeepAliveIdleStop(): void {
  clearKeepAliveIdleTimer();
  if (!keepAliveSource || typeof window === 'undefined') return;
  keepAliveIdleTimer = window.setTimeout(() => {
    keepAliveIdleTimer = null;
    if (!activeSource && (!sharedAudio || sharedAudio.paused)) {
      stopKeepAlive();
    }
  }, KEEP_ALIVE_IDLE_MS);
}

function ensureKeepAliveRunning(ctx: AudioContext): boolean {
  if (ctx.state !== 'running') return false;
  clearKeepAliveIdleTimer();
  if (keepAliveSource) {
    if (keepAliveSource.context === ctx) {
      return true;
    }
    stopKeepAlive();
  }
  try {
    const buffer = getOrCreateKeepAliveBuffer(ctx);
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    src.connect(ctx.destination);
    src.onended = () => {
      if (keepAliveSource === src) {
        keepAliveSource = null;
        keepAliveStartedAt = 0;
      }
      try {
        src.disconnect();
      } catch {
        // Ignore disconnect errors
      }
    };
    const startedAt = ctx.currentTime;
    src.start(startedAt);
    keepAliveSource = src;
    keepAliveStartedAt = startedAt;
    return true;
  } catch {
    return false;
  }
}

function stopWebAudio(): void {
  const src = activeSource;
  const gain = activeGain;
  const startAt = activeStartAt;
  activeSource = null;
  activeGain = null;
  activeStartAt = 0;

  if (!src) {
    if (gain) {
      try {
        gain.disconnect();
      } catch {
        // Ignore disconnect errors
      }
    }
    return;
  }

  src.onended = null;
  const ctx = src.context;

  if (gain && ctx.state === 'running' && ctx.currentTime >= startAt) {
    try {
      const now = ctx.currentTime;
      const currentGain = Math.max(0.0001, Math.min(1, gain.gain.value));
      gain.gain.cancelScheduledValues(now);
      gain.gain.setValueAtTime(currentGain, now);
      gain.gain.linearRampToValueAtTime(0.0001, now + FADE_OUT_SEC);
      src.onended = () => {
        try {
          src.disconnect();
        } catch {
          // Ignore disconnect errors
        }
        try {
          gain.disconnect();
        } catch {
          // Ignore disconnect errors
        }
      };
      src.stop(now + FADE_OUT_STOP_SEC);
      return;
    } catch {
      // Fallback to immediate stop below
    }
  }

  try {
    src.stop();
  } catch {
    // Source may already be stopped
  }
  try {
    src.disconnect();
  } catch {
    // Ignore disconnect errors
  }
  if (gain) {
    try {
      gain.disconnect();
    } catch {
      // Ignore disconnect errors
    }
  }
}

function cancelWebSpeech(): void {
  clearPendingWebSpeechTimer();
  if (activeUtterance) {
    activeUtterance.onstart = null;
    activeUtterance.onend = null;
    activeUtterance.onerror = null;
    activeUtterance = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      const synth = window.speechSynthesis;
      if (synth.speaking || synth.pending) {
        synth.cancel();
      }
    } catch {
      // Ignore synthesis cancel errors in restricted browsers
    }
  }
}

function detachBlobFromAudio(blobUrl: string): void {
  if (activeBlobUrl !== blobUrl) return;
  if (sharedAudio) {
    sharedAudio.onloadedmetadata = null;
    sharedAudio.onplay = null;
    sharedAudio.onended = null;
    sharedAudio.onerror = null;
    try {
      sharedAudio.pause();
      sharedAudio.removeAttribute('src');
      sharedAudio.load();
    } catch {
      // Ignore pause/reset errors when detaching blob src
    }
  }
  revokeActiveBlobUrl();
}

function stopHtmlAudio(): void {
  if (sharedAudio) {
    sharedAudio.onloadedmetadata = null;
    sharedAudio.onplay = null;
    sharedAudio.onended = null;
    sharedAudio.onerror = null;
    try {
      sharedAudio.pause();
      if (activeBlobUrl) {
        sharedAudio.removeAttribute('src');
        sharedAudio.load();
      } else {
        sharedAudio.currentTime = 0;
      }
    } catch {
      // Ignore pause/seek errors when no media is loaded
    }
  }
  revokeActiveBlobUrl();
}

function playDecodedBuffer(
  ctx: AudioContext,
  buffer: AudioBuffer,
  targetRate: number,
  reqId: number
): boolean {
  try {
    stopWebAudio();
    const keepAliveReady = ensureKeepAliveRunning(ctx);
    const source = ctx.createBufferSource();
    const gain = ctx.createGain();
    source.buffer = buffer;
    source.playbackRate.value = targetRate;

    const now = ctx.currentTime;
    const startAt = keepAliveReady
      ? Math.max(now + START_LEAD_SEC, keepAliveStartedAt + KEEP_ALIVE_WARMUP_SEC)
      : now + START_LEAD_SEC;

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.setValueAtTime(0.0001, startAt);
    gain.gain.linearRampToValueAtTime(1, startAt + FADE_IN_SEC);

    source.connect(gain);
    gain.connect(ctx.destination);

    activeSource = source;
    activeGain = gain;
    activeStartAt = startAt;

    source.onended = () => {
      if (activeSource === source) {
        activeSource = null;
        activeGain = null;
        activeStartAt = 0;
      }
      try {
        source.disconnect();
      } catch {
        // Ignore disconnect errors
      }
      try {
        gain.disconnect();
      } catch {
        // Ignore disconnect errors
      }
      if (!activeSource) {
        scheduleKeepAliveIdleStop();
      }
      if (reqId === playRequestId) {
        setSpeechState({
          isSpeaking: false,
          audioContextState: ctx.state,
        });
      }
    };

    source.start(startAt);
    lastBlockedRequest = null;
    setSpeechState({
      isSpeaking: true,
      audioEngine: AUDIO_ENGINE_ID,
      autoplayBlocked: false,
      lastError: null,
      audioContextState: ctx.state,
    });
    return true;
  } catch (err) {
    stopWebAudio();
    scheduleKeepAliveIdleStop();
    setSpeechState({
      isSpeaking: false,
      lastError: formatError('Web Audio playback failed', err),
      audioContextState: ctx.state,
    });
    return false;
  }
}

function markAutoplayBlocked(
  request: BlockedSpeechRequest,
  ctxState?: string
): void {
  lastBlockedRequest = request;
  setSpeechState({
    isSpeaking: false,
    autoplayBlocked: true,
    lastError: null,
    audioContextState: ctxState ?? audioCtx?.state,
  });
}

function speakWithWebSpeech(
  text: string,
  options: SpeakOptions | undefined,
  reqId: number,
  fallbackReason?: string,
  earliestPlayAt = 0,
  request?: BlockedSpeechRequest
): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    if (reqId === playRequestId) {
      setSpeechState({
        isSpeaking: false,
        audioEngine: 'unavailable',
        lastError: fallbackReason ?? 'Speech synthesis unavailable',
        audioContextState: audioCtx?.state,
      });
    }
    return;
  }

  try {
    const synth = window.speechSynthesis;
    const needsCancel = synth.speaking || synth.pending;
    if (needsCancel) {
      synth.cancel();
    }
    synth.resume();

    const remainingDelay =
      earliestPlayAt > 0
        ? Math.max(0, Math.ceil(earliestPlayAt - performance.now()))
        : 0;
    // Delay slightly after cancel() to avoid the Chromium race where speak() is silently dropped
    const delayMs = Math.max(needsCancel ? 45 : 0, remainingDelay);
    pendingWebSpeechTimer = window.setTimeout(() => {
      pendingWebSpeechTimer = null;
      if (reqId !== playRequestId) return;

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ja-JP';
      utterance.rate = options?.slow ? 0.74 : 0.96;
      utterance.pitch = 1.02;

      const voice = getJapaneseVoice(options?.voiceGender);
      if (voice) {
        utterance.voice = voice;
      }

      utterance.onstart = () => {
        if (reqId !== playRequestId) return;
        lastBlockedRequest = null;
        setSpeechState({
          isSpeaking: true,
          audioEngine: 'webspeech',
          hasJapaneseWebSpeechVoice: Boolean(voice),
          autoplayBlocked: false,
          lastError: fallbackReason ?? null,
          audioContextState: audioCtx?.state,
        });
      };

      utterance.onend = () => {
        if (reqId !== playRequestId) return;
        activeUtterance = null;
        setSpeechState({ isSpeaking: false });
      };

      utterance.onerror = (event: SpeechSynthesisErrorEvent) => {
        if (reqId !== playRequestId) return;
        activeUtterance = null;
        if (event.error === 'not-allowed') {
          if (request) {
            markAutoplayBlocked(request);
          } else {
            setSpeechState({
              isSpeaking: false,
              autoplayBlocked: true,
              lastError: null,
              audioContextState: audioCtx?.state,
            });
          }
          return;
        }
        const ignored =
          event.error === 'canceled' || event.error === 'interrupted';
        setSpeechState({
          isSpeaking: false,
          lastError: ignored
            ? fallbackReason ?? null
            : fallbackReason ?? `Web Speech error: ${event.error}`,
        });
      };

      activeUtterance = utterance;
      setSpeechState({
        audioEngine: 'webspeech',
        hasJapaneseWebSpeechVoice: Boolean(voice),
        lastError: fallbackReason ?? null,
      });
      synth.speak(utterance);
    }, delayMs);
  } catch (err) {
    if (reqId === playRequestId) {
      setSpeechState({
        isSpeaking: false,
        lastError: fallbackReason ?? formatError('Web Speech failed', err),
      });
    }
  }
}

type PitchPreservingAudio = HTMLAudioElement & {
  preservesPitch?: boolean;
  mozPreservesPitch?: boolean;
  webkitPreservesPitch?: boolean;
};

function applyAudioPlaybackRate(
  audio: HTMLAudioElement,
  targetRate: number
): void {
  const pitchAudio = audio as PitchPreservingAudio;
  pitchAudio.preservesPitch = true;
  pitchAudio.mozPreservesPitch = true;
  pitchAudio.webkitPreservesPitch = true;
  audio.defaultPlaybackRate = targetRate;
  audio.playbackRate = targetRate;
}

function playWithBlobAudio(
  bytes: ArrayBuffer,
  targetRate: number,
  reqId: number,
  text: string,
  options: SpeakOptions | undefined,
  priorReason: string | undefined,
  request: BlockedSpeechRequest
): boolean {
  if (
    typeof Audio === 'undefined' ||
    typeof URL === 'undefined' ||
    typeof URL.createObjectURL !== 'function'
  ) {
    return false;
  }

  stopHtmlAudio();
  const audio = getSharedAudio();
  let blobUrl: string;
  try {
    const blob = new Blob([bytes], { type: 'audio/mpeg' });
    blobUrl = URL.createObjectURL(blob);
    activeBlobUrl = blobUrl;
  } catch {
    return false;
  }

  let handledFailure = false;
  const fallbackToWebSpeech = (reason: string) => {
    if (handledFailure || reqId !== playRequestId) return;
    handledFailure = true;
    detachBlobFromAudio(blobUrl);
    if (!activeSource) {
      scheduleKeepAliveIdleStop();
    }
    const combined = priorReason ? `${priorReason}; ${reason}` : reason;
    setSpeechState({
      isSpeaking: false,
      lastError: combined,
      audioContextState: audioCtx?.state,
    });
    speakWithWebSpeech(text, options, reqId, combined, 0, request);
  };

  audio.onloadedmetadata = () => {
    if (reqId !== playRequestId) return;
    applyAudioPlaybackRate(audio, targetRate);
  };

  audio.onplay = () => {
    if (reqId !== playRequestId) return;
    applyAudioPlaybackRate(audio, targetRate);
    lastBlockedRequest = null;
    setSpeechState({
      isSpeaking: true,
      audioEngine: AUDIO_ENGINE_ID,
      autoplayBlocked: false,
      lastError: null,
      audioContextState: audioCtx?.state,
    });
  };

  audio.onended = () => {
    detachBlobFromAudio(blobUrl);
    if (!activeSource) {
      scheduleKeepAliveIdleStop();
    }
    if (reqId !== playRequestId) return;
    setSpeechState({
      isSpeaking: false,
      audioContextState: audioCtx?.state,
    });
  };

  audio.onerror = () => {
    fallbackToWebSpeech('Blob audio element error');
  };

  try {
    applyAudioPlaybackRate(audio, targetRate);
    audio.src = blobUrl;
    applyAudioPlaybackRate(audio, targetRate);

    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          if (reqId !== playRequestId) return;
          applyAudioPlaybackRate(audio, targetRate);
          lastBlockedRequest = null;
          setSpeechState({
            isSpeaking: true,
            audioEngine: AUDIO_ENGINE_ID,
            autoplayBlocked: false,
            lastError: null,
            audioContextState: audioCtx?.state,
          });
        })
        .catch((err: unknown) => {
          if (reqId !== playRequestId) return;
          const errName =
            err instanceof DOMException || err instanceof Error ? err.name : '';

          if (errName === 'AbortError') {
            return;
          }
          if (isAutoplayBlockedError(err)) {
            detachBlobFromAudio(blobUrl);
            if (!activeSource) {
              scheduleKeepAliveIdleStop();
            }
            // Autoplay before the first user gesture: save request for 1-tap unlock & replay
            markAutoplayBlocked(request);
            return;
          }
          fallbackToWebSpeech(formatError('Blob audio play failed', err));
        });
    }
    return true;
  } catch (err) {
    if (isAutoplayBlockedError(err)) {
      detachBlobFromAudio(blobUrl);
      if (!activeSource) {
        scheduleKeepAliveIdleStop();
      }
      markAutoplayBlocked(request);
      return true;
    }
    fallbackToWebSpeech(formatError('Blob audio play failed', err));
    return true;
  }
}

async function playBundledClipAsync(
  url: string,
  text: string,
  options: SpeakOptions | undefined,
  targetRate: number,
  reqId: number,
  ctx: AudioContext | null,
  resumePromise: Promise<void> | null,
  earliestPlayAt: number,
  request: BlockedSpeechRequest
): Promise<void> {
  const needsPitchPreserve = Math.abs(targetRate - 1.0) > 0.001;

  // If AudioContext is already running and we have an intentional delay, start keep-alive now
  // so the hardware DAC warms up in parallel with prefetch/decode and the breathing delay.
  if (ctx && ctx.state === 'running' && earliestPlayAt > performance.now()) {
    ensureKeepAliveRunning(ctx);
  }

  let decodedBuffer =
    !needsPitchPreserve && ctx ? getLru(decodedAudioCache, url) : undefined;
  let rawBytes = getLru(rawAudioCache, url);

  if (!decodedBuffer && !rawBytes) {
    try {
      rawBytes = await fetchAudioBytes(url);
    } catch (err) {
      if (reqId !== playRequestId) {
        if (!activeSource) scheduleKeepAliveIdleStop();
        return;
      }
      if (!activeSource) scheduleKeepAliveIdleStop();
      const msg = formatError('Audio fetch failed', err);
      setSpeechState({
        isSpeaking: false,
        lastError: msg,
        audioContextState: ctx?.state,
      });
      speakWithWebSpeech(text, options, reqId, msg, earliestPlayAt, request);
      return;
    }
  }

  if (reqId !== playRequestId) {
    if (!activeSource) scheduleKeepAliveIdleStop();
    return;
  }

  // Tier 1: Web Audio API (AudioContext + decodeAudioData + AudioBufferSourceNode)
  // Used for 1.0x speed; non-1.0x slow playback bypasses this because Web Audio playbackRate shifts pitch.
  let webAudioReason: string | undefined;
  if (!needsPitchPreserve) {
    if (ctx) {
      if (!decodedBuffer && rawBytes) {
        try {
          decodedBuffer = await decodeAudioBuffer(ctx, rawBytes);
          setLru(decodedAudioCache, url, decodedBuffer, MAX_CACHE_ENTRIES);
        } catch (err) {
          webAudioReason = formatError('Web Audio decode failed', err);
        }
      }

      if (reqId !== playRequestId) {
        if (!activeSource) scheduleKeepAliveIdleStop();
        return;
      }

      if (decodedBuffer) {
        if (resumePromise && ctx.state === 'suspended') {
          await raceTimeout(resumePromise, 200);
        }
        if (ctx.state === 'suspended') {
          await raceTimeout(
            ctx.resume().catch(() => undefined),
            150
          );
        }

        if (reqId !== playRequestId) {
          if (!activeSource) scheduleKeepAliveIdleStop();
          return;
        }
        setSpeechState({ audioContextState: ctx.state });

        if (ctx.state === 'running') {
          // Warm up DAC during any remaining delayMs so playback begins right on schedule
          ensureKeepAliveRunning(ctx);
          const stillCurrent = await waitForEarliestPlay(earliestPlayAt, reqId);
          if (!stillCurrent || reqId !== playRequestId) {
            if (!activeSource) scheduleKeepAliveIdleStop();
            return;
          }
          if (ctx.state === 'running') {
            if (playDecodedBuffer(ctx, decodedBuffer, targetRate, reqId)) {
              return;
            }
            webAudioReason =
              currentState.lastError ?? 'Web Audio playback failed';
          } else {
            webAudioReason = `AudioContext ${ctx.state}`;
          }
        } else {
          webAudioReason = `AudioContext ${ctx.state}`;
        }
      }
    } else {
      webAudioReason = 'AudioContext unavailable';
    }

    if (!activeSource) {
      scheduleKeepAliveIdleStop();
    }
  } else if (ctx && ctx.state === 'running') {
    // Keep Bluetooth / hardware DAC awake in parallel while waiting for earliestPlayAt
    ensureKeepAliveRunning(ctx);
  }

  // Tier 2: Blob URL <audio> (primary pitch-preserving path for slow speed; fallback for 1.0x)
  if (!rawBytes) {
    try {
      rawBytes = await fetchAudioBytes(url);
    } catch (err) {
      if (reqId !== playRequestId) {
        if (!activeSource) scheduleKeepAliveIdleStop();
        return;
      }
      if (!activeSource) scheduleKeepAliveIdleStop();
      if (ctx && ctx.state === 'suspended') {
        markAutoplayBlocked(request, ctx.state);
        return;
      }
      const msg = formatError('Audio fetch failed', err);
      setSpeechState({
        isSpeaking: false,
        lastError: msg,
        audioContextState: ctx?.state,
      });
      speakWithWebSpeech(text, options, reqId, msg, earliestPlayAt, request);
      return;
    }
  }

  if (reqId !== playRequestId) {
    if (!activeSource) scheduleKeepAliveIdleStop();
    return;
  }

  const stillCurrentForBlob = await waitForEarliestPlay(earliestPlayAt, reqId);
  if (!stillCurrentForBlob || reqId !== playRequestId) {
    if (!activeSource) scheduleKeepAliveIdleStop();
    return;
  }

  if (ctx && ctx.state === 'running') {
    ensureKeepAliveRunning(ctx);
  }

  const startedBlob = playWithBlobAudio(
    rawBytes,
    targetRate,
    reqId,
    text,
    options,
    webAudioReason,
    request
  );
  if (startedBlob) {
    return;
  }

  if (!activeSource) {
    scheduleKeepAliveIdleStop();
  }

  // If AudioContext is suspended (autoplay blocked before user gesture), surface the
  // gentle unlock pill rather than falling back to Web Speech.
  if (ctx && ctx.state === 'suspended') {
    markAutoplayBlocked(request, ctx.state);
    return;
  }

  // Tier 3: Web Speech API fallback
  setSpeechState({
    isSpeaking: false,
    lastError: webAudioReason ?? 'Audio playback unavailable',
    audioContextState: ctx?.state,
  });
  speakWithWebSpeech(
    text,
    options,
    reqId,
    webAudioReason,
    earliestPlayAt,
    request
  );
}

export function speakJapanese(
  phraseOrText: JpPhrase | string,
  options?: SpeakOptions
): void {
  if (options?.enabled === false) return;
  if (typeof window === 'undefined') return;

  const text = resolveSpeechText(phraseOrText, options?.literalKana);
  if (!text) return;

  const request: BlockedSpeechRequest = {
    phraseOrText,
    options: options ? { ...options } : undefined,
  };

  const delayMs =
    typeof options?.delayMs === 'number' && Number.isFinite(options.delayMs)
      ? Math.max(0, options.delayMs)
      : 0;
  const earliestPlayAt = delayMs > 0 ? performance.now() + delayMs : 0;

  const reqId = ++playRequestId;
  clearPendingPlayTimer();
  stopWebAudio();
  stopHtmlAudio();
  cancelWebSpeech();

  if (delayMs > 0 && currentState.isSpeaking) {
    setSpeechState({
      isSpeaking: false,
      audioContextState: audioCtx?.state,
    });
  }

  const audioPath = lookupAudioPath(text, options?.voiceGender);
  if (
    audioPath &&
    (Boolean(getAudioContextCtor()) || typeof Audio !== 'undefined')
  ) {
    const url = resolveAudioUrl(audioPath);
    const targetRate = options?.slow ? 0.78 : 1.0;
    const needsPitchPreserve = Math.abs(targetRate - 1.0) > 0.001;

    // Create/resume AudioContext synchronously inside the user's click gesture before any await
    const ctx = getOrCreateAudioContext();
    let resumePromise: Promise<void> | null = null;
    if (ctx && ctx.state === 'suspended') {
      resumePromise = ctx.resume().catch(() => undefined);
    }

    // Fast path: already decoded & AudioContext running & no delay & 1.0x -> zero-latency synchronous playback
    if (!needsPitchPreserve) {
      const cachedDecoded = ctx ? getLru(decodedAudioCache, url) : undefined;
      if (delayMs === 0 && ctx && cachedDecoded && ctx.state === 'running') {
        if (playDecodedBuffer(ctx, cachedDecoded, targetRate, reqId)) {
          return;
        }
      }
    }

    void playBundledClipAsync(
      url,
      text,
      options,
      targetRate,
      reqId,
      ctx,
      resumePromise,
      earliestPlayAt,
      request
    );
    return;
  }

  speakWithWebSpeech(text, options, reqId, undefined, earliestPlayAt, request);
}

/**
 * Unlocks AudioContext synchronously inside a user tap gesture and immediately replays
 * the most recent autoplay-blocked speech request, if one is pending.
 */
export function unlockAndReplayBlockedSpeech(): boolean {
  if (typeof window === 'undefined') {
    lastBlockedRequest = null;
    setSpeechState({ autoplayBlocked: false });
    return false;
  }

  const ctx = getOrCreateAudioContext();
  if (ctx && ctx.state === 'suspended') {
    void ctx.resume().catch(() => undefined);
  }

  const req = lastBlockedRequest;
  lastBlockedRequest = null;
  setSpeechState({
    autoplayBlocked: false,
    lastError: null,
    audioContextState: ctx?.state ?? audioCtx?.state,
  });

  if (!req) {
    return false;
  }

  speakJapanese(req.phraseOrText, {
    ...req.options,
    delayMs: 0,
    enabled: true,
  });
  return true;
}

/**
 * Dismisses the autoplay-blocked prompt and forgets any pending blocked speech request.
 */
export function dismissAutoplayBlocked(): void {
  lastBlockedRequest = null;
  setSpeechState({
    autoplayBlocked: false,
    audioContextState: audioCtx?.state,
  });
}

export function stopJapaneseSpeech(): void {
  playRequestId++;
  lastBlockedRequest = null;
  clearPendingPlayTimer();
  stopWebAudio();
  stopHtmlAudio();
  cancelWebSpeech();
  scheduleKeepAliveIdleStop();
  setSpeechState({
    isSpeaking: false,
    autoplayBlocked: false,
    audioContextState: audioCtx?.state,
  });
}
