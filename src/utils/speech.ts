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

const rawAudioCache = new Map<string, ArrayBuffer>();
const decodedAudioCache = new Map<string, AudioBuffer>();
const inFlightFetches = new Map<string, Promise<ArrayBuffer>>();

let cachedJaVoice: SpeechSynthesisVoice | null = null;
let audioCtx: AudioContext | null = null;
let activeSource: AudioBufferSourceNode | null = null;
let sharedAudio: HTMLAudioElement | null = null;
let activeBlobUrl: string | null = null;
let activeUtterance: SpeechSynthesisUtterance | null = null;
let pendingWebSpeechTimer: number | null = null;
let playRequestId = 0;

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

export function resolveSpeechText(phraseOrText: JpPhrase | string): string {
  if (typeof phraseOrText !== 'string') {
    return toSpeechText(phraseOrText);
  }
  const cleaned = cleanSpeechText(phraseOrText);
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

function clearPendingWebSpeechTimer(): void {
  if (pendingWebSpeechTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(pendingWebSpeechTimer);
    pendingWebSpeechTimer = null;
  }
}

function stopWebAudio(): void {
  if (!activeSource) return;
  const src = activeSource;
  activeSource = null;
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
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.playbackRate.value = targetRate;
    source.connect(ctx.destination);

    activeSource = source;
    source.onended = () => {
      if (activeSource === source) {
        activeSource = null;
      }
      try {
        source.disconnect();
      } catch {
        // Ignore disconnect errors
      }
      if (reqId === playRequestId) {
        setSpeechState({
          isSpeaking: false,
          audioContextState: ctx.state,
        });
      }
    };

    source.start(0);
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
    setSpeechState({
      isSpeaking: false,
      lastError: formatError('Web Audio playback failed', err),
      audioContextState: ctx.state,
    });
    return false;
  }
}

function speakWithWebSpeech(
  text: string,
  options: SpeakOptions | undefined,
  reqId: number,
  fallbackReason?: string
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

    // Delay slightly after cancel() to avoid the Chromium race where speak() is silently dropped
    const delayMs = needsCancel ? 45 : 0;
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

function playWithBlobAudio(
  bytes: ArrayBuffer,
  targetRate: number,
  reqId: number,
  text: string,
  options: SpeakOptions | undefined,
  priorReason?: string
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
    const combined = priorReason ? `${priorReason}; ${reason}` : reason;
    setSpeechState({
      isSpeaking: false,
      lastError: combined,
      audioContextState: audioCtx?.state,
    });
    speakWithWebSpeech(text, options, reqId, combined);
  };

  audio.onloadedmetadata = () => {
    if (reqId !== playRequestId) return;
    audio.playbackRate = targetRate;
  };

  audio.onplay = () => {
    if (reqId !== playRequestId) return;
    audio.playbackRate = targetRate;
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
    audio.src = blobUrl;
    audio.playbackRate = targetRate;
    if ('preservesPitch' in audio) {
      audio.preservesPitch = true;
    }

    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          if (reqId !== playRequestId) return;
          audio.playbackRate = targetRate;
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
          if (errName === 'NotAllowedError') {
            detachBlobFromAudio(blobUrl);
            // Autoplay before the first user gesture: fail quietly without wedging future clicks
            setSpeechState({
              isSpeaking: false,
              autoplayBlocked: true,
              lastError: null,
              audioContextState: audioCtx?.state,
            });
            return;
          }
          fallbackToWebSpeech(formatError('Blob audio play failed', err));
        });
    }
    return true;
  } catch (err) {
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
  resumePromise: Promise<void> | null
): Promise<void> {
  let decodedBuffer = ctx ? getLru(decodedAudioCache, url) : undefined;
  let rawBytes = getLru(rawAudioCache, url);

  if (!decodedBuffer && !rawBytes) {
    try {
      rawBytes = await fetchAudioBytes(url);
    } catch (err) {
      if (reqId !== playRequestId) return;
      const msg = formatError('Audio fetch failed', err);
      setSpeechState({
        isSpeaking: false,
        lastError: msg,
        audioContextState: ctx?.state,
      });
      speakWithWebSpeech(text, options, reqId, msg);
      return;
    }
  }

  if (reqId !== playRequestId) return;

  // Tier 1: Web Audio API (AudioContext + decodeAudioData + AudioBufferSourceNode)
  let webAudioReason: string | undefined;
  if (ctx) {
    if (!decodedBuffer && rawBytes) {
      try {
        decodedBuffer = await decodeAudioBuffer(ctx, rawBytes);
        setLru(decodedAudioCache, url, decodedBuffer, MAX_CACHE_ENTRIES);
      } catch (err) {
        webAudioReason = formatError('Web Audio decode failed', err);
      }
    }

    if (reqId !== playRequestId) return;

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

      if (reqId !== playRequestId) return;
      setSpeechState({ audioContextState: ctx.state });

      if (ctx.state === 'running') {
        if (playDecodedBuffer(ctx, decodedBuffer, targetRate, reqId)) {
          return;
        }
        webAudioReason = currentState.lastError ?? 'Web Audio playback failed';
      } else {
        webAudioReason = `AudioContext ${ctx.state}`;
      }
    }
  } else {
    webAudioReason = 'AudioContext unavailable';
  }

  // Tier 2: Blob URL <audio> fallback (no Range requests, preserves pitch)
  if (!rawBytes) {
    try {
      rawBytes = await fetchAudioBytes(url);
    } catch (err) {
      if (reqId !== playRequestId) return;
      const msg = formatError('Audio fetch failed', err);
      setSpeechState({
        isSpeaking: false,
        lastError: msg,
        audioContextState: ctx?.state,
      });
      speakWithWebSpeech(text, options, reqId, msg);
      return;
    }
  }

  if (reqId !== playRequestId) return;

  const startedBlob = playWithBlobAudio(
    rawBytes,
    targetRate,
    reqId,
    text,
    options,
    webAudioReason
  );
  if (startedBlob) {
    return;
  }

  // Tier 3: Web Speech API fallback
  setSpeechState({
    isSpeaking: false,
    lastError: webAudioReason ?? 'Audio playback unavailable',
    audioContextState: ctx?.state,
  });
  speakWithWebSpeech(text, options, reqId, webAudioReason);
}

export function speakJapanese(
  phraseOrText: JpPhrase | string,
  options?: SpeakOptions
): void {
  if (options?.enabled === false) return;
  if (typeof window === 'undefined') return;

  const text = resolveSpeechText(phraseOrText);
  if (!text) return;

  const reqId = ++playRequestId;
  stopWebAudio();
  stopHtmlAudio();
  cancelWebSpeech();

  const audioPath = lookupAudioPath(text, options?.voiceGender);
  if (
    audioPath &&
    (Boolean(getAudioContextCtor()) || typeof Audio !== 'undefined')
  ) {
    const url = resolveAudioUrl(audioPath);
    const targetRate = options?.slow ? 0.78 : 1.0;

    // Create/resume AudioContext synchronously inside the user's click gesture before any await
    const ctx = getOrCreateAudioContext();
    let resumePromise: Promise<void> | null = null;
    if (ctx && ctx.state === 'suspended') {
      resumePromise = ctx.resume().catch(() => undefined);
    }

    // Fast path: already decoded & AudioContext running -> zero-latency synchronous playback
    const cachedDecoded = ctx ? getLru(decodedAudioCache, url) : undefined;
    if (ctx && cachedDecoded && ctx.state === 'running') {
      if (playDecodedBuffer(ctx, cachedDecoded, targetRate, reqId)) {
        return;
      }
    }

    void playBundledClipAsync(
      url,
      text,
      options,
      targetRate,
      reqId,
      ctx,
      resumePromise
    );
    return;
  }

  speakWithWebSpeech(text, options, reqId);
}

export function stopJapaneseSpeech(): void {
  playRequestId++;
  stopWebAudio();
  stopHtmlAudio();
  cancelWebSpeech();
  setSpeechState({
    isSpeaking: false,
    audioContextState: audioCtx?.state,
  });
}
