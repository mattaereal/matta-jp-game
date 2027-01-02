import type {
  GrammarChallenge,
  GrammarRole,
  Lang,
  ScriptLevel,
  WordTile,
} from '../types/game';
import { t } from '../i18n/ui';
import {
  normalizeJapaneseInput,
  toNaturalKanji,
  toPlainKanji,
} from './jpText';

export type TileFeedbackStatus = 'correct' | 'misplaced' | 'extra';

export interface TypedDiffHighlight {
  matchingPrefix: string;
  divergingPart: string;
}

export interface MistakeDiagnosis {
  /** Short category headline (e.g. "Check the word order" / "Wrong or extra piece" / "Missing pieces" / "Small typo") */
  headline: string;
  /** 1–3 crisp, specific reasons explaining EXACTLY what mistake the learner made (never just pasting challenge.grammarNote!) */
  reasons: string[];
  /** Per-position tile statuses aligned with selectedIds (tile modes only) */
  tileStatuses?: TileFeedbackStatus[];
  /** Insertion slot indices (0..selectedIds.length) where 1+ tiles are missing when all placed tiles are valid & in order */
  missingSlotIndices?: number[];
  /** Matching vs diverging highlight of user's typed input (type mode only) */
  typedDiff?: TypedDiffHighlight;
}

const HAS_JAPANESE_RE = /[\u3040-\u30ff\u4e00-\u9faf々]/;
const HAS_KANJI_RE = /[\u4e00-\u9faf々]/;
const IGNORABLE_PUNCT_RE = /^[。、！？.,!?'"「」『』（）()~〜・]$/;

const JP_PARTICLES = new Set([
  'は',
  'が',
  'を',
  'に',
  'で',
  'へ',
  'と',
  'の',
  'も',
  'か',
  'な',
  'よ',
  'ね',
  'や',
  'から',
  'まで',
  'より',
  'だけ',
]);

const ROMAJI_PARTICLES = new Set([
  'wa',
  'ha',
  'ga',
  'o',
  'wo',
  'ni',
  'de',
  'e',
  'he',
  'to',
  'no',
  'mo',
  'ka',
  'na',
  'yo',
  'ne',
  'ya',
  'kara',
  'made',
  'yori',
  'dake',
]);

/** Returns a tile's displayed text in the learner's active script level. */
export function formatTileText(
  tile: WordTile,
  scriptLevel: ScriptLevel
): string {
  if (scriptLevel === 'romaji') return tile.jp.romaji.trim();
  if (scriptLevel === 'kana') return tile.jp.kana.trim();
  return toPlainKanji(tile.jp.ruby).trim();
}

function quote(text: string): string {
  return `「${text}」`;
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function toHalfWidthLower(str: string): string {
  return str
    .replace(/[０-９]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0xfee0))
    .replace(/[Ａ-Ｚａ-ｚ]/g, (ch) =>
      String.fromCharCode(ch.charCodeAt(0) - 0xfee0)
    )
    .toLowerCase();
}

/** Light normalization without collapsing long vowels, used to catch 1-letter spelling typos */
function strictNormalize(raw: string): string {
  return toHalfWidthLower(raw)
    .replace(/ō|ô/g, 'ou')
    .replace(/ū|û/g, 'uu')
    .replace(/ā|â/g, 'aa')
    .replace(/ī|î/g, 'ii')
    .replace(/ē|ê/g, 'ee')
    .replace(/[\s　。、！？.,!?'"「」『』（）()~〜・\-ー]/g, '');
}

function countOccurrences(haystack: string, needle: string): number {
  if (!needle) return 0;
  let count = 0;
  let idx = 0;
  while ((idx = haystack.indexOf(needle, idx)) !== -1) {
    count++;
    idx += needle.length;
  }
  return count;
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;

  const prev = new Array<number>(b.length + 1);
  const curr = new Array<number>(b.length + 1);
  for (let j = 0; j <= b.length; j++) prev[j] = j;

  for (let i = 1; i <= a.length; i++) {
    curr[0] = i;
    const ca = a.charCodeAt(i - 1);
    for (let j = 1; j <= b.length; j++) {
      const cost = ca === b.charCodeAt(j - 1) ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= b.length; j++) prev[j] = curr[j];
  }
  return prev[b.length];
}

function lcsLength(a: string[], b: string[]): number {
  if (a.length === 0 || b.length === 0) return 0;
  const dp = new Array<number>(b.length + 1).fill(0);
  for (let i = 1; i <= a.length; i++) {
    let prevDiag = 0;
    for (let j = 1; j <= b.length; j++) {
      const temp = dp[j];
      if (a[i - 1] === b[j - 1]) {
        dp[j] = prevDiag + 1;
      } else if (dp[j - 1] > dp[j]) {
        dp[j] = dp[j - 1];
      }
      prevDiag = temp;
    }
  }
  return dp[b.length];
}

function multisetOverlap(a: string[], b: string[]): number {
  const counts = new Map<string, number>();
  for (const item of b) {
    counts.set(item, (counts.get(item) ?? 0) + 1);
  }
  let overlap = 0;
  for (const item of a) {
    const c = counts.get(item) ?? 0;
    if (c > 0) {
      overlap++;
      counts.set(item, c - 1);
    }
  }
  return overlap;
}

function isContiguousSubarray(pattern: string[], target: string[]): boolean {
  if (pattern.length === 0 || pattern.length > target.length) return false;
  for (let start = 0; start <= target.length - pattern.length; start++) {
    let ok = true;
    for (let j = 0; j < pattern.length; j++) {
      if (target[start + j] !== pattern[j]) {
        ok = false;
        break;
      }
    }
    if (ok) return true;
  }
  return false;
}

function isOrderedSubsequence(sub: string[], full: string[]): boolean {
  let i = 0;
  for (let j = 0; j < full.length && i < sub.length; j++) {
    if (full[j] === sub[i]) i++;
  }
  return i === sub.length;
}

function pushUniqueReason(reasons: string[], msg: string | null | undefined) {
  if (!msg) return;
  const trimmed = msg.trim();
  if (!trimmed) return;
  if (!reasons.includes(trimmed)) {
    reasons.push(trimmed);
  }
}

function joinList(items: string[], lang: Lang): string {
  if (items.length === 0) return '';
  if (items.length === 1) return items[0];
  const conj = lang === 'es' ? ' y ' : ' and ';
  if (items.length === 2) return `${items[0]}${conj}${items[1]}`;
  return `${items.slice(0, -1).join(', ')}${conj}${items[items.length - 1]}`;
}

/* ============================================================================
   A. TILE MODE MISTAKE DIAGNOSIS
   ============================================================================ */

function pickBestTargetSequence(
  selectedIds: string[],
  sequences: string[][]
): string[] {
  if (sequences.length === 0) return [];
  let best = sequences[0];
  let bestScore: [number, number, number, number] = [-1, -1, -1, -Infinity];

  for (const seq of sequences) {
    const overlap = multisetOverlap(selectedIds, seq);
    const lcs = lcsLength(selectedIds, seq);
    let exactPos = 0;
    const minLen = Math.min(selectedIds.length, seq.length);
    for (let i = 0; i < minLen; i++) {
      if (selectedIds[i] === seq[i]) exactPos++;
    }
    const negLenDiff = -Math.abs(selectedIds.length - seq.length);
    const score: [number, number, number, number] = [
      overlap,
      lcs,
      exactPos,
      negLenDiff,
    ];

    if (
      score[0] > bestScore[0] ||
      (score[0] === bestScore[0] &&
        (score[1] > bestScore[1] ||
          (score[1] === bestScore[1] &&
            (score[2] > bestScore[2] ||
              (score[2] === bestScore[2] && score[3] > bestScore[3])))))
    ) {
      best = seq;
      bestScore = score;
    }
  }

  return best;
}

interface TileLcsAlignment {
  matchedSelectedIndices: number[];
  matchedTargetIndices: number[];
  selectedToTarget: Map<number, number>;
}

/**
 * Computes an optimal Longest Common Subsequence (LCS) alignment between
 * `selectedIds` and `bestSeq` via suffix DP with deterministic tie-breaking:
 * 1. Maximize LCS length `len`.
 * 2. Maximize exact positional matches (`i === j`) so tiles already at their
 *    final target index stay marked `'correct'`.
 * 3. On tie: prefer matching `(i, j)` when equal; when unequal and tied on
 *    `(len, exact)`, prefer skipping `selectedIds[i]` over skipping `bestSeq[j]`
 *    so misplaced leading verbs/particles are cleanly flagged `'misplaced'`.
 */
function computeTileLcsAlignment(
  selectedIds: string[],
  bestSeq: string[]
): TileLcsAlignment {
  const m = selectedIds.length;
  const n = bestSeq.length;

  const dpLen: number[][] = Array.from({ length: m + 1 }, () =>
    new Array<number>(n + 1).fill(0)
  );
  const dpExact: number[][] = Array.from({ length: m + 1 }, () =>
    new Array<number>(n + 1).fill(0)
  );
  // 1 = match (i, j), 2 = skip selectedIds[i], 3 = skip bestSeq[j]
  const choice: number[][] = Array.from({ length: m + 1 }, () =>
    new Array<number>(n + 1).fill(0)
  );

  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      let bestLen = dpLen[i + 1][j];
      let bestExact = dpExact[i + 1][j];
      let bestChoice = 2;

      const skipTargetLen = dpLen[i][j + 1];
      const skipTargetExact = dpExact[i][j + 1];
      if (
        skipTargetLen > bestLen ||
        (skipTargetLen === bestLen && skipTargetExact > bestExact)
      ) {
        bestLen = skipTargetLen;
        bestExact = skipTargetExact;
        bestChoice = 3;
      }

      if (selectedIds[i] === bestSeq[j]) {
        const matchLen = 1 + dpLen[i + 1][j + 1];
        const matchExact = (i === j ? 1 : 0) + dpExact[i + 1][j + 1];
        if (
          matchLen > bestLen ||
          (matchLen === bestLen && matchExact >= bestExact)
        ) {
          bestLen = matchLen;
          bestExact = matchExact;
          bestChoice = 1;
        }
      }

      dpLen[i][j] = bestLen;
      dpExact[i][j] = bestExact;
      choice[i][j] = bestChoice;
    }
  }

  const matchedSelectedIndices: number[] = [];
  const matchedTargetIndices: number[] = [];
  const selectedToTarget = new Map<number, number>();

  let i = 0;
  let j = 0;
  while (i < m && j < n) {
    const c = choice[i][j];
    if (c === 1) {
      matchedSelectedIndices.push(i);
      matchedTargetIndices.push(j);
      selectedToTarget.set(i, j);
      i++;
      j++;
    } else if (c === 2) {
      i++;
    } else {
      j++;
    }
  }

  return { matchedSelectedIndices, matchedTargetIndices, selectedToTarget };
}

function findTileMistakeHint(
  selectedIds: string[],
  tileStatuses: TileFeedbackStatus[],
  challenge: GrammarChallenge,
  lang: Lang
): string | null {
  const hints = challenge.mistakeHints;
  if (!hints || hints.length === 0) return null;

  // Pass 1: exact pattern match
  for (const mh of hints) {
    if (
      mh.pattern &&
      mh.pattern.length === selectedIds.length &&
      mh.pattern.every((id, idx) => selectedIds[idx] === id)
    ) {
      return t(mh.message, lang);
    }
  }

  // Pass 2: contiguous subarray match (strict order so valid orders never false-trigger)
  for (const mh of hints) {
    if (
      mh.pattern &&
      mh.pattern.length > 0 &&
      isContiguousSubarray(mh.pattern, selectedIds)
    ) {
      return t(mh.message, lang);
    }
  }

  // Pass 3: triggerTileId match (prefer tiles flagged as extra, and never trigger on a 'correct' tile)
  const extraIds = new Set(
    selectedIds.filter((_, idx) => tileStatuses[idx] === 'extra')
  );
  for (const mh of hints) {
    if (mh.triggerTileId && extraIds.has(mh.triggerTileId)) {
      return t(mh.message, lang);
    }
  }
  const nonCorrectIds = new Set(
    selectedIds.filter((_, idx) => tileStatuses[idx] !== 'correct')
  );
  for (const mh of hints) {
    if (mh.triggerTileId && nonCorrectIds.has(mh.triggerTileId)) {
      return t(mh.message, lang);
    }
  }

  return null;
}

function isVerbOrEndingRole(role: GrammarRole): boolean {
  return role === 'verb' || role === 'desire' || role === 'adj';
}

function isSentenceEndingTile(tile: WordTile): boolean {
  if (tile.role === 'verb' || tile.role === 'desire' || tile.role === 'adj') {
    return true;
  }
  if (tile.role === 'expr') {
    const k = tile.jp.kana;
    return /(?:です|ですか|ありません|ます|ません|でした)[。？?]?$/.test(k);
  }
  return false;
}

type MissingRoleGroup =
  | 'particle'
  | 'verbEnding'
  | 'noun'
  | 'adj'
  | 'time'
  | 'expr';

type MissingSlotPosition = 'start' | 'middle' | 'end';

function toMissingRoleGroup(role: GrammarRole): MissingRoleGroup {
  if (role === 'particle') return 'particle';
  if (role === 'verb' || role === 'desire') return 'verbEnding';
  if (role === 'noun') return 'noun';
  if (role === 'adj') return 'adj';
  if (role === 'time') return 'time';
  return 'expr';
}

function describeMissingTiles(
  missingTiles: WordTile[],
  lang: Lang,
  isAdditional: boolean,
  position?: MissingSlotPosition
): string {
  if (missingTiles.length === 1) {
    const tile = missingTiles[0];
    const role = tile.role;
    if (role === 'particle') {
      if (!isAdditional && position === 'start') {
        return lang === 'es'
          ? 'Te falta una partícula al principio.'
          : "You're missing 1 particle at the beginning of the sentence.";
      }
      if (!isAdditional && position === 'middle') {
        return lang === 'es'
          ? 'Te falta una partícula entre tus fichas.'
          : "You're missing 1 particle between your tiles.";
      }
      if (!isAdditional && position === 'end') {
        return lang === 'es'
          ? 'Te falta una partícula al final de la oración.'
          : "You're missing 1 particle at the end of the sentence.";
      }
      return lang === 'es'
        ? isAdditional
          ? 'También te falta una partícula.'
          : 'Te falta una partícula.'
        : isAdditional
          ? "You're also missing 1 particle."
          : "You're missing 1 particle.";
    }
    if (
      role === 'verb' ||
      role === 'desire' ||
      (role === 'expr' && position === 'end' && isSentenceEndingTile(tile))
    ) {
      if (!isAdditional && position === 'start') {
        return lang === 'es'
          ? 'Te falta un verbo o expresión al principio de la oración.'
          : "You're missing a verb or expression at the beginning of the sentence.";
      }
      if (!isAdditional && position === 'middle') {
        return lang === 'es'
          ? 'Te falta un verbo o terminación entre tus fichas.'
          : "You're missing a verb or ending between your tiles.";
      }
      if (!isAdditional && position === 'end') {
        return lang === 'es'
          ? 'Te falta el verbo o la terminación al final de la oración.'
          : "You're missing the verb or sentence ending at the end.";
      }
      return lang === 'es'
        ? isAdditional
          ? 'También te falta el verbo o la terminación de la oración.'
          : 'Te falta el verbo o la terminación de la oración.'
        : isAdditional
          ? "You're also missing the verb or sentence ending."
          : "You're missing the verb or sentence ending.";
    }
    if (role === 'noun') {
      if (!isAdditional && position === 'start') {
        return lang === 'es'
          ? 'Te falta un sustantivo al principio de la oración.'
          : "You're missing a noun or key word at the beginning of the sentence.";
      }
      if (!isAdditional && position === 'middle') {
        return lang === 'es'
          ? 'Te falta un sustantivo o palabra clave entre tus fichas.'
          : "You're missing a noun or key word between your tiles.";
      }
      if (!isAdditional && position === 'end') {
        return lang === 'es'
          ? 'Te falta un sustantivo al final de la oración.'
          : "You're missing a noun or key word at the end of the sentence.";
      }
      return lang === 'es'
        ? isAdditional
          ? 'También te falta un sustantivo o palabra clave.'
          : 'Te falta un sustantivo o palabra clave.'
        : isAdditional
          ? "You're also missing a noun or key word."
          : "You're missing a noun or key word.";
    }
    if (role === 'adj') {
      if (!isAdditional && position === 'start') {
        return lang === 'es'
          ? 'Te falta un adjetivo al principio de la oración.'
          : "You're missing an adjective at the beginning of the sentence.";
      }
      if (!isAdditional && position === 'middle') {
        return lang === 'es'
          ? 'Te falta un adjetivo entre tus fichas.'
          : "You're missing an adjective between your tiles.";
      }
      if (!isAdditional && position === 'end') {
        return lang === 'es'
          ? 'Te falta un adjetivo al final de la oración.'
          : "You're missing an adjective at the end of the sentence.";
      }
      return lang === 'es'
        ? isAdditional
          ? 'También te falta un adjetivo.'
          : 'Te falta un adjetivo.'
        : isAdditional
          ? "You're also missing an adjective."
          : "You're missing an adjective.";
    }
    if (role === 'time') {
      if (!isAdditional && position === 'start') {
        return lang === 'es'
          ? 'Te falta una expresión de tiempo al principio de la oración.'
          : "You're missing a time expression at the beginning of the sentence.";
      }
      if (!isAdditional && position === 'middle') {
        return lang === 'es'
          ? 'Te falta una expresión de tiempo entre tus fichas.'
          : "You're missing a time expression between your tiles.";
      }
      if (!isAdditional && position === 'end') {
        return lang === 'es'
          ? 'Te falta una expresión de tiempo al final de la oración.'
          : "You're missing a time expression at the end of the sentence.";
      }
      return lang === 'es'
        ? isAdditional
          ? 'También te falta una expresión de tiempo.'
          : 'Te falta una expresión de tiempo.'
        : isAdditional
          ? "You're also missing a time expression."
          : "You're missing a time expression.";
    }
    if (!isAdditional && position === 'start') {
      return lang === 'es'
        ? 'Te falta una palabra o expresión al principio de la oración.'
        : "You're missing a word or expression at the beginning of the sentence.";
    }
    if (!isAdditional && position === 'middle') {
      return lang === 'es'
        ? 'Te falta una palabra o expresión entre tus fichas.'
        : "You're missing a word or expression between your tiles.";
    }
    if (!isAdditional && position === 'end') {
      return lang === 'es'
        ? 'Te falta una palabra o expresión al final de la oración.'
        : "You're missing a word or expression at the end of the sentence.";
    }
    return lang === 'es'
      ? isAdditional
        ? 'También te falta una expresión o palabra inicial.'
        : 'Te falta una expresión o palabra inicial.'
      : isAdditional
        ? "You're also missing an expression or starter word."
        : "You're missing an expression or starter word.";
  }

  const count = missingTiles.length;
  const groupCounts = new Map<MissingRoleGroup, number>();
  for (const tile of missingTiles) {
    const g = toMissingRoleGroup(tile.role);
    groupCounts.set(g, (groupCounts.get(g) ?? 0) + 1);
  }

  const labelSingular: Record<MissingRoleGroup, { en: string; es: string }> = {
    particle: { en: 'a particle', es: 'una partícula' },
    verbEnding: { en: 'a verb/ending', es: 'un verbo o terminación' },
    noun: { en: 'a noun', es: 'un sustantivo' },
    adj: { en: 'an adjective', es: 'un adjetivo' },
    time: { en: 'a time word', es: 'una expresión de tiempo' },
    expr: { en: 'an expression', es: 'una expresión' },
  };
  const labelPlural: Record<MissingRoleGroup, { en: string; es: string }> = {
    particle: { en: 'particles', es: 'partículas' },
    verbEnding: { en: 'verbs/endings', es: 'verbos o terminaciones' },
    noun: { en: 'nouns', es: 'sustantivos' },
    adj: { en: 'adjectives', es: 'adjetivos' },
    time: { en: 'time words', es: 'expresiones de tiempo' },
    expr: { en: 'expressions', es: 'expresiones' },
  };

  const parts: string[] = [];
  for (const [group, gCount] of groupCounts.entries()) {
    if (gCount === 1) {
      parts.push(labelSingular[group][lang]);
    } else {
      parts.push(`${gCount} ${labelPlural[group][lang]}`);
    }
  }

  if (parts.length <= 3) {
    const summary = joinList(parts, lang);
    return lang === 'es'
      ? isAdditional
        ? `También te faltan ${count} fichas: ${summary}.`
        : `Te faltan ${count} fichas: ${summary}.`
      : isAdditional
        ? `You're also missing ${count} pieces: ${summary}.`
        : `You're missing ${count} pieces: ${summary}.`;
  }

  return lang === 'es'
    ? `Te faltan ${count} fichas; revisa las que quedan disponibles abajo.`
    : `You're missing ${count} pieces — check what's left in the word bank below.`;
}

export function diagnoseTileMistake(
  selectedIds: string[],
  challenge: GrammarChallenge,
  lang: Lang,
  scriptLevel: ScriptLevel
): MistakeDiagnosis {
  if (selectedIds.length === 0) {
    return {
      headline: lang === 'es' ? 'Arma tu oración' : 'Build your sentence',
      reasons: [
        lang === 'es'
          ? 'Toca las fichas de abajo para formar la oración en japonés.'
          : 'Tap the word tiles below to build the Japanese sentence.',
      ],
      tileStatuses: [],
    };
  }

  const tileMap = new Map(challenge.tiles.map((tile) => [tile.id, tile]));
  const bestSeq = pickBestTargetSequence(
    selectedIds,
    challenge.acceptedTileSequences
  );

  // Compute per-position tileStatuses via optimal LCS alignment respecting tile multiplicity:
  // Pass 1 marks LCS-aligned tiles as 'correct'; Pass 2 distinguishes 'misplaced' vs 'extra'.
  // Guaranteed invariant: misplacedTiles.length === 0 IFF isRelativeOrderCorrect === true.
  const remainingTargetCounts = new Map<string, number>();
  for (const id of bestSeq) {
    remainingTargetCounts.set(id, (remainingTargetCounts.get(id) ?? 0) + 1);
  }

  const alignment = computeTileLcsAlignment(selectedIds, bestSeq);
  const tileStatuses: TileFeedbackStatus[] = new Array<TileFeedbackStatus>(
    selectedIds.length
  );

  for (const i of alignment.matchedSelectedIndices) {
    const id = selectedIds[i];
    tileStatuses[i] = 'correct';
    remainingTargetCounts.set(id, (remainingTargetCounts.get(id) ?? 1) - 1);
  }

  for (let i = 0; i < selectedIds.length; i++) {
    if (tileStatuses[i]) continue;
    const id = selectedIds[i];
    const rem = remainingTargetCounts.get(id) ?? 0;
    if (rem > 0) {
      tileStatuses[i] = 'misplaced';
      remainingTargetCounts.set(id, rem - 1);
    } else {
      tileStatuses[i] = 'extra';
    }
  }

  // Build exact sets: extraTiles, misplacedTiles, missingTiles (respecting multiplicity)
  const extraTiles: WordTile[] = [];
  const misplacedTiles: WordTile[] = [];
  const keptIds: string[] = [];

  for (let i = 0; i < selectedIds.length; i++) {
    const tile = tileMap.get(selectedIds[i]);
    if (tileStatuses[i] === 'extra') {
      if (tile) extraTiles.push(tile);
    } else {
      keptIds.push(selectedIds[i]);
      if (tileStatuses[i] === 'misplaced' && tile) {
        misplacedTiles.push(tile);
      }
    }
  }

  const missingTiles: WordTile[] = [];
  const missingBudget = new Map(remainingTargetCounts);
  for (const id of bestSeq) {
    const rem = missingBudget.get(id) ?? 0;
    if (rem > 0) {
      const tile = tileMap.get(id);
      if (tile) missingTiles.push(tile);
      missingBudget.set(id, rem - 1);
    }
  }

  // Relative order check: are all valid (non-extra) tiles placed in the same relative order as bestSeq?
  const isRelativeOrderCorrect =
    keptIds.length === 0 || isOrderedSubsequence(keptIds, bestSeq);

  // Pure missing-only hinge case: every placed tile is valid and in order, only 1+ tiles are missing
  const isPureMissingOnly =
    extraTiles.length === 0 &&
    misplacedTiles.length === 0 &&
    missingTiles.length > 0 &&
    keptIds.length > 0;

  let missingSlotIndices: number[] | undefined;
  if (
    isPureMissingOnly &&
    alignment.matchedTargetIndices.length === selectedIds.length
  ) {
    const matchedTargets = alignment.matchedTargetIndices;
    const slots: number[] = [];
    if (matchedTargets[0] > 0) {
      slots.push(0);
    }
    for (let k = 1; k < matchedTargets.length; k++) {
      if (matchedTargets[k] - matchedTargets[k - 1] > 1) {
        slots.push(k);
      }
    }
    if (matchedTargets[matchedTargets.length - 1] < bestSeq.length - 1) {
      slots.push(selectedIds.length);
    }
    if (slots.length > 0) {
      missingSlotIndices = slots;
    }
  }

  const reasons: string[] = [];

  // 1. Authored mistake hint first (if matched accurately)
  const authoredHint = findTileMistakeHint(
    selectedIds,
    tileStatuses,
    challenge,
    lang
  );
  pushUniqueReason(reasons, authoredHint);

  // 2. Extra / wrong tiles & role-matched swap detection
  let swappedParticle = false;
  let swappedVerbOrEnding = false;
  const unmatchedMissing = [...missingTiles];

  if (extraTiles.length > 0) {
    const pureExtras: WordTile[] = [];
    const swapMessages: string[] = [];

    for (const extraTile of extraTiles) {
      const swapIdx = unmatchedMissing.findIndex(
        (m) =>
          m.role === extraTile.role ||
          (isVerbOrEndingRole(m.role) && isVerbOrEndingRole(extraTile.role))
      );

      if (swapIdx !== -1) {
        const swappedTarget = unmatchedMissing.splice(swapIdx, 1)[0];
        const extraLabel = quote(formatTileText(extraTile, scriptLevel));

        if (extraTile.role === 'particle' && swappedTarget.role === 'particle') {
          swappedParticle = true;
          swapMessages.push(
            lang === 'es'
              ? `Elegiste una partícula incorrecta (${extraLabel}). Toca la ficha roja para quitarla y prueba con otra.`
              : `You picked the wrong particle (${extraLabel}). Tap the red tile to remove it and try a different particle.`
          );
        } else if (
          isVerbOrEndingRole(extraTile.role) &&
          isVerbOrEndingRole(swappedTarget.role)
        ) {
          swappedVerbOrEnding = true;
          swapMessages.push(
            lang === 'es'
              ? `Revisa la forma del verbo o la terminación: ${extraLabel} no va aquí. Toca la ficha roja para quitarla.`
              : `Check the verb/ending form: ${extraLabel} isn't the form needed here — tap the red tile to remove it.`
          );
        } else {
          swapMessages.push(
            lang === 'es'
              ? `${extraLabel} no corresponde aquí. Toca la ficha roja para quitarla y prueba con otra.`
              : `${extraLabel} isn't the right piece here — tap the red tile to remove it and try another.`
          );
        }
      } else {
        pureExtras.push(extraTile);
      }
    }

    for (const msg of swapMessages) {
      pushUniqueReason(reasons, msg);
    }

    if (pureExtras.length === 1) {
      const label = quote(formatTileText(pureExtras[0], scriptLevel));
      pushUniqueReason(
        reasons,
        lang === 'es'
          ? `${label} no va en esta oración. Toca la ficha roja para quitarla.`
          : `${label} doesn't belong here — tap the red tile to remove it.`
      );
    } else if (pureExtras.length > 1) {
      const labels = joinList(
        pureExtras.map((tile) => quote(formatTileText(tile, scriptLevel))),
        lang
      );
      pushUniqueReason(
        reasons,
        lang === 'es'
          ? `${labels} no van en esta oración. Toca las fichas rojas para quitarlas.`
          : `${labels} don't belong in this sentence — tap the red tiles to remove them.`
      );
    }
  }

  // 3. Missing tiles (not already accounted for as a role-matched swap)
  if (unmatchedMissing.length > 0) {
    let singleMissingPosition: MissingSlotPosition | undefined;
    if (
      isPureMissingOnly &&
      unmatchedMissing.length === 1 &&
      missingSlotIndices &&
      missingSlotIndices.length === 1
    ) {
      const gapSlot = missingSlotIndices[0];
      singleMissingPosition =
        gapSlot === 0
          ? 'start'
          : gapSlot === selectedIds.length
            ? 'end'
            : 'middle';
    }

    pushUniqueReason(
      reasons,
      describeMissingTiles(
        unmatchedMissing,
        lang,
        extraTiles.length > 0,
        singleMissingPosition
      )
    );

    if (isPureMissingOnly) {
      if (keptIds.length === 1) {
        pushUniqueReason(
          reasons,
          missingTiles.length === 1
            ? lang === 'es'
              ? 'La ficha que pusiste está bien; solo te falta agregar una más.'
              : 'The piece you placed is right — you just need to add 1 more.'
            : lang === 'es'
              ? 'La ficha que pusiste está bien; solo te faltan las demás.'
              : 'The piece you placed is right — just add the remaining ones.'
        );
      } else {
        const hasInternalOrLeadingGap = Boolean(
          missingSlotIndices?.some((slot) => slot < keptIds.length)
        );
        if (hasInternalOrLeadingGap) {
          const hasMultipleGapSlots = (missingSlotIndices?.length ?? 0) >= 2;
          pushUniqueReason(
            reasons,
            missingTiles.length === 1
              ? lang === 'es'
                ? 'Todas las fichas que pusiste están bien y en orden; toca el símbolo + para insertar la que falta.'
                : 'All the pieces you placed are right and in order — tap the + slot to insert the missing one.'
              : hasMultipleGapSlots
                ? lang === 'es'
                  ? 'Todas las fichas que pusiste están bien y en orden; toca los símbolos + para insertar las que faltan.'
                  : 'All the pieces you placed are right and in order — tap the + slots to insert the missing ones.'
                : lang === 'es'
                  ? 'Todas las fichas que pusiste están bien y en orden; toca el símbolo + para insertar las que faltan.'
                  : 'All the pieces you placed are right and in order — tap the + slot to insert the missing ones.'
          );
        } else {
          pushUniqueReason(
            reasons,
            missingTiles.length === 1
              ? lang === 'es'
                ? 'Todas las fichas que pusiste están bien y en orden; solo agrega la que falta al final.'
                : 'All the pieces you placed are right and in order — just add the missing piece at the end.'
              : lang === 'es'
                ? 'Todas las fichas que pusiste están bien y en orden; solo agrega las que faltan al final.'
                : 'All the pieces you placed are right and in order — just add the missing pieces at the end.'
          );
        }
      }
    }
  }

  // 4. Wrong word order heuristics (only when relative order of valid tiles is actually off)
  const orderReasons: string[] = [];
  if (!isRelativeOrderCorrect && misplacedTiles.length > 0) {
    // 4a. Verb / sentence ending not at the end
    const lastTargetId = bestSeq[bestSeq.length - 1];
    const lastTargetTile = lastTargetId ? tileMap.get(lastTargetId) : undefined;
    if (
      lastTargetTile &&
      isSentenceEndingTile(lastTargetTile) &&
      keptIds.includes(lastTargetId) &&
      keptIds[keptIds.length - 1] !== lastTargetId
    ) {
      const label = quote(formatTileText(lastTargetTile, scriptLevel));
      pushUniqueReason(
        orderReasons,
        lang === 'es'
          ? `${label} va al final: en japonés, el verbo o la terminación siempre cierra la oración.`
          : `${label} should go at the end of the sentence — in Japanese, the verb or ending comes last.`
      );
    }

    // 4b. Particle at the very start or separated from the word it marks
    const firstSelectedTile = tileMap.get(keptIds[0]);
    if (
      firstSelectedTile &&
      firstSelectedTile.role === 'particle' &&
      bestSeq[0] !== firstSelectedTile.id
    ) {
      const label = quote(formatTileText(firstSelectedTile, scriptLevel));
      pushUniqueReason(
        orderReasons,
        lang === 'es'
          ? `${label} no puede ir al principio: en japonés, la partícula siempre va justo después de la palabra que acompaña.`
          : `${label} can't go at the start — in Japanese, particles always come right after the word they mark.`
      );
    } else {
      for (let k = 1; k < bestSeq.length; k++) {
        const pId = bestSeq[k];
        const pTile = tileMap.get(pId);
        if (!pTile || pTile.role !== 'particle') continue;

        const selIdx = keptIds.indexOf(pId);
        if (selIdx === -1) continue;

        // Skip if this particle is already in its exact target spot (e.g. only adj+noun before it swapped)
        const rawSelIdx = selectedIds.indexOf(pId);
        if (rawSelIdx !== -1 && tileStatuses[rawSelIdx] === 'correct') continue;

        const prevTargetId = bestSeq[k - 1];
        if (!keptIds.includes(prevTargetId)) continue;

        const prevSelectedId = selIdx > 0 ? keptIds[selIdx - 1] : null;
        if (prevSelectedId !== prevTargetId) {
          // Ensure this particle placement isn't valid in another accepted sequence
          const validInAlt = challenge.acceptedTileSequences.some((seq) => {
            const altIdx = seq.indexOf(pId);
            return altIdx > 0 && seq[altIdx - 1] === prevSelectedId;
          });
          if (!validInAlt) {
            const label = quote(formatTileText(pTile, scriptLevel));
            pushUniqueReason(
              orderReasons,
              lang === 'es'
                ? `Revisa dónde va ${label}: en japonés, la partícula va justo después de la palabra que acompaña.`
                : `Check where ${label} goes — in Japanese, particles come right after the word they mark.`
            );
            break;
          }
        }
      }
    }

    // 4c. Adjective placed after the noun it modifies
    for (let k = 0; k < bestSeq.length - 1; k++) {
      const adjTile = tileMap.get(bestSeq[k]);
      const nounTile = tileMap.get(bestSeq[k + 1]);
      if (adjTile?.role !== 'adj' || nounTile?.role !== 'noun') continue;

      const adjIdx = keptIds.indexOf(adjTile.id);
      const nounIdx = keptIds.indexOf(nounTile.id);
      if (adjIdx !== -1 && nounIdx !== -1 && adjIdx > nounIdx) {
        const label = quote(formatTileText(adjTile, scriptLevel));
        pushUniqueReason(
          orderReasons,
          lang === 'es'
            ? `${label} describe al sustantivo y debe ir justo antes.`
            : `${label} describes the noun and should come right before it.`
        );
        break;
      }
    }

    // 4d. Greeting / starter expression / time opener misplaced from start
    const firstTargetTile = bestSeq[0] ? tileMap.get(bestSeq[0]) : undefined;
    if (
      firstTargetTile &&
      (firstTargetTile.role === 'expr' || firstTargetTile.role === 'time') &&
      challenge.acceptedTileSequences.every((seq) => seq[0] === firstTargetTile.id)
    ) {
      const firstIdx = keptIds.indexOf(firstTargetTile.id);
      if (firstIdx > 0) {
        const label = quote(formatTileText(firstTargetTile, scriptLevel));
        pushUniqueReason(
          orderReasons,
          lang === 'es'
            ? `${label} va al principio de la oración.`
            : `${label} belongs at the beginning of the sentence.`
        );
      }
    }

    // 4e. Fallback order tip if no specific heuristic (and no authored pattern hint) explained it
    if (orderReasons.length === 0 && !authoredHint) {
      if (extraTiles.length === 0 && missingTiles.length === 0) {
        pushUniqueReason(
          orderReasons,
          lang === 'es'
            ? 'Tienes las palabras correctas, pero el orden no es el adecuado. Revisa las fichas amarillas.'
            : 'You have the right words, but the order is off — check the amber tiles.'
        );
      } else {
        pushUniqueReason(
          orderReasons,
          lang === 'es'
            ? 'Revisa el orden de las fichas amarillas: algunas están fuera de lugar.'
            : 'Check the order of the amber tiles — some pieces are in the wrong spot.'
        );
      }
    }

    for (const r of orderReasons) {
      pushUniqueReason(reasons, r);
    }
  }

  // Defensive fallback if somehow still empty
  if (reasons.length === 0) {
    pushUniqueReason(
      reasons,
      lang === 'es'
        ? 'Revisa las fichas marcadas en tu oración e inténtalo de nuevo.'
        : 'Check the highlighted tiles in your sentence tray and try again.'
    );
  }

  // Choose concise, accurate category headline
  let headline: string;
  if (extraTiles.length > 0 && isRelativeOrderCorrect && swappedParticle && unmatchedMissing.length === 0) {
    headline = lang === 'es' ? 'Partícula incorrecta' : 'Wrong particle';
  } else if (extraTiles.length > 0 && isRelativeOrderCorrect && swappedVerbOrEnding && unmatchedMissing.length === 0) {
    headline =
      lang === 'es'
        ? 'Revisa el verbo o la terminación'
        : 'Check the verb or ending';
  } else if (extraTiles.length > 0 && !isRelativeOrderCorrect) {
    headline =
      lang === 'es' ? 'Revisa las fichas y el orden' : 'Wrong piece & word order';
  } else if (extraTiles.length > 0) {
    headline =
      lang === 'es' ? 'Ficha incorrecta o de más' : 'Wrong or extra piece';
  } else if (missingTiles.length > 0 && !isRelativeOrderCorrect) {
    headline =
      missingTiles.length === 1
        ? lang === 'es'
          ? 'Falta una ficha y revisa el orden'
          : 'Missing a piece & word order'
        : lang === 'es'
          ? 'Faltan fichas y revisa el orden'
          : 'Missing pieces & word order';
  } else if (missingTiles.length > 0) {
    headline =
      missingTiles.length === 1
        ? lang === 'es'
          ? 'Falta una ficha'
          : 'Missing a piece'
        : lang === 'es'
          ? 'Faltan fichas'
          : 'Missing pieces';
  } else {
    headline =
      lang === 'es'
        ? 'Revisa el orden de las palabras'
        : 'Check the word order';
  }

  return {
    headline,
    reasons: reasons.slice(0, 3),
    tileStatuses,
    ...(missingSlotIndices ? { missingSlotIndices } : {}),
  };
}

/* ============================================================================
   B. TYPE MODE MISTAKE DIAGNOSIS
   ============================================================================ */

interface TypedCandidate {
  display: string;
  norm: string;
  strictNorm: string;
  isKanji: boolean;
  seqTiles?: WordTile[];
}

function buildTypedCandidates(
  challenge: GrammarChallenge,
  isJpInput: boolean
): TypedCandidate[] {
  const candidates: TypedCandidate[] = [];
  const seenDisplay = new Set<string>();
  const tileMap = new Map(challenge.tiles.map((tile) => [tile.id, tile]));

  const addCand = (display: string, seqTiles?: WordTile[]) => {
    const clean = display.trim();
    if (!clean || seenDisplay.has(clean)) return;
    const norm = normalizeJapaneseInput(clean);
    if (!norm) return;
    seenDisplay.add(clean);
    candidates.push({
      display: clean,
      norm,
      strictNorm: strictNormalize(clean),
      isKanji: HAS_KANJI_RE.test(clean),
      seqTiles,
    });
  };

  if (isJpInput) {
    addCand(toNaturalKanji(challenge.solution.ruby));
    addCand(challenge.solution.kana.replace(/[\s　]+/g, ''));

    for (const seq of challenge.acceptedTileSequences) {
      const seqTiles = seq
        .map((id) => tileMap.get(id))
        .filter((tile): tile is WordTile => Boolean(tile));
      if (seqTiles.length !== seq.length || seqTiles.length === 0) continue;
      addCand(
        seqTiles.map((tile) => toNaturalKanji(tile.jp.ruby)).join(''),
        seqTiles
      );
      addCand(
        seqTiles.map((tile) => tile.jp.kana.replace(/[\s　]+/g, '')).join(''),
        seqTiles
      );
    }

    for (const extra of challenge.extraAcceptedInputs ?? []) {
      if (HAS_JAPANESE_RE.test(extra)) {
        addCand(extra.replace(/[\s　]+/g, ''));
      }
    }
  } else {
    addCand(challenge.solution.romaji);
    for (const seq of challenge.acceptedTileSequences) {
      const seqTiles = seq
        .map((id) => tileMap.get(id))
        .filter((tile): tile is WordTile => Boolean(tile));
      if (seqTiles.length !== seq.length || seqTiles.length === 0) continue;
      addCand(
        seqTiles.map((tile) => tile.jp.romaji.trim()).join(' '),
        seqTiles
      );
    }
    for (const extra of challenge.extraAcceptedInputs ?? []) {
      if (!HAS_JAPANESE_RE.test(extra)) {
        addCand(extra);
      }
    }
  }

  return candidates;
}

function pickClosestCandidate(
  trimmedInput: string,
  normUser: string,
  strictUser: string,
  candidates: TypedCandidate[],
  isJpInput: boolean
): TypedCandidate {
  const userHasKanji = HAS_KANJI_RE.test(trimmedInput);
  let best = candidates[0];
  let bestNormDist = Infinity;
  let bestStrictDist = Infinity;
  let bestScriptMatch = false;

  for (const cand of candidates) {
    const nd = levenshtein(normUser, cand.norm);
    const sd = levenshtein(strictUser, cand.strictNorm);
    const scriptMatch = !isJpInput || cand.isKanji === userHasKanji;

    const isBetter =
      nd < bestNormDist ||
      (nd === bestNormDist &&
        (sd < bestStrictDist ||
          (sd === bestStrictDist && scriptMatch && !bestScriptMatch)));

    if (isBetter) {
      best = cand;
      bestNormDist = nd;
      bestStrictDist = sd;
      bestScriptMatch = scriptMatch;
    }
  }

  return best;
}

function isWhitespaceChar(ch: string): boolean {
  return /[\s　]/.test(ch);
}

function isWordBoundary(str: string, idx: number): boolean {
  if (idx <= 0 || idx >= str.length) return true;
  return isWhitespaceChar(str[idx]) || IGNORABLE_PUNCT_RE.test(str[idx]);
}

function readAsciiWord(str: string, start: number): { word: string; end: number } {
  let end = start;
  while (
    end < str.length &&
    !isWhitespaceChar(str[end]) &&
    !IGNORABLE_PUNCT_RE.test(str[end])
  ) {
    end++;
  }
  return { word: toHalfWidthLower(str.slice(start, end)), end };
}

function areEquivalentRomajiParticles(uWord: string, cWord: string): boolean {
  return (
    (uWord === 'ha' && cWord === 'wa') ||
    (uWord === 'wa' && cWord === 'ha') ||
    (uWord === 'he' && cWord === 'e') ||
    (uWord === 'e' && cWord === 'he') ||
    (uWord === 'wo' && cWord === 'o') ||
    (uWord === 'o' && cWord === 'wo')
  );
}

/**
 * Computes the exact matching prefix vs diverging tail of the learner's typed input
 * compared against the closest candidate string.
 */
function computeTypedDiff(
  trimmedInput: string,
  candidateDisplay: string,
  isJpInput: boolean
): TypedDiffHighlight {
  const user = trimmedInput;
  const cand = candidateDisplay.trim();
  let ui = 0;
  let ci = 0;

  while (ui < user.length && ci < cand.length) {
    const uCh = user[ui];
    const cCh = cand[ci];

    // Skip ignorable punctuation on either side
    if (IGNORABLE_PUNCT_RE.test(uCh)) {
      ui++;
      continue;
    }
    if (IGNORABLE_PUNCT_RE.test(cCh)) {
      ci++;
      continue;
    }

    // Both whitespace -> consume consecutive spaces on both sides
    if (isWhitespaceChar(uCh) && isWhitespaceChar(cCh)) {
      while (ui < user.length && isWhitespaceChar(user[ui])) ui++;
      while (ci < cand.length && isWhitespaceChar(cand[ci])) ci++;
      continue;
    }

    // Candidate has a space (e.g. learner typed spaceless Romaji or JP) -> skip candidate space
    if (isWhitespaceChar(cCh)) {
      ci++;
      continue;
    }

    // In Japanese script, spaces are pedagogical/optional -> skip user spaces
    if (isJpInput && isWhitespaceChar(uCh)) {
      ui++;
      continue;
    }

    // In Romaji, allow accepted particle spellings (ha/wa, he/e, wo/o) at word boundaries
    if (
      !isJpInput &&
      isWordBoundary(user, ui - 1) &&
      isWordBoundary(cand, ci - 1)
    ) {
      const uTok = readAsciiWord(user, ui);
      const cTok = readAsciiWord(cand, ci);
      if (areEquivalentRomajiParticles(uTok.word, cTok.word)) {
        ui = uTok.end;
        ci = cTok.end;
        continue;
      }
    }

    // Direct case/width-insensitive character comparison
    if (toHalfWidthLower(uCh) === toHalfWidthLower(cCh)) {
      ui++;
      ci++;
      continue;
    }

    break;
  }

  // Consume any trailing ignorable punctuation if the entire prefix matched
  while (ui < user.length && IGNORABLE_PUNCT_RE.test(user[ui])) {
    ui++;
  }

  return {
    matchingPrefix: user.slice(0, ui),
    divergingPart: user.slice(ui),
  };
}

function countRomajiWordBoundaryMatches(text: string, token: string): number {
  const lower = toHalfWidthLower(text);
  const canon = token.toLowerCase().trim();
  let pattern = escapeRegExp(canon);
  if (canon === 'o' || canon === 'wo') pattern = '(?:o|wo)';
  else if (canon === 'wa' || canon === 'ha') pattern = '(?:wa|ha)';
  else if (canon === 'e' || canon === 'he') pattern = '(?:e|he)';

  const re = new RegExp(`(?:^|[\\s,.!?。、！？])${pattern}(?=$|[\\s,.!?。、！？])`, 'g');
  const matches = lower.match(re);
  return matches ? matches.length : 0;
}

function findTypedMistakeHint(
  typedInput: string,
  bestCand: TypedCandidate,
  challenge: GrammarChallenge,
  lang: Lang
): string | null {
  const hints = challenge.mistakeHints;
  if (!hints || hints.length === 0) return null;

  const normTyped = normalizeJapaneseInput(typedInput);
  if (!normTyped) return null;

  const isJpInput = HAS_JAPANESE_RE.test(typedInput);
  const tileMap = new Map(challenge.tiles.map((tile) => [tile.id, tile]));

  const getPatternStrings = (pattern: string[]): string[] => {
    const tiles = pattern
      .map((id) => tileMap.get(id))
      .filter((tile): tile is WordTile => Boolean(tile));
    if (tiles.length !== pattern.length || tiles.length === 0) return [];
    const candidates = new Set<string>();
    if (isJpInput) {
      const kanji = normalizeJapaneseInput(
        tiles.map((tile) => toPlainKanji(tile.jp.ruby)).join('')
      );
      const kana = normalizeJapaneseInput(
        tiles.map((tile) => tile.jp.kana).join('')
      );
      if (kanji) candidates.add(kanji);
      if (kana) candidates.add(kana);
    } else {
      const romaji = normalizeJapaneseInput(
        tiles.map((tile) => tile.jp.romaji).join(' ')
      );
      if (romaji) candidates.add(romaji);
    }
    return Array.from(candidates);
  };

  // Pass 1: exact pattern match
  for (const mh of hints) {
    if (!mh.pattern?.length) continue;
    const candidates = getPatternStrings(mh.pattern);
    if (candidates.some((c) => normTyped === c)) {
      return t(mh.message, lang);
    }
  }

  // Pass 2: pattern substring match (only if the pattern isn't also a substring of the valid candidate)
  for (const mh of hints) {
    if (!mh.pattern?.length) continue;
    const candidates = getPatternStrings(mh.pattern);
    if (
      candidates.some(
        (c) =>
          c.length >= 2 &&
          normTyped.includes(c) &&
          !bestCand.norm.includes(c)
      )
    ) {
      return t(mh.message, lang);
    }
  }

  // Pass 3: triggerTileId trap token match (must exceed expected occurrences in bestCand)
  for (const mh of hints) {
    if (!mh.triggerTileId) continue;
    const trapTile = tileMap.get(mh.triggerTileId);
    if (!trapTile) continue;

    if (isJpInput) {
      const kToken = normalizeJapaneseInput(toPlainKanji(trapTile.jp.ruby));
      const hToken = normalizeJapaneseInput(trapTile.jp.kana);
      if (
        (kToken &&
          countOccurrences(normTyped, kToken) >
            countOccurrences(bestCand.norm, kToken)) ||
        (hToken &&
          countOccurrences(normTyped, hToken) >
            countOccurrences(bestCand.norm, hToken))
      ) {
        return t(mh.message, lang);
      }
    } else {
      const rawRomaji = trapTile.jp.romaji.toLowerCase().trim();
      const normRomaji = normalizeJapaneseInput(rawRomaji);
      if (!normRomaji) continue;
      if (normRomaji.length <= 2) {
        const userCount = countRomajiWordBoundaryMatches(typedInput, rawRomaji);
        const candCount = countRomajiWordBoundaryMatches(
          bestCand.display,
          rawRomaji
        );
        if (userCount > candCount) {
          return t(mh.message, lang);
        }
      } else if (
        countOccurrences(normTyped, normRomaji) >
        countOccurrences(bestCand.norm, normRomaji)
      ) {
        return t(mh.message, lang);
      }
    }
  }

  return null;
}

function tokenizeRomaji(str: string): string[] {
  return toHalfWidthLower(str)
    .replace(/[。、！？.,!?'"「」『』（）()~〜・]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

function canonicalRomajiParticle(tok: string): string {
  if (tok === 'ha') return 'wa';
  if (tok === 'he') return 'e';
  if (tok === 'wo') return 'o';
  return tok;
}

interface ParticleDiagnosis {
  kind: 'swap' | 'missing' | 'extra';
  wrongParticle?: string;
}

function detectParticleMismatch(
  trimmedInput: string,
  normUser: string,
  bestCand: TypedCandidate,
  challenge: GrammarChallenge,
  isJpInput: boolean,
  isIncomplete: boolean
): ParticleDiagnosis | null {
  if (isIncomplete) return null;

  if (!isJpInput) {
    const userRawTokens = tokenizeRomaji(trimmedInput);
    const candRawTokens = tokenizeRomaji(bestCand.display);
    if (userRawTokens.length < 2 || candRawTokens.length < 2) return null;

    // Require decent non-particle overlap so totally unrelated input isn't misdiagnosed
    const userContent = userRawTokens
      .filter((tok) => !ROMAJI_PARTICLES.has(tok))
      .map((tok) => normalizeJapaneseInput(tok));
    const candContent = candRawTokens
      .filter((tok) => !ROMAJI_PARTICLES.has(tok))
      .map((tok) => normalizeJapaneseInput(tok));
    const contentDenom = Math.max(userContent.length, candContent.length);
    const contentOverlap =
      contentDenom > 0 ? multisetOverlap(userContent, candContent) / contentDenom : 0;
    if (contentOverlap < 0.5) return null;

    const userParticles = userRawTokens.filter((tok) =>
      ROMAJI_PARTICLES.has(tok)
    );
    const candParticles = candRawTokens.filter((tok) =>
      ROMAJI_PARTICLES.has(tok)
    );

    const candCounts = new Map<string, number>();
    for (const p of candParticles) {
      const c = canonicalRomajiParticle(p);
      candCounts.set(c, (candCounts.get(c) ?? 0) + 1);
    }

    const userCounts = new Map<string, number>();
    for (const p of userParticles) {
      const c = canonicalRomajiParticle(p);
      userCounts.set(c, (userCounts.get(c) ?? 0) + 1);
    }

    const extraUserParticles: string[] = [];
    const remainingCand = new Map(candCounts);
    for (const rawP of userParticles) {
      const canon = canonicalRomajiParticle(rawP);
      const rem = remainingCand.get(canon) ?? 0;
      if (rem > 0) {
        remainingCand.set(canon, rem - 1);
      } else {
        extraUserParticles.push(rawP);
      }
    }

    let missingCandCount = 0;
    for (const rem of remainingCand.values()) {
      missingCandCount += rem;
    }

    if (extraUserParticles.length > 0 && missingCandCount > 0) {
      return { kind: 'swap', wrongParticle: extraUserParticles[0] };
    }
    if (extraUserParticles.length > 0 && missingCandCount === 0) {
      return { kind: 'extra', wrongParticle: extraUserParticles[0] };
    }
    if (missingCandCount > 0 && extraUserParticles.length === 0) {
      return { kind: 'missing' };
    }
    return null;
  }

  // Japanese-script minimal prefix/suffix diff check
  let lcp = 0;
  const minLen = Math.min(normUser.length, bestCand.norm.length);
  while (lcp < minLen && normUser[lcp] === bestCand.norm[lcp]) {
    lcp++;
  }
  let lcs = 0;
  while (
    lcs < minLen - lcp &&
    normUser[normUser.length - 1 - lcs] ===
      bestCand.norm[bestCand.norm.length - 1 - lcs]
  ) {
    lcs++;
  }

  const userDiff = normUser.slice(lcp, normUser.length - lcs);
  const candDiff = bestCand.norm.slice(lcp, bestCand.norm.length - lcs);

  // Collect known particle kana from this challenge to increase precision
  const challengeParticleStrings = new Set(
    challenge.tiles
      .filter((tile) => tile.role === 'particle')
      .map((tile) => normalizeJapaneseInput(tile.jp.kana))
      .filter(Boolean)
  );

  const isKnownParticle = (s: string) =>
    JP_PARTICLES.has(s) || challengeParticleStrings.has(s);

  if (userDiff && candDiff && isKnownParticle(userDiff) && isKnownParticle(candDiff)) {
    return { kind: 'swap', wrongParticle: userDiff };
  }
  if (!userDiff && candDiff && isKnownParticle(candDiff) && lcp > 0 && lcs > 0) {
    return { kind: 'missing' };
  }
  if (userDiff && !candDiff && isKnownParticle(userDiff) && lcp > 0 && lcs > 0) {
    return { kind: 'extra', wrongParticle: userDiff };
  }

  return null;
}

function detectTypedWordOrderMismatch(
  trimmedInput: string,
  normUser: string,
  bestCand: TypedCandidate,
  challenge: GrammarChallenge,
  isJpInput: boolean
): { isOrderMismatch: boolean; verbNotAtEnd: boolean } {
  if (!isJpInput) {
    const userTokens = tokenizeRomaji(trimmedInput).map((tok) =>
      normalizeJapaneseInput(canonicalRomajiParticle(tok))
    );
    const candTokens = tokenizeRomaji(bestCand.display).map((tok) =>
      normalizeJapaneseInput(canonicalRomajiParticle(tok))
    );

    if (userTokens.length >= 2 && candTokens.length >= 2) {
      const overlap = multisetOverlap(userTokens, candTokens);
      const ratio = overlap / Math.max(userTokens.length, candTokens.length);
      const lcs = lcsLength(userTokens, candTokens);
      if (ratio >= 0.7 && lcs < overlap) {
        const lastCandTok = candTokens[candTokens.length - 1];
        const verbNotAtEnd =
          Boolean(lastCandTok) &&
          userTokens.includes(lastCandTok) &&
          userTokens[userTokens.length - 1] !== lastCandTok;
        return { isOrderMismatch: true, verbNotAtEnd };
      }
    }
    return { isOrderMismatch: false, verbNotAtEnd: false };
  }

  // Japanese script: find positions of the expected sequence's tiles inside normUser
  const tileMap = new Map(challenge.tiles.map((tile) => [tile.id, tile]));
  const seqTiles =
    bestCand.seqTiles ??
    (challenge.acceptedTileSequences[0] ?? [])
      .map((id) => tileMap.get(id))
      .filter((tile): tile is WordTile => Boolean(tile));

  if (seqTiles.length < 2) {
    return { isOrderMismatch: false, verbNotAtEnd: false };
  }

  const matchedPositions: Array<{ seqIdx: number; pos: number; tile: WordTile }> = [];
  for (let i = 0; i < seqTiles.length; i++) {
    const tile = seqTiles[i];
    const kForm = normalizeJapaneseInput(toPlainKanji(tile.jp.ruby));
    const hForm = normalizeJapaneseInput(tile.jp.kana);
    // Avoid spurious matches on 1-char particles unless we only count multi-char or exact matches
    const forms = [kForm, hForm].filter(
      (f, idx, arr) => f.length >= 2 && arr.indexOf(f) === idx
    );
    let foundPos = -1;
    for (const f of forms) {
      const p = normUser.indexOf(f);
      if (p !== -1) {
        foundPos = p;
        break;
      }
    }
    if (foundPos !== -1) {
      matchedPositions.push({ seqIdx: i, pos: foundPos, tile });
    }
  }

  const multiCharCount = seqTiles.filter(
    (tile) => normalizeJapaneseInput(tile.jp.kana).length >= 2
  ).length;

  if (
    matchedPositions.length >= 2 &&
    multiCharCount > 0 &&
    matchedPositions.length / multiCharCount >= 0.65
  ) {
    let hasInversion = false;
    for (let i = 0; i < matchedPositions.length - 1; i++) {
      if (matchedPositions[i].pos > matchedPositions[i + 1].pos) {
        hasInversion = true;
        break;
      }
    }
    if (hasInversion) {
      const lastMatch = matchedPositions[matchedPositions.length - 1];
      const maxPos = Math.max(...matchedPositions.map((m) => m.pos));
      const verbNotAtEnd =
        isSentenceEndingTile(lastMatch.tile) && lastMatch.pos < maxPos;
      return { isOrderMismatch: true, verbNotAtEnd };
    }
  }

  return { isOrderMismatch: false, verbNotAtEnd: false };
}

function getNearTypoSnippet(
  trimmedInput: string,
  typedDiff: TypedDiffHighlight,
  isJpInput: boolean
): string {
  const divIdx = typedDiff.matchingPrefix.length;

  if (!isJpInput) {
    // Locate whitespace-delimited token spanning (or immediately preceding) divIdx
    const spans: Array<{ text: string; start: number; end: number }> = [];
    const re = /\S+/g;
    let m: RegExpExecArray | null;
    while ((m = re.exec(trimmedInput)) !== null) {
      spans.push({ text: m[0], start: m.index, end: m.index + m[0].length });
    }

    for (const sp of spans) {
      if (divIdx >= sp.start && divIdx < sp.end) {
        return sp.text;
      }
    }
    // If divergence falls right on whitespace (e.g. "atarashi kamera" missing trailing "i")
    for (let i = spans.length - 1; i >= 0; i--) {
      if (spans[i].end <= divIdx) {
        return spans[i].text;
      }
    }
    return spans[0]?.text ?? trimmedInput.slice(0, 14);
  }

  const start = Math.max(0, divIdx - 2);
  const end = Math.min(trimmedInput.length, divIdx + 4);
  const chunk = trimmedInput.slice(start, end).trim();
  return chunk || trimmedInput.slice(0, 8);
}

function getDivergingSnippet(
  trimmedInput: string,
  typedDiff: TypedDiffHighlight
): string {
  const raw = (typedDiff.divergingPart || trimmedInput).trim();
  if (raw.length <= 20) return raw;
  return `${raw.slice(0, 18).trimEnd()}…`;
}

export function diagnoseTypedMistake(
  typedInput: string,
  challenge: GrammarChallenge,
  lang: Lang,
  _scriptLevel: ScriptLevel
): MistakeDiagnosis {
  const trimmedInput = typedInput.trim();
  if (!trimmedInput) {
    return {
      headline: lang === 'es' ? 'Escribe tu respuesta' : 'Type your answer',
      reasons: [
        lang === 'es'
          ? 'Escribe la oración en hiragana, kanji o romaji y vuelve a verificar.'
          : 'Type the sentence in Hiragana, Kanji, or Romaji and check again.',
      ],
    };
  }

  const isJpInput = HAS_JAPANESE_RE.test(trimmedInput);
  const normUser = normalizeJapaneseInput(trimmedInput);
  const strictUser = strictNormalize(trimmedInput);

  const candidates = buildTypedCandidates(challenge, isJpInput);
  const bestCand =
    candidates.length > 0
      ? pickClosestCandidate(
          trimmedInput,
          normUser,
          strictUser,
          candidates,
          isJpInput
        )
      : {
          display: isJpInput
            ? toNaturalKanji(challenge.solution.ruby)
            : challenge.solution.romaji,
          norm: normalizeJapaneseInput(
            isJpInput ? challenge.solution.kana : challenge.solution.romaji
          ),
          strictNorm: strictNormalize(
            isJpInput ? challenge.solution.kana : challenge.solution.romaji
          ),
          isKanji: isJpInput,
        };

  const typedDiff = computeTypedDiff(trimmedInput, bestCand.display, isJpInput);
  const normDist = levenshtein(normUser, bestCand.norm);
  const strictDist = levenshtein(strictUser, bestCand.strictNorm);
  const effectiveDist = normDist > 0 ? normDist : strictDist;

  const reasons: string[] = [];

  // 1. Authored mistake hints first
  const authoredHint = findTypedMistakeHint(
    trimmedInput,
    bestCand,
    challenge,
    lang
  );
  pushUniqueReason(reasons, authoredHint);

  // Evaluate structural categories
  const isPrefixIncomplete =
    normUser.length > 0 &&
    normUser.length < bestCand.norm.length &&
    bestCand.norm.startsWith(normUser);

  const isSuffixIncomplete =
    normUser.length > 0 &&
    normUser.length < bestCand.norm.length &&
    bestCand.norm.endsWith(normUser);

  const hasMeaningfulOverlap = (() => {
    if (typedDiff.matchingPrefix.length >= Math.min(4, Math.ceil(trimmedInput.length * 0.45))) {
      return true;
    }
    if (normUser.length >= 2 && bestCand.norm.includes(normUser)) {
      return true;
    }
    if (!isJpInput) {
      const uToks = tokenizeRomaji(trimmedInput)
        .filter((tok) => !ROMAJI_PARTICLES.has(tok))
        .map((tok) => normalizeJapaneseInput(tok));
      const cToks = tokenizeRomaji(bestCand.display)
        .filter((tok) => !ROMAJI_PARTICLES.has(tok))
        .map((tok) => normalizeJapaneseInput(tok));
      return multisetOverlap(uToks, cToks) >= 1;
    }
    const seqTiles = bestCand.seqTiles ?? [];
    return seqTiles.some((tile) => {
      const h = normalizeJapaneseInput(tile.jp.kana);
      const k = normalizeJapaneseInput(toPlainKanji(tile.jp.ruby));
      return (h.length >= 2 && normUser.includes(h)) || (k.length >= 2 && normUser.includes(k));
    });
  })();

  const isShortIncomplete =
    bestCand.norm.length > 0 &&
    normUser.length < bestCand.norm.length * 0.75 &&
    hasMeaningfulOverlap;
  const isIncomplete =
    isPrefixIncomplete || isSuffixIncomplete || isShortIncomplete;

  const containsFullCandidate =
    bestCand.norm.length > 0 &&
    normUser.length > bestCand.norm.length &&
    normUser.includes(bestCand.norm);
  const isExtraLength =
    containsFullCandidate ||
    (bestCand.norm.length > 0 && normUser.length > bestCand.norm.length * 1.25);

  const orderCheck = detectTypedWordOrderMismatch(
    trimmedInput,
    normUser,
    bestCand,
    challenge,
    isJpInput
  );

  const particleCheck =
    orderCheck.isOrderMismatch || containsFullCandidate
      ? null
      : detectParticleMismatch(
          trimmedInput,
          normUser,
          bestCand,
          challenge,
          isJpInput,
          isIncomplete
        );

  const isSmallTypo =
    !particleCheck &&
    !orderCheck.isOrderMismatch &&
    !isIncomplete &&
    !isExtraLength &&
    effectiveDist > 0 &&
    effectiveDist <= 2 &&
    Math.max(normUser.length, bestCand.norm.length) >= 5;

  let headline = lang === 'es' ? 'Revisa tu respuesta' : 'Check your phrasing';

  // 2. Particle mismatch
  if (particleCheck) {
    if (particleCheck.kind === 'swap' && particleCheck.wrongParticle) {
      headline = lang === 'es' ? 'Partícula incorrecta' : 'Wrong particle';
      const pLabel = quote(particleCheck.wrongParticle);
      pushUniqueReason(
        reasons,
        lang === 'es'
          ? `Revisa la partícula ${pLabel}: no corresponde aquí. Prueba con otra.`
          : `Check the particle ${pLabel} — it doesn't fit here. Try a different particle.`
      );
    } else if (particleCheck.kind === 'extra' && particleCheck.wrongParticle) {
      headline = lang === 'es' ? 'Partícula de más' : 'Extra particle';
      const pLabel = quote(particleCheck.wrongParticle);
      pushUniqueReason(
        reasons,
        lang === 'es'
          ? `Revisa la partícula ${pLabel}: parece que no hace falta en esta oración.`
          : `Check the particle ${pLabel} — it doesn't seem to belong in this sentence.`
      );
    } else {
      headline = lang === 'es' ? 'Falta una partícula' : 'Missing a particle';
      pushUniqueReason(
        reasons,
        lang === 'es'
          ? 'Parece que te falta una partícula en la oración.'
          : "It looks like you're missing a particle in your sentence."
      );
    }
  }

  // 3. Word order mismatch
  if (orderCheck.isOrderMismatch) {
    headline =
      lang === 'es'
        ? 'Revisa el orden de las palabras'
        : 'Check the word order';
    pushUniqueReason(
      reasons,
      lang === 'es'
        ? 'Usaste las palabras correctas, pero revisa el orden en japonés.'
        : 'You used the right words, but check the Japanese word order.'
    );
    if (orderCheck.verbNotAtEnd) {
      pushUniqueReason(
        reasons,
        lang === 'es'
          ? 'En japonés, el verbo o la terminación siempre va al final.'
          : 'In Japanese, the verb or sentence ending goes at the very end.'
      );
    }
  }

  // 4. Small typo
  if (isSmallTypo) {
    headline = lang === 'es' ? 'Pequeño error de escritura' : 'Small typo';
    const nearChunk = quote(
      getNearTypoSnippet(trimmedInput, typedDiff, isJpInput)
    );
    pushUniqueReason(
      reasons,
      lang === 'es'
        ? `¡Muy cerca! Hay un pequeño error de escritura cerca de ${nearChunk}.`
        : `Very close! There's a small typo near ${nearChunk}.`
    );
  }

  // 5. Incomplete / missing part
  if (isIncomplete && !orderCheck.isOrderMismatch) {
    if (!particleCheck) {
      headline = lang === 'es' ? 'Respuesta incompleta' : 'Incomplete answer';
    }
    pushUniqueReason(
      reasons,
      isPrefixIncomplete
        ? lang === 'es'
          ? 'Tu respuesta está incompleta: parece que falta el final de la oración.'
          : "Your answer is incomplete — it looks like you're missing the end of the sentence."
        : isSuffixIncomplete
          ? lang === 'es'
            ? 'Tu respuesta está en orden, pero parece que falta el principio de la oración.'
            : "What you typed is in order, but it looks like you're missing the beginning of the sentence."
          : lang === 'es'
            ? 'Tu respuesta está incompleta: parece que falta una parte de la oración.'
            : "Your answer is incomplete — it looks like part of the sentence is missing."
    );
  }

  // 6. Extra words / characters
  if (isExtraLength && !orderCheck.isOrderMismatch) {
    if (!particleCheck) {
      headline = lang === 'es' ? 'Palabras de más' : 'Extra words or characters';
    }
    pushUniqueReason(
      reasons,
      lang === 'es'
        ? 'Tu respuesta tiene palabras o caracteres que sobran.'
        : "Your answer includes extra words or characters that aren't needed."
    );
  }

  // 7. Wrong phrasing / divergence fallback (never blindly paste challenge.grammarNote)
  if (reasons.length === 0) {
    const divSnippet = quote(getDivergingSnippet(trimmedInput, typedDiff));
    pushUniqueReason(
      reasons,
      lang === 'es'
        ? `Tu respuesta cambia a partir de ${divSnippet}. Revisa la consigna e inténtalo de nuevo, o toca "Ver respuesta" abajo.`
        : `Your answer diverges at ${divSnippet} — check the prompt and try again, or use "Show Answer" below.`
    );
  }

  return {
    headline,
    reasons: reasons.slice(0, 3),
    typedDiff,
  };
}
