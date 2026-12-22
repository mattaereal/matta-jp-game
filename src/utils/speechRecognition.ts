import type { JpPhrase, Lang } from '../types/game';
import { UI_TEXT, t } from '../i18n/ui';
import { toPlainKanji } from './jpText';
import { stopJapaneseSpeech } from './speech';

export type VoiceRecognitionErrorCode =
  | 'unsupported'
  | 'not-allowed'
  | 'no-speech'
  | 'audio-capture'
  | 'network'
  | 'aborted'
  | 'unknown';

export type VoiceEvaluationTier = 'great' | 'close' | 'retry';

export interface JapaneseRecognitionCallbacks {
  onInterim?: (transcript: string) => void;
  onResult: (alternatives: string[]) => void;
  onError?: (code: VoiceRecognitionErrorCode) => void;
  onEnd?: () => void;
}

export interface JapaneseRecognitionHandle {
  stop: () => void;
  abort: () => void;
}

export interface SpokenEvaluationResult {
  score: number;
  tier: VoiceEvaluationTier;
  bestTranscript: string;
}

export interface SpokenChoiceMatch<T extends { id: string; jp: JpPhrase }> {
  matchedChoice: T | null;
  score: number;
  bestTranscript: string;
}

// Minimal browser SpeechRecognition type declarations (not always present in TS DOM lib)
interface BrowserSpeechRecognitionAlternative {
  readonly transcript: string;
  readonly confidence: number;
}

interface BrowserSpeechRecognitionResult {
  readonly isFinal: boolean;
  readonly length: number;
  [index: number]: BrowserSpeechRecognitionAlternative;
}

interface BrowserSpeechRecognitionResultList {
  readonly length: number;
  [index: number]: BrowserSpeechRecognitionResult;
}

interface BrowserSpeechRecognitionEvent {
  readonly resultIndex: number;
  readonly results: BrowserSpeechRecognitionResultList;
}

interface BrowserSpeechRecognitionErrorEvent {
  readonly error: string;
  readonly message?: string;
}

interface BrowserSpeechRecognition {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  onresult: ((event: BrowserSpeechRecognitionEvent) => void) | null;
  onerror: ((event: BrowserSpeechRecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type BrowserSpeechRecognitionCtor = new () => BrowserSpeechRecognition;

type WindowWithSpeechRecognition = Window &
  typeof globalThis & {
    SpeechRecognition?: BrowserSpeechRecognitionCtor;
    webkitSpeechRecognition?: BrowserSpeechRecognitionCtor;
  };

let activeAbortCurrent: (() => void) | null = null;

function getSpeechRecognitionCtor(): BrowserSpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const win = window as WindowWithSpeechRecognition;
  return win.SpeechRecognition ?? win.webkitSpeechRecognition ?? null;
}

export function isSpeechRecognitionSupported(): boolean {
  return Boolean(getSpeechRecognitionCtor());
}

function mapRecognitionError(rawError: string): VoiceRecognitionErrorCode {
  switch (rawError) {
    case 'not-allowed':
    case 'service-not-allowed':
      return 'not-allowed';
    case 'no-speech':
      return 'no-speech';
    case 'audio-capture':
      return 'audio-capture';
    case 'network':
      return 'network';
    case 'aborted':
      return 'aborted';
    default:
      return 'unknown';
  }
}

/**
 * Starts a single-utterance Japanese (`ja-JP`) Web Speech Recognition session.
 * Stops any ongoing TTS playback before listening so the mic never records app audio.
 */
export function startJapaneseRecognition(
  callbacks: JapaneseRecognitionCallbacks
): JapaneseRecognitionHandle {
  const Ctor = getSpeechRecognitionCtor();
  if (!Ctor) {
    callbacks.onError?.('unsupported');
    callbacks.onEnd?.();
    return {
      stop: () => undefined,
      abort: () => undefined,
    };
  }

  // Ensure Matta's own Japanese audio playback is silent before opening the microphone
  stopJapaneseSpeech();

  // Abort any prior active recognition session cleanly so two mics never compete
  if (activeAbortCurrent) {
    const prevAbort = activeAbortCurrent;
    activeAbortCurrent = null;
    prevAbort();
  }

  const rec = new Ctor();
  rec.lang = 'ja-JP';
  rec.interimResults = true;
  rec.maxAlternatives = 5;
  rec.continuous = false;

  let hasDeliveredResult = false;
  let hasErrored = false;
  let manuallyStopped = false;
  let manuallyAborted = false;
  let ended = false;
  let lastInterim = '';

  const finish = () => {
    if (ended) return;
    ended = true;
    if (activeAbortCurrent === abortSession) {
      activeAbortCurrent = null;
    }
    rec.onresult = null;
    rec.onerror = null;
    rec.onend = null;
    callbacks.onEnd?.();
  };

  const deliverResult = (alternatives: string[]) => {
    if (hasDeliveredResult) return;
    const deduped: string[] = [];
    const seen = new Set<string>();
    for (const raw of alternatives) {
      const cleaned = raw.trim();
      if (!cleaned || seen.has(cleaned)) continue;
      seen.add(cleaned);
      deduped.push(cleaned);
    }
    if (!deduped.length) return;
    hasDeliveredResult = true;
    callbacks.onResult(deduped);
  };

  rec.onresult = (event: BrowserSpeechRecognitionEvent) => {
    const results = event.results;
    if (!results || results.length === 0) return;

    const finalSegments: BrowserSpeechRecognitionResult[] = [];
    const interimParts: string[] = [];

    for (let i = 0; i < results.length; i++) {
      const res = results[i];
      if (!res || res.length === 0) continue;
      const topTranscript = res[0]?.transcript?.trim() ?? '';
      if (topTranscript) {
        interimParts.push(topTranscript);
      }
      if (res.isFinal) {
        finalSegments.push(res);
      }
    }

    const combinedInterim = interimParts.join('').trim();
    if (combinedInterim) {
      lastInterim = combinedInterim;
      if (finalSegments.length === 0) {
        callbacks.onInterim?.(combinedInterim);
      }
    }

    if (finalSegments.length > 0 && !hasDeliveredResult) {
      const prefix = finalSegments
        .slice(0, -1)
        .map((seg) => seg[0]?.transcript?.trim() ?? '')
        .join('');
      const lastFinal = finalSegments[finalSegments.length - 1];
      const alternatives: string[] = [];
      for (let j = 0; j < lastFinal.length; j++) {
        const alt = lastFinal[j]?.transcript?.trim();
        if (alt) {
          alternatives.push(`${prefix}${alt}`);
        }
      }
      if (alternatives.length > 0) {
        deliverResult(alternatives);
      }
    }
  };

  rec.onerror = (event: BrowserSpeechRecognitionErrorEvent) => {
    const code = mapRecognitionError(event.error);
    if (manuallyAborted && code === 'aborted') {
      return;
    }
    if (manuallyStopped && code === 'no-speech' && lastInterim) {
      return;
    }
    if (hasDeliveredResult) {
      return;
    }
    hasErrored = true;
    callbacks.onError?.(code);
  };

  rec.onend = () => {
    if (!hasDeliveredResult && !hasErrored && !manuallyAborted) {
      if (lastInterim) {
        // Safari and some Chromium builds may end with only an interim transcript
        deliverResult([lastInterim]);
      } else if (!manuallyStopped) {
        callbacks.onError?.('no-speech');
      }
    }
    finish();
  };

  const stopSession = () => {
    if (ended) return;
    manuallyStopped = true;
    try {
      rec.stop();
    } catch {
      finish();
    }
  };

  const abortSession = () => {
    if (ended) return;
    manuallyAborted = true;
    try {
      rec.abort();
    } catch {
      // Ignore abort errors on already-stopped instances
    }
    finish();
  };

  activeAbortCurrent = abortSession;

  try {
    rec.start();
  } catch (err) {
    hasErrored = true;
    const isNotAllowed =
      err instanceof DOMException && err.name === 'NotAllowedError';
    callbacks.onError?.(isNotAllowed ? 'not-allowed' : 'unknown');
    finish();
  }

  return {
    stop: stopSession,
    abort: abortSession,
  };
}

/** Convert Katakana (ァ..ヶ) to Hiragana (ぁ..ゖ) */
function katakanaToHiragana(str: string): string {
  return str
    .replace(/[\u30a1-\u30f6]/g, (ch) =>
      String.fromCharCode(ch.charCodeAt(0) - 0x60)
    )
    .replace(/ヴ/g, 'う')
    .replace(/ヵ/g, 'か')
    .replace(/ヶ/g, 'け');
}

/** Convert full-width ASCII digits and letters to half-width ASCII */
function toHalfWidthAscii(str: string): string {
  return str
    .replace(/[０-９]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0xfee0))
    .replace(/[Ａ-Ｚａ-ｚ]/g, (ch) =>
      String.fromCharCode(ch.charCodeAt(0) - 0xfee0)
    );
}

/**
 * Common digit/kanji counter & everyday N5 spoken equivalences applied
 * symmetrically to both recognized speech and target phrases.
 */
const SPOKEN_COUNTER_AND_WORD_EQUIVALENCES: Array<[RegExp, string]> = [
  // Common counters Web Speech outputs as Arabic numerals
  [/1つ|一つ/g, 'ひとつ'],
  [/2つ|二つ/g, 'ふたつ'],
  [/3つ|三つ/g, 'みっつ'],
  [/4つ|四つ/g, 'よっつ'],
  [/5つ|五つ/g, 'いつつ'],
  [/6つ|六つ/g, 'むっつ'],
  [/7つ|七つ/g, 'ななつ'],
  [/8つ|八つ/g, 'やっつ'],
  [/9つ|九つ/g, 'ここのつ'],
  [/10|十/g, 'じゅう'],
  [/1人|一人/g, 'ひとり'],
  [/2人|二人/g, 'ふたり'],
  [/3人|三人/g, 'さんにん'],
  [/4人|四人/g, 'よにん'],
  [/5人|五人/g, 'ごにん'],
  [/1杯|一杯/g, 'いっぱい'],
  [/2杯|二杯/g, 'にはい'],
  [/3杯|三杯/g, 'さんばい'],
  [/1枚|一枚/g, 'いちまい'],
  [/2枚|二枚/g, 'にまい'],
  [/1本|一本/g, 'いっぽん'],
  [/2本|二本/g, 'にほん'],
  [/1個|一個/g, 'いっこ'],
  [/2個|二個/g, 'にこ'],
  [/12時半|十二時半/g, 'じゅうにじはん'],
  [/1時|一時/g, 'いちじ'],
  [/2時|二時/g, 'にじ'],
  [/3時|三時/g, 'さんじ'],
  [/4時|四時/g, 'よじ'],
  [/5時|五時/g, 'ごじ'],
  [/6時|六時/g, 'ろくじ'],
  [/7時|七時/g, 'しちじ'],
  [/8時|八時/g, 'はちじ'],
  [/9時|九時/g, 'くじ'],
  [/1年|一年/g, 'いちねん'],
  [/2年|二年/g, 'にねん'],
  [/3年|三年/g, 'さんねん'],
  [/100円|百円/g, 'ひゃくえん'],
  [/500円|五百円/g, 'ごひゃくえん'],
  [/1000円|千円/g, 'せんえん'],
  // Frequent N5 kanji/kana spoken forms
  [/欲しい/g, 'ほしい'],
  [/私/g, 'わたし'],
  [/今日/g, 'きょう'],
  [/明日/g, 'あした'],
  [/昨日/g, 'きのう'],
  [/一番/g, 'いちばん'],
  [/下さい/g, 'ください'],
  [/有難う/g, 'ありがとう'],
  [/御願いします|お願いします/g, 'おねがいします'],
  [/大丈夫/g, 'だいじょうぶ'],
  [/美味しい/g, 'おいしい'],
  [/綺麗/g, 'きれい'],
  [/何か/g, 'なにか'],
  [/寿司|鮨/g, 'すし'],
  [/鞄/g, 'かばん'],
  [/お腹/g, 'おなか'],
  [/冷たい/g, 'つめたい'],
  [/暖かい|温かい/g, 'あたたかい'],
  [/ではありません/g, 'じゃありません'],
];

/**
 * Normalizes spoken Japanese transcripts and target strings for robust comparison:
 * - Strips ruby annotations, whitespace, and punctuation (`。？！、…` etc.)
 * - Normalizes full-width digits/ASCII to half-width
 * - Converts Katakana to Hiragana
 * - Normalizes common numeric counters and everyday spoken kanji/kana pairs
 */
export function normalizeSpokenJapanese(text: string): string {
  let out = toHalfWidthAscii(text)
    .replace(/\[[^\]]+\]/g, '')
    .replace(/［[^］]+］/g, '')
    .toLowerCase();

  out = katakanaToHiragana(out);

  // Strip spaces and punctuation (Japanese & ASCII)
  out = out.replace(
    /[\s　。？！、….,?!'"`「」『』（）()［］[\]【】~〜・:;：；\-_]/g,
    ''
  );

  for (const [pattern, replacement] of SPOKEN_COUNTER_AND_WORD_EQUIVALENCES) {
    out = out.replace(pattern, replacement);
  }

  return out;
}

/**
 * Symmetric phonetic particle normalization so kana transcripts like `わたしわ`
 * match `わたしは`, `みずお` matches `みずを`, and `とうきょうえ` matches `とうきょうへ`.
 */
function normalizePhoneticParticles(normalized: string): string {
  return normalized.replace(/は/g, 'わ').replace(/を/g, 'お').replace(/へ/g, 'え');
}

/** Standard Levenshtein edit distance between two character sequences */
function levenshteinDistance(a: string, b: string): number {
  const aChars = Array.from(a);
  const bChars = Array.from(b);
  const m = aChars.length;
  const n = bChars.length;

  if (m === 0) return n;
  if (n === 0) return m;

  let prev = new Array<number>(n + 1);
  let curr = new Array<number>(n + 1);

  for (let j = 0; j <= n; j++) {
    prev[j] = j;
  }

  for (let i = 1; i <= m; i++) {
    curr[0] = i;
    const ca = aChars[i - 1];
    for (let j = 1; j <= n; j++) {
      const cost = ca === bChars[j - 1] ? 0 : 1;
      curr[j] = Math.min(
        prev[j] + 1,
        curr[j - 1] + 1,
        prev[j - 1] + cost
      );
    }
    const tmp = prev;
    prev = curr;
    curr = tmp;
  }

  return prev[n];
}

function similarityScore(a: string, b: string): number {
  if (!a || !b) return 0;
  if (a === b) return 100;
  const maxLen = Math.max(Array.from(a).length, Array.from(b).length);
  if (maxLen === 0) return 0;
  const dist = levenshteinDistance(a, b);
  return Math.round(Math.max(0, (1 - dist / maxLen) * 100));
}

function scoreToTier(score: number): VoiceEvaluationTier {
  if (score >= 82) return 'great';
  if (score >= 55) return 'close';
  return 'retry';
}

/**
 * Evaluates Web Speech Recognition alternatives against a target `JpPhrase`
 * (comparing against Kanji, Kana, optional TTS override, and phonetic particle variants).
 */
export function evaluateSpokenJapanese(
  alternatives: string[],
  target: JpPhrase
): SpokenEvaluationResult {
  const cleanedAlts = alternatives
    .map((alt) => alt.trim())
    .filter((alt) => alt.length > 0);

  if (cleanedAlts.length === 0) {
    return { score: 0, tier: 'retry', bestTranscript: '' };
  }

  const rawTargets: string[] = [toPlainKanji(target.ruby), target.kana];
  if (target.tts) {
    rawTargets.push(target.tts);
  }

  const targetForms = Array.from(
    new Set(
      rawTargets
        .map((raw) => normalizeSpokenJapanese(raw))
        .filter((norm) => norm.length > 0)
    )
  ).map((norm) => ({
    norm,
    phonetic: normalizePhoneticParticles(norm),
  }));

  if (targetForms.length === 0) {
    return { score: 0, tier: 'retry', bestTranscript: cleanedAlts[0] };
  }

  let bestScore = 0;
  let bestTranscript = cleanedAlts[0];

  for (const alt of cleanedAlts) {
    const normAlt = normalizeSpokenJapanese(alt);
    if (!normAlt) continue;
    const phonAlt = normalizePhoneticParticles(normAlt);

    let altBest = 0;
    for (const form of targetForms) {
      const directScore = similarityScore(normAlt, form.norm);
      const phoneticScore = similarityScore(phonAlt, form.phonetic);
      const candidateScore = Math.max(directScore, phoneticScore);
      if (candidateScore > altBest) {
        altBest = candidateScore;
      }
    }

    if (altBest > bestScore) {
      bestScore = altBest;
      bestTranscript = alt;
    }
  }

  return {
    score: bestScore,
    tier: scoreToTier(bestScore),
    bestTranscript,
  };
}

/**
 * Matches spoken recognition alternatives against multiple candidate reply choices.
 * Only selects a choice when the match is confident and clearly beats the runner-up.
 */
export function matchSpokenChoice<T extends { id: string; jp: JpPhrase }>(
  alternatives: string[],
  choices: readonly T[]
): SpokenChoiceMatch<T> {
  const fallbackTranscript = alternatives[0]?.trim() ?? '';
  if (alternatives.length === 0 || choices.length === 0) {
    return { matchedChoice: null, score: 0, bestTranscript: fallbackTranscript };
  }

  const ranked = choices
    .map((choice) => ({
      choice,
      evaluation: evaluateSpokenJapanese(alternatives, choice.jp),
    }))
    .sort((a, b) => b.evaluation.score - a.evaluation.score);

  const best = ranked[0];
  const second = ranked[1];
  const bestScore = best.evaluation.score;
  const secondBestScore = second ? second.evaluation.score : 0;
  const bestTranscript = best.evaluation.bestTranscript || fallbackTranscript;

  if (bestScore >= 50 && (bestScore >= 72 || bestScore - secondBestScore >= 10)) {
    return {
      matchedChoice: best.choice,
      score: bestScore,
      bestTranscript,
    };
  }

  return {
    matchedChoice: null,
    score: bestScore,
    bestTranscript,
  };
}

/** Returns a localized user-facing error message for a Web Speech Recognition error code */
export function getVoiceErrorMessage(
  code: VoiceRecognitionErrorCode,
  lang: Lang
): string {
  switch (code) {
    case 'unsupported':
      return t(UI_TEXT.voiceErrUnsupported, lang);
    case 'not-allowed':
      return t(UI_TEXT.voiceErrNotAllowed, lang);
    case 'no-speech':
      return t(UI_TEXT.voiceErrNoSpeech, lang);
    case 'audio-capture':
      return t(UI_TEXT.voiceErrAudioCapture, lang);
    case 'network':
      return t(UI_TEXT.voiceErrNetwork, lang);
    default:
      return t(UI_TEXT.voiceErrUnknown, lang);
  }
}
