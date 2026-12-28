import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import NumberFlow from '@number-flow/react';
import {
  ArrowLeftRight,
  ArrowRight,
  Award,
  BookOpen,
  BookOpenText,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Flame,
  GraduationCap,
  HelpCircle,
  Lightbulb,
  PenTool,
  Sparkles,
  Trash2,
  Undo2,
  Volume2,
  XCircle,
} from 'lucide-react';
import type {
  BilingualText,
  ChapterId,
  JpPhrase,
  Lang,
  ScriptLevel,
} from '../types/game';
import {
  HIRAGANA_CHARS,
  KANJI_N5_ENTRIES,
  KATAKANA_CHARS,
  type KanaChar,
  type KanaRowGroup,
  type KanjiEntry,
  type KanjiGroupId,
} from '../data/scriptPractice';
import {
  CONFUSABLE_TWINS,
  EXTRA_KANJI_N5_ENTRIES,
  REAL_WORLD_READINGS,
  type ConfusableTwinGroup,
  type ConfusableTwinItem,
  type RealWorldReadingItem,
} from '../data/scriptPracticeExtra';
import { UI_TEXT, t } from '../i18n/ui';
import { toNaturalKanji } from '../utils/jpText';
import { JpText } from './JpText';
import { ResponsiveOverlay } from './ResponsiveOverlay';
import { VoicePracticeButton } from './VoicePracticeButton';
import { speakJapanese, stopJapaneseSpeech } from '../utils/speech';
import '../styles/scriptPractice.css';

export interface ScriptPracticeViewProps {
  lang: Lang;
  scriptLevel: ScriptLevel;
  currentChapter: ChapterId;
  audioEnabled: boolean;
  slowAudio: boolean;
  onAwardXp: (amount: number) => void;
  masteredScriptIds?: string[];
  onToggleMasteredScript?: (id: string) => void;
}

type ScriptSystem = 'hiragana' | 'katakana' | 'kanji';
type ScriptViewMode = 'chart' | 'quiz' | 'twins' | 'reading';
type KanaFilter = KanaRowGroup | 'all';
type KanjiFilter = 'tailored' | KanjiGroupId | 'all';
type KanaQuizDirection = 'kana-to-romaji' | 'romaji-to-kana';
type KanjiQuizDirection = 'kanji-to-meaning' | 'kanji-to-reading';
type ReadingKanjiScope = 'tailored' | 'all';
type ReadingKanjiDirection = 'meaning' | 'reading';

interface KanaGridRow {
  rowKey: string;
  rowLabel: string;
  cells: (KanaChar | null)[];
}

interface KanaQuizChoice {
  id: string;
  item: KanaChar;
}

interface KanaQuizQuestion {
  kind: 'kana';
  id: string;
  target: KanaChar;
  direction: KanaQuizDirection;
  choices: KanaQuizChoice[];
}

interface KanjiQuizChoice {
  id: string;
  entry: KanjiEntry;
}

interface KanjiQuizQuestion {
  kind: 'kanji';
  id: string;
  target: KanjiEntry;
  direction: KanjiQuizDirection;
  choices: KanjiQuizChoice[];
}

type ScriptQuizQuestion = KanaQuizQuestion | KanjiQuizQuestion;

interface TwinsQueueEntry {
  groupId: string;
  glyph: string;
}

interface TwinsQuestion {
  id: string;
  system: ScriptSystem;
  group: ConfusableTwinGroup;
  target: ConfusableTwinItem;
  choices: ConfusableTwinItem[];
}

interface HiraganaReadingEntry {
  id: string;
  group: KanaRowGroup;
  sourceChar: KanaChar;
  jp: JpPhrase;
  meaning: BilingualText;
}

interface ReadingDrillItem {
  id: string;
  system: ScriptSystem;
  jp: JpPhrase;
  meaning: BilingualText;
  category: BilingualText;
  hint: BilingualText;
  chapter?: number;
  focusChar?: KanaChar;
}

interface ReadingChoice {
  id: string;
  item: ReadingDrillItem;
}

interface ReadingQuestion {
  id: string;
  system: ScriptSystem;
  direction: 'meaning' | 'reading';
  target: ReadingDrillItem;
  choices: ReadingChoice[];
}

interface StrokePoint {
  x: number;
  y: number;
}

type StrokePath = StrokePoint[];

const STUDIO_COPY = {
  modeChart: { en: 'Chart', es: 'Tabla' },
  modeQuiz: { en: 'Quiz', es: 'Quiz' },
  modeTwins: { en: 'Twins', es: 'Gemelos' },
  modeReading: { en: 'Real reading', es: 'Lectura real' },
  ariaViewMode: {
    en: 'Practice studio mode',
    es: 'Modo del taller de escritura',
  },
  masteredCounter: { en: 'Mastered', es: 'Dominados' },
  markMastered: { en: 'Mark mastered', es: 'Marcar como dominado' },
  masteredDone: { en: 'Mastered', es: 'Dominado' },
  ariaToggleMastered: {
    en: 'Toggle mastered status',
    es: 'Marcar o desmarcar como dominado',
  },
  ariaMasteredBadge: { en: 'Mastered', es: 'Dominado' },

  drawTitle: { en: 'Trace pad', es: 'Pizarrón de trazos' },
  drawHint: {
    en: 'Trace with finger or mouse',
    es: 'Traza con el dedo o el mouse',
  },
  drawUndo: { en: 'Undo', es: 'Deshacer' },
  drawClear: { en: 'Clear', es: 'Borrar' },
  drawGuideOn: { en: 'Guide: On', es: 'Guía: Sí' },
  drawGuideOff: { en: 'Guide: Off', es: 'Guía: No' },
  ariaDrawCanvas: {
    en: 'Drawing practice canvas for {glyph}',
    es: 'Pizarrón para practicar el trazo de {glyph}',
  },

  twinsAllFilter: { en: 'All pairs', es: 'Todos los pares' },
  twinsBadge: { en: 'Twin duel', es: 'Duelo de gemelos' },
  twinsPromptKana: {
    en: 'Listen and pick the matching character:',
    es: 'Escucha y distingue el carácter correcto:',
  },
  twinsPromptKanji: {
    en: 'Which look-alike kanji matches this meaning?',
    es: '¿Cuál de estos kanji parecidos corresponde a este significado?',
  },
  twinsKeyRule: {
    en: 'How to tell them apart',
    es: 'Clave para distinguirlos',
  },
  twinsShortcutsHint: {
    en: '1–3 Answer · R Listen · Enter Next',
    es: '1–3 Elegir · R Escuchar · Enter Siguiente',
  },
  twinsTargetTag: { en: 'Target', es: 'Objetivo' },

  readingAllFilter: { en: 'All', es: 'Todos' },
  readingDirMeaning: { en: 'Kanji → Meaning', es: 'Kanji → Significado' },
  readingDirKana: { en: 'Kanji → Reading', es: 'Kanji → Lectura' },
  readingPromptKatakana: {
    en: 'Read this real-world Katakana word and pick its meaning:',
    es: 'Lee esta palabra en katakana y elige su significado:',
  },
  readingPromptHiragana: {
    en: 'Read this Hiragana word and choose its meaning:',
    es: 'Lee esta palabra en hiragana y elige su significado:',
  },
  readingPromptKanjiMeaning: {
    en: 'Read this Kanji word and pick its meaning:',
    es: 'Lee esta palabra en kanji y elige su significado:',
  },
  readingPromptKanjiReading: {
    en: 'Choose the right reading for this Kanji word:',
    es: 'Elige la lectura correcta de esta palabra en kanji:',
  },
  readingTipLabel: { en: 'Reading note', es: 'Nota de lectura' },
  readingFocusChar: { en: 'Focus', es: 'Enfoque' },
  readingAudioHideNote: {
    en: 'Read first, then listen to check',
    es: 'Intenta leerlo antes de escuchar',
  },
  ariaTwinsFilter: {
    en: 'Confusable twin groups',
    es: 'Grupos de caracteres parecidos',
  },
  ariaReadingFilter: {
    en: 'Real-world reading filter',
    es: 'Filtro de lectura real',
  },
} as const;

/**
 * Full 125-kanji Minna no Nihongo I pool:
 * 100 core entries + 25 extra entries, stably sorted by chapter then original order.
 */
const ALL_KANJI_N5_ENTRIES: KanjiEntry[] = [
  ...KANJI_N5_ENTRIES,
  ...EXTRA_KANJI_N5_ENTRIES,
]
  .map((entry, idx) => ({ entry, idx }))
  .sort((a, b) => a.entry.chapter - b.entry.chapter || a.idx - b.idx)
  .map((wrapped) => wrapped.entry);

const HIRAGANA_ID_BY_CHAR = new Map<string, string>(
  HIRAGANA_CHARS.map((c) => [c.char, c.id])
);
const KATAKANA_ID_BY_CHAR = new Map<string, string>(
  KATAKANA_CHARS.map((c) => [c.char, c.id])
);
const KANJI_ID_BY_CHAR = new Map<string, string>(
  ALL_KANJI_N5_ENTRIES.map((k) => [k.kanji, k.id])
);

const HIRAGANA_POOL_IDS = HIRAGANA_CHARS.map((c) => c.id);
const KATAKANA_POOL_IDS = KATAKANA_CHARS.map((c) => c.id);
const KANJI_POOL_IDS = ALL_KANJI_N5_ENTRIES.map((k) => k.id);

const TWINS_BY_SYSTEM: Record<ScriptSystem, ConfusableTwinGroup[]> = {
  hiragana: CONFUSABLE_TWINS.filter((g) => g.system === 'hiragana'),
  katakana: CONFUSABLE_TWINS.filter((g) => g.system === 'katakana'),
  kanji: CONFUSABLE_TWINS.filter((g) => g.system === 'kanji'),
};

const KATAKANA_REAL_READINGS: ReadingDrillItem[] = REAL_WORLD_READINGS.filter(
  (r): r is RealWorldReadingItem => r.system === 'katakana'
).map((r) => ({
  id: r.id,
  system: 'katakana',
  jp: r.jp,
  meaning: r.meaning,
  category: r.category,
  hint: r.hint,
}));

const KATAKANA_READING_CATEGORIES: { key: string; label: BilingualText }[] =
  Array.from(
    new Map(
      KATAKANA_REAL_READINGS.map((item) => [item.category.en, item.category])
    ).entries()
  ).map(([key, label]) => ({ key, label }));

const KANJI_REAL_READINGS: ReadingDrillItem[] = REAL_WORLD_READINGS.filter(
  (r): r is RealWorldReadingItem => r.system === 'kanji'
).map((r) => ({
  id: r.id,
  system: 'kanji',
  jp: r.jp,
  meaning: r.meaning,
  category: r.category,
  hint: r.hint,
  chapter: r.chapter,
}));

const HIRAGANA_GROUP_LABEL: Record<KanaRowGroup, BilingualText> = {
  basic: { en: 'Basic Hiragana', es: 'Hiragana básico' },
  dakuten: { en: 'Dakuten Hiragana', es: 'Hiragana con dakuten' },
  yoon: { en: 'Hiragana Combinations', es: 'Combinaciones de hiragana' },
};

const HIRAGANA_REAL_READINGS: ReadingDrillItem[] = (() => {
  const seenKana = new Set<string>();
  const out: HiraganaReadingEntry[] = [];
  for (const item of HIRAGANA_CHARS) {
    const kanaKey = item.example.jp.kana.trim();
    if (seenKana.has(kanaKey)) continue;
    seenKana.add(kanaKey);
    out.push({
      id: `rw-h-${item.id}`,
      group: item.group,
      sourceChar: item,
      jp: item.example.jp,
      meaning: item.example.meaning,
    });
  }
  return out.map((entry) => ({
    id: entry.id,
    system: 'hiragana',
    jp: entry.jp,
    meaning: entry.meaning,
    category: HIRAGANA_GROUP_LABEL[entry.group],
    hint: entry.sourceChar.mnemonic,
    focusChar: entry.sourceChar,
  }));
})();

const VOWEL_HEADERS_5 = ['a', 'i', 'u', 'e', 'o'] as const;
const VOWEL_HEADERS_YOON = ['ya', 'yu', 'yo'] as const;

const ROW_LABEL_MAP: Record<string, string> = {
  a: '∅',
  ka: 'k',
  sa: 's',
  ta: 't',
  na: 'n',
  ha: 'h',
  ma: 'm',
  ya: 'y',
  ra: 'r',
  wa: 'w',
  ga: 'g',
  za: 'z',
  da: 'd',
  ba: 'b',
  pa: 'p',
  kya: 'k',
  sha: 'sh',
  cha: 'ch',
  nya: 'n',
  hya: 'h',
  mya: 'm',
  rya: 'r',
  gya: 'g',
  ja: 'j',
  bya: 'b',
  pya: 'p',
};

const DRAW_PAD_SIZE = 200;

function shuffleArray<T>(items: readonly T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function normalizeChoiceKey(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, ' ');
}

function formatStrokeCount(count: number, lang: Lang): string {
  const tpl =
    count === 1
      ? t(UI_TEXT.scriptStrokeSingular, lang)
      : t(UI_TEXT.scriptStrokePlural, lang);
  return tpl.replace('{n}', String(count));
}

function getShortMeaning(fullMeaning: string): string {
  const firstPart = fullMeaning.split('/')[0]?.trim();
  return firstPart || fullMeaning;
}

function getCompactTwinPillLabel(group: ConfusableTwinGroup): string {
  return group.items.map((i) => i.glyph).join(' / ');
}

function findScriptIdForTwin(
  system: ScriptSystem,
  glyph: string
): string | null {
  if (system === 'hiragana') return HIRAGANA_ID_BY_CHAR.get(glyph) ?? null;
  if (system === 'katakana') return KATAKANA_ID_BY_CHAR.get(glyph) ?? null;
  return KANJI_ID_BY_CHAR.get(glyph) ?? null;
}

function getTwinSpeechTarget(
  system: ScriptSystem,
  item: ConfusableTwinItem
): string {
  if (system === 'kanji') {
    return item.reading.split('/')[0]?.trim() || item.glyph;
  }
  return item.glyph;
}

function buildKanaGridRows(
  chars: readonly KanaChar[],
  group: KanaRowGroup
): KanaGridRow[] {
  const grouped = new Map<string, KanaChar[]>();
  for (const item of chars) {
    if (item.group !== group) continue;
    const list = grouped.get(item.row);
    if (list) {
      list.push(item);
    } else {
      grouped.set(item.row, [item]);
    }
  }

  const rows: KanaGridRow[] = [];
  for (const [rowKey, items] of grouped.entries()) {
    if (group === 'yoon') {
      const cells: (KanaChar | null)[] = [null, null, null];
      for (const item of items) {
        if (item.col === 0) cells[0] = item;
        else if (item.col === 2) cells[1] = item;
        else if (item.col === 4) cells[2] = item;
      }
      rows.push({
        rowKey,
        rowLabel: ROW_LABEL_MAP[rowKey] ?? rowKey,
        cells,
      });
    } else {
      const cells: (KanaChar | null)[] = [null, null, null, null, null];
      for (const item of items) {
        cells[item.col] = item;
      }
      rows.push({
        rowKey,
        rowLabel: ROW_LABEL_MAP[rowKey] ?? rowKey,
        cells,
      });
    }
  }

  return rows;
}

function getKanaPool(
  system: 'hiragana' | 'katakana',
  filter: KanaFilter
): KanaChar[] {
  const source = system === 'hiragana' ? HIRAGANA_CHARS : KATAKANA_CHARS;
  if (filter === 'all') return source;
  return source.filter((item) => item.group === filter);
}

function getKanjiPool(
  filter: KanjiFilter,
  currentChapter: ChapterId
): KanjiEntry[] {
  if (filter === 'all') return ALL_KANJI_N5_ENTRIES;
  if (filter === 'tailored') {
    const filtered = ALL_KANJI_N5_ENTRIES.filter(
      (entry) => entry.chapter <= currentChapter
    );
    return filtered.length >= 4
      ? filtered
      : ALL_KANJI_N5_ENTRIES.filter((entry) => entry.group === 'ch1-5');
  }
  return ALL_KANJI_N5_ENTRIES.filter((entry) => entry.group === filter);
}

function buildKanaQuizQuestion(
  target: KanaChar,
  pool: readonly KanaChar[],
  allSystemChars: readonly KanaChar[],
  direction: KanaQuizDirection,
  seq: number
): KanaQuizQuestion {
  const seenRomaji = new Set<string>([normalizeChoiceKey(target.romaji)]);
  const seenChar = new Set<string>([target.char]);
  const distractors: KanaChar[] = [];

  const tryPickFrom = (candidates: readonly KanaChar[]) => {
    for (const candidate of shuffleArray(candidates)) {
      if (distractors.length >= 3) break;
      if (candidate.id === target.id) continue;
      const romKey = normalizeChoiceKey(candidate.romaji);
      if (seenRomaji.has(romKey) || seenChar.has(candidate.char)) continue;
      seenRomaji.add(romKey);
      seenChar.add(candidate.char);
      distractors.push(candidate);
    }
  };

  tryPickFrom(pool);
  if (distractors.length < 3) {
    tryPickFrom(allSystemChars);
  }

  const choices: KanaQuizChoice[] = shuffleArray([target, ...distractors]).map(
    (item) => ({
      id: item.id,
      item,
    })
  );

  return {
    kind: 'kana',
    id: `${target.id}-${direction}-${seq}`,
    target,
    direction,
    choices,
  };
}

function buildKanjiQuizQuestion(
  target: KanjiEntry,
  pool: readonly KanjiEntry[],
  direction: KanjiQuizDirection,
  seq: number
): KanjiQuizQuestion {
  const seenKanji = new Set<string>([target.kanji]);
  const seenEn = new Set<string>([normalizeChoiceKey(target.meaning.en)]);
  const seenEs = new Set<string>([normalizeChoiceKey(target.meaning.es)]);
  const seenReading = new Set<string>([
    normalizeChoiceKey(target.primaryReading),
  ]);
  const distractors: KanjiEntry[] = [];

  const tryPickFrom = (candidates: readonly KanjiEntry[]) => {
    for (const candidate of shuffleArray(candidates)) {
      if (distractors.length >= 3) break;
      if (candidate.id === target.id || seenKanji.has(candidate.kanji)) {
        continue;
      }
      if (direction === 'kanji-to-meaning') {
        const enKey = normalizeChoiceKey(candidate.meaning.en);
        const esKey = normalizeChoiceKey(candidate.meaning.es);
        if (seenEn.has(enKey) || seenEs.has(esKey)) continue;
        seenEn.add(enKey);
        seenEs.add(esKey);
      } else {
        const readKey = normalizeChoiceKey(candidate.primaryReading);
        if (seenReading.has(readKey)) continue;
        seenReading.add(readKey);
      }
      seenKanji.add(candidate.kanji);
      distractors.push(candidate);
    }
  };

  tryPickFrom(pool);
  if (distractors.length < 3) {
    tryPickFrom(ALL_KANJI_N5_ENTRIES);
  }

  const choices: KanjiQuizChoice[] = shuffleArray([target, ...distractors]).map(
    (entry) => ({
      id: entry.id,
      entry,
    })
  );

  return {
    kind: 'kanji',
    id: `${target.id}-${direction}-${seq}`,
    target,
    direction,
    choices,
  };
}

function buildTwinsQuestion(
  group: ConfusableTwinGroup,
  target: ConfusableTwinItem,
  seq: number
): TwinsQuestion {
  return {
    id: `${group.id}-${target.glyph}-${seq}`,
    system: group.system,
    group,
    target,
    choices: shuffleArray(group.items),
  };
}

function getHiraganaReadingPool(filter: KanaFilter): ReadingDrillItem[] {
  if (filter === 'all') return HIRAGANA_REAL_READINGS;
  return HIRAGANA_REAL_READINGS.filter(
    (item) => item.focusChar?.group === filter
  );
}

function getKatakanaReadingPool(categoryKey: string): ReadingDrillItem[] {
  if (categoryKey === 'all') return KATAKANA_REAL_READINGS;
  return KATAKANA_REAL_READINGS.filter(
    (item) => item.category.en === categoryKey
  );
}

function getKanjiReadingPool(
  scope: ReadingKanjiScope,
  currentChapter: ChapterId
): ReadingDrillItem[] {
  if (scope === 'all') return KANJI_REAL_READINGS;
  const filtered = KANJI_REAL_READINGS.filter(
    (item) => (item.chapter ?? 1) <= currentChapter
  );
  if (filtered.length >= 4) return filtered;
  return KANJI_REAL_READINGS.filter((item) => (item.chapter ?? 1) <= 5);
}

function buildReadingQuestion(
  target: ReadingDrillItem,
  pool: readonly ReadingDrillItem[],
  fallbackPool: readonly ReadingDrillItem[],
  direction: 'meaning' | 'reading',
  seq: number
): ReadingQuestion {
  const seenKana = new Set<string>([normalizeChoiceKey(target.jp.kana)]);
  const seenEn = new Set<string>([normalizeChoiceKey(target.meaning.en)]);
  const seenEs = new Set<string>([normalizeChoiceKey(target.meaning.es)]);
  const distractors: ReadingDrillItem[] = [];

  const tryPickFrom = (candidates: readonly ReadingDrillItem[]) => {
    for (const candidate of shuffleArray(candidates)) {
      if (distractors.length >= 3) break;
      if (candidate.id === target.id) continue;
      const kanaKey = normalizeChoiceKey(candidate.jp.kana);
      if (seenKana.has(kanaKey)) continue;
      if (direction === 'meaning') {
        const enKey = normalizeChoiceKey(candidate.meaning.en);
        const esKey = normalizeChoiceKey(candidate.meaning.es);
        if (seenEn.has(enKey) || seenEs.has(esKey)) continue;
        seenEn.add(enKey);
        seenEs.add(esKey);
      }
      seenKana.add(kanaKey);
      distractors.push(candidate);
    }
  };

  tryPickFrom(pool);
  if (distractors.length < 3) {
    tryPickFrom(fallbackPool);
  }

  return {
    id: `${target.id}-${direction}-${seq}`,
    system: target.system,
    direction,
    target,
    choices: shuffleArray([target, ...distractors]).map((item) => ({
      id: item.id,
      item,
    })),
  };
}

function getKanjiSpeechTarget(entry: KanjiEntry) {
  return entry.examples[0]?.jp ?? entry.primaryReading.split('/')[0].trim();
}

function renderSmoothStroke(
  ctx: CanvasRenderingContext2D,
  stroke: StrokePath,
  lineWidth: number
) {
  if (stroke.length === 0) return;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = '#27211c';
  ctx.fillStyle = '#27211c';
  ctx.lineWidth = lineWidth;

  if (stroke.length === 1) {
    ctx.beginPath();
    ctx.arc(stroke[0].x, stroke[0].y, lineWidth / 2, 0, Math.PI * 2);
    ctx.fill();
    return;
  }

  ctx.beginPath();
  ctx.moveTo(stroke[0].x, stroke[0].y);
  if (stroke.length === 2) {
    ctx.lineTo(stroke[1].x, stroke[1].y);
    ctx.stroke();
    return;
  }

  for (let i = 1; i < stroke.length - 1; i += 1) {
    const midX = (stroke[i].x + stroke[i + 1].x) / 2;
    const midY = (stroke[i].y + stroke[i + 1].y) / 2;
    ctx.quadraticCurveTo(stroke[i].x, stroke[i].y, midX, midY);
  }
  const last = stroke[stroke.length - 1];
  ctx.lineTo(last.x, last.y);
  ctx.stroke();
}

/* ============================================================================
   Interactive Canvas Drawing / Trace Pad (Pizarrón de trazos)
   ============================================================================ */
interface DrawingPadProps {
  glyph: string;
  lang: Lang;
  variant?: 'kana' | 'kanji';
}

const DrawingPad: React.FC<DrawingPadProps> = ({
  glyph,
  lang,
  variant = 'kana',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const activeStrokeRef = useRef<StrokePath | null>(null);
  const activePointerIdRef = useRef<number | null>(null);

  const [showGuide, setShowGuide] = useState(true);
  const [strokesState, setStrokesState] = useState<{
    glyph: string;
    strokes: StrokePath[];
  }>({ glyph, strokes: [] });

  const committedStrokes = useMemo(
    () => (strokesState.glyph === glyph ? strokesState.strokes : []),
    [strokesState, glyph]
  );

  const lineWidth = glyph.length > 1 ? 5.25 : variant === 'kanji' ? 6 : 6.75;

  const paintAllStrokes = useCallback(
    (strokes: readonly StrokePath[], activeStroke?: StrokePath | null) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const dpr =
        typeof window !== 'undefined'
          ? Math.min(window.devicePixelRatio || 1, 3)
          : 1;
      const pixelSize = Math.round(DRAW_PAD_SIZE * dpr);
      if (canvas.width !== pixelSize || canvas.height !== pixelSize) {
        canvas.width = pixelSize;
        canvas.height = pixelSize;
      }

      const scale = pixelSize / DRAW_PAD_SIZE;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      ctx.clearRect(0, 0, DRAW_PAD_SIZE, DRAW_PAD_SIZE);

      for (const stroke of strokes) {
        renderSmoothStroke(ctx, stroke, lineWidth);
      }
      if (activeStroke && activeStroke.length > 0) {
        renderSmoothStroke(ctx, activeStroke, lineWidth);
      }
    },
    [lineWidth]
  );

  // Sync canvas whenever glyph changes or strokes update (auto-clears on glyph change)
  useEffect(() => {
    activeStrokeRef.current = null;
    activePointerIdRef.current = null;
    paintAllStrokes(committedStrokes, null);
  }, [glyph, committedStrokes, paintAllStrokes]);

  const getLocalPoint = (
    event: React.PointerEvent<HTMLCanvasElement>
  ): StrokePoint => {
    const rect = event.currentTarget.getBoundingClientRect();
    const scaleX = rect.width > 0 ? DRAW_PAD_SIZE / rect.width : 1;
    const scaleY = rect.height > 0 ? DRAW_PAD_SIZE / rect.height : 1;
    return {
      x: (event.clientX - rect.left) * scaleX,
      y: (event.clientY - rect.top) * scaleY,
    };
  };

  const releaseCaptureSafely = (
    canvas: HTMLCanvasElement,
    pointerId: number
  ) => {
    if (canvas.hasPointerCapture?.(pointerId)) {
      try {
        canvas.releasePointerCapture(pointerId);
      } catch {
        // Ignore release errors
      }
    }
  };

  const finishStroke = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (
      activePointerIdRef.current !== event.pointerId ||
      !activeStrokeRef.current
    ) {
      return;
    }
    event.preventDefault();
    event.stopPropagation();

    const finished = activeStrokeRef.current;
    activeStrokeRef.current = null;
    activePointerIdRef.current = null;
    releaseCaptureSafely(event.currentTarget, event.pointerId);

    if (finished.length > 0) {
      setStrokesState((prev) => ({
        glyph,
        strokes:
          prev.glyph === glyph ? [...prev.strokes, finished] : [finished],
      }));
    }
  };

  const cancelStroke = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (
      activePointerIdRef.current !== event.pointerId ||
      !activeStrokeRef.current
    ) {
      return;
    }
    event.preventDefault();
    event.stopPropagation();

    activeStrokeRef.current = null;
    activePointerIdRef.current = null;
    releaseCaptureSafely(event.currentTarget, event.pointerId);
    paintAllStrokes(committedStrokes, null);
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return;
    event.preventDefault();
    event.stopPropagation();

    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Ignore pointer capture errors on synthetic events
    }

    const pt = getLocalPoint(event);
    activePointerIdRef.current = event.pointerId;
    activeStrokeRef.current = [pt];
    paintAllStrokes(committedStrokes, activeStrokeRef.current);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (
      activePointerIdRef.current !== event.pointerId ||
      !activeStrokeRef.current
    ) {
      return;
    }
    if (event.pointerType === 'mouse' && event.buttons === 0) {
      finishStroke(event);
      return;
    }
    event.preventDefault();
    event.stopPropagation();

    const pt = getLocalPoint(event);
    const stroke = activeStrokeRef.current;
    const prev = stroke[stroke.length - 1];
    if (prev && Math.hypot(pt.x - prev.x, pt.y - prev.y) < 1.2) {
      return;
    }
    stroke.push(pt);
    paintAllStrokes(committedStrokes, stroke);
  };

  const handleUndo = () => {
    activeStrokeRef.current = null;
    activePointerIdRef.current = null;
    if (committedStrokes.length === 0) return;
    setStrokesState({
      glyph,
      strokes: committedStrokes.slice(0, -1),
    });
  };

  const handleClear = () => {
    activeStrokeRef.current = null;
    activePointerIdRef.current = null;
    if (committedStrokes.length === 0) return;
    setStrokesState({ glyph, strokes: [] });
  };

  const canvasAriaLabel = t(STUDIO_COPY.ariaDrawCanvas, lang).replace(
    '{glyph}',
    glyph
  );

  return (
    <div className="sp-draw-pad" data-vaul-no-drag="">
      <div className="sp-draw-header">
        <div className="sp-section-eyebrow">
          <PenTool size={13} aria-hidden="true" />
          <span>{t(STUDIO_COPY.drawTitle, lang)}</span>
        </div>
        <span className="sp-draw-status">
          {committedStrokes.length > 0
            ? formatStrokeCount(committedStrokes.length, lang)
            : t(STUDIO_COPY.drawHint, lang)}
        </span>
      </div>

      <div className="sp-draw-body" data-vaul-no-drag="">
        <div className="sp-draw-stage" data-vaul-no-drag="">
          {showGuide && (
            <span
              className={`sp-draw-guide ${
                variant === 'kanji' ? 'is-kanji' : ''
              } ${glyph.length > 1 ? 'is-combo' : ''}`}
              aria-hidden="true"
            >
              {glyph}
            </span>
          )}
          <canvas
            ref={canvasRef}
            width={DRAW_PAD_SIZE}
            height={DRAW_PAD_SIZE}
            className="sp-draw-canvas"
            data-vaul-no-drag=""
            role="img"
            aria-label={canvasAriaLabel}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishStroke}
            onPointerCancel={cancelStroke}
            onLostPointerCapture={finishStroke}
          />
        </div>

        <div className="sp-draw-controls">
          <button
            type="button"
            className={`sp-draw-btn ${showGuide ? 'is-active' : ''}`}
            aria-pressed={showGuide}
            onClick={() => setShowGuide((prev) => !prev)}
          >
            {showGuide ? (
              <Eye size={13} aria-hidden="true" />
            ) : (
              <EyeOff size={13} aria-hidden="true" />
            )}
            <span>
              {showGuide
                ? t(STUDIO_COPY.drawGuideOn, lang)
                : t(STUDIO_COPY.drawGuideOff, lang)}
            </span>
          </button>

          <button
            type="button"
            className="sp-draw-btn"
            disabled={committedStrokes.length === 0}
            onClick={handleUndo}
          >
            <Undo2 size={13} aria-hidden="true" />
            <span>{t(STUDIO_COPY.drawUndo, lang)}</span>
          </button>

          <button
            type="button"
            className="sp-draw-btn"
            disabled={committedStrokes.length === 0}
            onClick={handleClear}
          >
            <Trash2 size={13} aria-hidden="true" />
            <span>{t(STUDIO_COPY.drawClear, lang)}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   Main Script Practice Studio Component
   ============================================================================ */
export const ScriptPracticeView: React.FC<ScriptPracticeViewProps> = ({
  lang,
  scriptLevel,
  currentChapter,
  audioEnabled,
  slowAudio,
  onAwardXp,
  masteredScriptIds,
  onToggleMasteredScript,
}) => {
  const [system, setSystem] = useState<ScriptSystem>('hiragana');
  const [viewMode, setViewMode] = useState<ScriptViewMode>('chart');
  const [kanaFilter, setKanaFilter] = useState<KanaFilter>('basic');
  const [kanjiFilter, setKanjiFilter] = useState<KanjiFilter>('tailored');
  const [kanaQuizDir, setKanaQuizDir] =
    useState<KanaQuizDirection>('kana-to-romaji');
  const [kanjiQuizDir, setKanjiQuizDir] =
    useState<KanjiQuizDirection>('kanji-to-meaning');

  // Mastery tracking (controlled when parent provides props; local fallback otherwise)
  const [localMasteredIds, setLocalMasteredIds] = useState<string[]>([]);
  const effectiveMasteredIds = masteredScriptIds ?? localMasteredIds;
  const masteredSet = useMemo(
    () => new Set(effectiveMasteredIds),
    [effectiveMasteredIds]
  );

  const handleToggleMastered = useCallback(
    (id: string) => {
      if (onToggleMasteredScript) {
        onToggleMasteredScript(id);
      } else {
        setLocalMasteredIds((prev) =>
          prev.includes(id)
            ? prev.filter((item) => item !== id)
            : [...prev, id]
        );
      }
    },
    [onToggleMasteredScript]
  );

  // Chart selection state
  const [selectedKanaId, setSelectedKanaId] = useState<string>(
    HIRAGANA_CHARS[0].id
  );
  const [inspectedKanjiId, setInspectedKanjiId] = useState<string | null>(null);

  // Shared sequence counter & score pills across practice modes
  const questionSeqRef = useRef(1);
  const [quizStreak, setQuizStreak] = useState(0);
  const [quizCorrectCount, setQuizCorrectCount] = useState(0);

  // Quiz mode state
  const [quizSession, setQuizSession] = useState<{
    scopeKey: string;
    queue: string[];
    cursor: number;
    question: ScriptQuizQuestion;
    selectedChoiceId: string | null;
    isCorrect: boolean | null;
  } | null>(null);

  // Confusable Twins Duel state
  const [twinsGroupId, setTwinsGroupId] = useState<string>('all');
  const [twinsSession, setTwinsSession] = useState<{
    scopeKey: string;
    queue: TwinsQueueEntry[];
    cursor: number;
    question: TwinsQuestion;
    selectedGlyph: string | null;
    isCorrect: boolean | null;
  } | null>(null);

  // Real-World Reading mode state
  const [readingKatakanaCat, setReadingKatakanaCat] = useState<string>('all');
  const [readingKanjiScope, setReadingKanjiScope] =
    useState<ReadingKanjiScope>('tailored');
  const [readingKanjiDir, setReadingKanjiDir] =
    useState<ReadingKanjiDirection>('meaning');
  const [readingSession, setReadingSession] = useState<{
    scopeKey: string;
    queue: string[];
    cursor: number;
    question: ReadingQuestion;
    selectedChoiceId: string | null;
    isCorrect: boolean | null;
  } | null>(null);

  const lastAutoSpokenRef = useRef<string | null>(null);

  const chPrefix = lang === 'es' ? 'Cap.' : 'Ch.';
  const isKanaSystem = system === 'hiragana' || system === 'katakana';

  // Per-system mastery totals
  const activeSystemMastery = useMemo(() => {
    const poolIds =
      system === 'hiragana'
        ? HIRAGANA_POOL_IDS
        : system === 'katakana'
          ? KATAKANA_POOL_IDS
          : KANJI_POOL_IDS;
    let count = 0;
    for (const id of poolIds) {
      if (masteredSet.has(id)) count += 1;
    }
    return { mastered: count, total: poolIds.length };
  }, [system, masteredSet]);

  const effectiveChartKanaGroup: KanaRowGroup =
    kanaFilter === 'all' ? 'basic' : kanaFilter;

  const activeSystemKanaChars = useMemo(
    () => (system === 'katakana' ? KATAKANA_CHARS : HIRAGANA_CHARS),
    [system]
  );

  const chartKanaChars = useMemo(
    () =>
      activeSystemKanaChars.filter(
        (item) => item.group === effectiveChartKanaGroup
      ),
    [activeSystemKanaChars, effectiveChartKanaGroup]
  );

  const chartKanaRows = useMemo(
    () => buildKanaGridRows(activeSystemKanaChars, effectiveChartKanaGroup),
    [activeSystemKanaChars, effectiveChartKanaGroup]
  );

  const selectedKana: KanaChar = useMemo(() => {
    const match = chartKanaChars.find((item) => item.id === selectedKanaId);
    return match ?? chartKanaChars[0] ?? HIRAGANA_CHARS[0];
  }, [chartKanaChars, selectedKanaId]);

  const visibleKanji = useMemo(
    () => getKanjiPool(kanjiFilter, currentChapter),
    [kanjiFilter, currentChapter]
  );

  const inspectedKanjiIndex = useMemo(() => {
    if (!inspectedKanjiId) return -1;
    return visibleKanji.findIndex((entry) => entry.id === inspectedKanjiId);
  }, [visibleKanji, inspectedKanjiId]);

  const inspectedKanji: KanjiEntry | null =
    inspectedKanjiIndex >= 0 ? visibleKanji[inspectedKanjiIndex] : null;

  /* ---------- Quiz Session Factory ---------- */
  const activeQuizScopeKey = useMemo(() => {
    if (system === 'kanji') {
      return `kanji:${kanjiFilter}:${currentChapter}:${kanjiQuizDir}`;
    }
    return `${system}:${kanaFilter}:${kanaQuizDir}`;
  }, [system, kanaFilter, kanjiFilter, currentChapter, kanaQuizDir, kanjiQuizDir]);

  const createQuizSessionForScope = useCallback(
    (
      nextSystem: ScriptSystem,
      nextKanaFilter: KanaFilter,
      nextKanjiFilter: KanjiFilter,
      nextKanaDir: KanaQuizDirection,
      nextKanjiDir: KanjiQuizDirection,
      seq: number,
      prevTargetId?: string
    ) => {
      if (nextSystem === 'kanji') {
        const pool = getKanjiPool(nextKanjiFilter, currentChapter);
        let shuffled = shuffleArray(pool);
        if (
          prevTargetId &&
          shuffled.length > 1 &&
          shuffled[0].id === prevTargetId
        ) {
          shuffled = [...shuffled.slice(1), shuffled[0]];
        }
        const target = shuffled[0];
        const scopeKey = `kanji:${nextKanjiFilter}:${currentChapter}:${nextKanjiDir}`;
        return {
          scopeKey,
          queue: shuffled.map((e) => e.id),
          cursor: 0,
          question: buildKanjiQuizQuestion(target, pool, nextKanjiDir, seq),
          selectedChoiceId: null,
          isCorrect: null,
        };
      }

      const allChars =
        nextSystem === 'katakana' ? KATAKANA_CHARS : HIRAGANA_CHARS;
      const pool = getKanaPool(nextSystem, nextKanaFilter);
      let shuffled = shuffleArray(pool);
      if (
        prevTargetId &&
        shuffled.length > 1 &&
        shuffled[0].id === prevTargetId
      ) {
        shuffled = [...shuffled.slice(1), shuffled[0]];
      }
      const target = shuffled[0];
      const scopeKey = `${nextSystem}:${nextKanaFilter}:${nextKanaDir}`;
      return {
        scopeKey,
        queue: shuffled.map((c) => c.id),
        cursor: 0,
        question: buildKanaQuizQuestion(
          target,
          pool,
          allChars,
          nextKanaDir,
          seq
        ),
        selectedChoiceId: null,
        isCorrect: null,
      };
    },
    [currentChapter]
  );

  const currentQuizSession = useMemo(() => {
    if (viewMode !== 'quiz') return null;
    if (quizSession && quizSession.scopeKey === activeQuizScopeKey) {
      return quizSession;
    }
    return createQuizSessionForScope(
      system,
      kanaFilter,
      kanjiFilter,
      kanaQuizDir,
      kanjiQuizDir,
      0
    );
  }, [
    viewMode,
    quizSession,
    activeQuizScopeKey,
    createQuizSessionForScope,
    system,
    kanaFilter,
    kanjiFilter,
    kanaQuizDir,
    kanjiQuizDir,
  ]);

  const currentQuestion = currentQuizSession?.question ?? null;
  const quizAnswered = currentQuizSession?.selectedChoiceId !== null;

  /* ---------- Confusable Twins Session Factory ---------- */
  const systemTwinGroups = useMemo(() => TWINS_BY_SYSTEM[system], [system]);

  const effectiveTwinsGroupId = useMemo(() => {
    if (twinsGroupId === 'all') return 'all';
    return systemTwinGroups.some((g) => g.id === twinsGroupId)
      ? twinsGroupId
      : 'all';
  }, [twinsGroupId, systemTwinGroups]);

  const activeTwinsScopeKey = `twins:${system}:${effectiveTwinsGroupId}`;

  const createTwinsSessionForScope = useCallback(
    (
      nextSystem: ScriptSystem,
      nextGroupId: string,
      seq: number,
      prevKey?: string
    ) => {
      const groups = TWINS_BY_SYSTEM[nextSystem];
      const focusedGroup =
        nextGroupId === 'all'
          ? null
          : groups.find((g) => g.id === nextGroupId) ?? null;

      let entries: TwinsQueueEntry[];
      if (focusedGroup) {
        const doubled = [...focusedGroup.items, ...focusedGroup.items].map(
          (item) => ({
            groupId: focusedGroup.id,
            glyph: item.glyph,
          })
        );
        entries = shuffleArray(doubled);
      } else {
        const allPairs: TwinsQueueEntry[] = [];
        for (const grp of groups) {
          for (const item of grp.items) {
            allPairs.push({ groupId: grp.id, glyph: item.glyph });
          }
        }
        entries = shuffleArray(allPairs);
      }

      if (
        prevKey &&
        entries.length > 1 &&
        `${entries[0].groupId}:${entries[0].glyph}` === prevKey
      ) {
        const swapIdx = entries.findIndex(
          (e) => `${e.groupId}:${e.glyph}` !== prevKey
        );
        if (swapIdx > 0) {
          [entries[0], entries[swapIdx]] = [entries[swapIdx], entries[0]];
        }
      }

      const first = entries[0];
      const firstGroup =
        groups.find((g) => g.id === first.groupId) ?? groups[0];
      const firstTarget =
        firstGroup.items.find((i) => i.glyph === first.glyph) ??
        firstGroup.items[0];

      return {
        scopeKey: `twins:${nextSystem}:${focusedGroup ? focusedGroup.id : 'all'}`,
        queue: entries,
        cursor: 0,
        question: buildTwinsQuestion(firstGroup, firstTarget, seq),
        selectedGlyph: null,
        isCorrect: null,
      };
    },
    []
  );

  const currentTwinsSession = useMemo(() => {
    if (viewMode !== 'twins') return null;
    if (twinsSession && twinsSession.scopeKey === activeTwinsScopeKey) {
      return twinsSession;
    }
    return createTwinsSessionForScope(system, effectiveTwinsGroupId, 0);
  }, [
    viewMode,
    twinsSession,
    activeTwinsScopeKey,
    createTwinsSessionForScope,
    system,
    effectiveTwinsGroupId,
  ]);

  const currentTwinsQuestion = currentTwinsSession?.question ?? null;
  const twinsAnswered = currentTwinsSession?.selectedGlyph !== null;

  /* ---------- Real-World Reading Session Factory ---------- */
  const activeReadingScopeKey = useMemo(() => {
    if (system === 'hiragana') {
      return `reading:hiragana:${kanaFilter}`;
    }
    if (system === 'katakana') {
      return `reading:katakana:${readingKatakanaCat}`;
    }
    return `reading:kanji:${readingKanjiScope}:${currentChapter}:${readingKanjiDir}`;
  }, [
    system,
    kanaFilter,
    readingKatakanaCat,
    readingKanjiScope,
    currentChapter,
    readingKanjiDir,
  ]);

  const createReadingSessionForScope = useCallback(
    (
      nextSystem: ScriptSystem,
      nextKanaFilter: KanaFilter,
      nextKatakanaCat: string,
      nextKanjiScope: ReadingKanjiScope,
      nextKanjiDir: ReadingKanjiDirection,
      seq: number,
      prevTargetId?: string
    ) => {
      const pool =
        nextSystem === 'hiragana'
          ? getHiraganaReadingPool(nextKanaFilter)
          : nextSystem === 'katakana'
            ? getKatakanaReadingPool(nextKatakanaCat)
            : getKanjiReadingPool(nextKanjiScope, currentChapter);

      const fallbackPool =
        nextSystem === 'hiragana'
          ? HIRAGANA_REAL_READINGS
          : nextSystem === 'katakana'
            ? KATAKANA_REAL_READINGS
            : KANJI_REAL_READINGS;

      const direction: 'meaning' | 'reading' =
        nextSystem === 'kanji' ? nextKanjiDir : 'meaning';

      let shuffled = shuffleArray(pool.length > 0 ? pool : fallbackPool);
      if (
        prevTargetId &&
        shuffled.length > 1 &&
        shuffled[0].id === prevTargetId
      ) {
        shuffled = [...shuffled.slice(1), shuffled[0]];
      }

      const target = shuffled[0];
      const scopeKey =
        nextSystem === 'hiragana'
          ? `reading:hiragana:${nextKanaFilter}`
          : nextSystem === 'katakana'
            ? `reading:katakana:${nextKatakanaCat}`
            : `reading:kanji:${nextKanjiScope}:${currentChapter}:${nextKanjiDir}`;

      return {
        scopeKey,
        queue: shuffled.map((item) => item.id),
        cursor: 0,
        question: buildReadingQuestion(
          target,
          pool,
          fallbackPool,
          direction,
          seq
        ),
        selectedChoiceId: null,
        isCorrect: null,
      };
    },
    [currentChapter]
  );

  const currentReadingSession = useMemo(() => {
    if (viewMode !== 'reading') return null;
    if (readingSession && readingSession.scopeKey === activeReadingScopeKey) {
      return readingSession;
    }
    return createReadingSessionForScope(
      system,
      kanaFilter,
      readingKatakanaCat,
      readingKanjiScope,
      readingKanjiDir,
      0
    );
  }, [
    viewMode,
    readingSession,
    activeReadingScopeKey,
    createReadingSessionForScope,
    system,
    kanaFilter,
    readingKatakanaCat,
    readingKanjiScope,
    readingKanjiDir,
  ]);

  const currentReadingQuestion = currentReadingSession?.question ?? null;
  const readingAnswered = currentReadingSession?.selectedChoiceId !== null;

  /* ---------- Auto-play audio for Audio/Romaji → Kana & Kana Twins ---------- */
  useEffect(() => {
    if (!audioEnabled) return;

    if (
      viewMode === 'quiz' &&
      currentQuestion &&
      currentQuestion.kind === 'kana' &&
      currentQuestion.direction === 'romaji-to-kana' &&
      !quizAnswered
    ) {
      const autoKey = `quiz:${activeQuizScopeKey}:${currentQuestion.id}`;
      if (lastAutoSpokenRef.current === autoKey) return;
      lastAutoSpokenRef.current = autoKey;
      speakJapanese(currentQuestion.target.char, {
        slow: slowAudio,
        enabled: true,
        delayMs: 320,
        literalKana: true,
      });
      return;
    }

    if (
      viewMode === 'twins' &&
      currentTwinsQuestion &&
      currentTwinsQuestion.system !== 'kanji' &&
      !twinsAnswered
    ) {
      const autoKey = `twins:${activeTwinsScopeKey}:${currentTwinsQuestion.id}`;
      if (lastAutoSpokenRef.current === autoKey) return;
      lastAutoSpokenRef.current = autoKey;
      speakJapanese(currentTwinsQuestion.target.glyph, {
        slow: slowAudio,
        enabled: true,
        delayMs: 320,
        literalKana: true,
      });
    }
  }, [
    viewMode,
    audioEnabled,
    activeQuizScopeKey,
    currentQuestion,
    quizAnswered,
    activeTwinsScopeKey,
    currentTwinsQuestion,
    twinsAnswered,
    slowAudio,
  ]);

  // Stop speech cleanly on unmount
  useEffect(() => {
    return () => {
      stopJapaneseSpeech();
    };
  }, []);

  /* ---------- Mode & Filter Handlers ---------- */
  const handleSelectSystem = (nextSystem: ScriptSystem) => {
    if (nextSystem === system) return;
    stopJapaneseSpeech();
    setSystem(nextSystem);
    setInspectedKanjiId(null);
    setTwinsGroupId('all');

    if (nextSystem === 'hiragana' || nextSystem === 'katakana') {
      const nextGroup: KanaRowGroup =
        kanaFilter === 'all' ? 'basic' : kanaFilter;
      const chars = nextSystem === 'katakana' ? KATAKANA_CHARS : HIRAGANA_CHARS;
      const first = chars.find((c) => c.group === nextGroup) ?? chars[0];
      setSelectedKanaId(first.id);
    }

    if (viewMode === 'quiz') {
      setQuizSession(
        createQuizSessionForScope(
          nextSystem,
          kanaFilter,
          kanjiFilter,
          kanaQuizDir,
          kanjiQuizDir,
          (questionSeqRef.current += 1)
        )
      );
    } else if (viewMode === 'twins') {
      setTwinsSession(
        createTwinsSessionForScope(
          nextSystem,
          'all',
          (questionSeqRef.current += 1)
        )
      );
    } else if (viewMode === 'reading') {
      setReadingSession(
        createReadingSessionForScope(
          nextSystem,
          kanaFilter,
          readingKatakanaCat,
          readingKanjiScope,
          readingKanjiDir,
          (questionSeqRef.current += 1)
        )
      );
    }
  };

  const handleSelectViewMode = (nextMode: ScriptViewMode) => {
    if (nextMode === viewMode) return;
    stopJapaneseSpeech();
    setViewMode(nextMode);
    if (nextMode !== 'chart') {
      setInspectedKanjiId(null);
    }
    if (nextMode === 'quiz') {
      setQuizSession(
        createQuizSessionForScope(
          system,
          kanaFilter,
          kanjiFilter,
          kanaQuizDir,
          kanjiQuizDir,
          (questionSeqRef.current += 1)
        )
      );
    } else if (nextMode === 'twins') {
      setTwinsSession(
        createTwinsSessionForScope(
          system,
          effectiveTwinsGroupId,
          (questionSeqRef.current += 1)
        )
      );
    } else if (nextMode === 'reading') {
      setReadingSession(
        createReadingSessionForScope(
          system,
          kanaFilter,
          readingKatakanaCat,
          readingKanjiScope,
          readingKanjiDir,
          (questionSeqRef.current += 1)
        )
      );
    }
  };

  const handleSelectKanaFilter = (nextFilter: KanaFilter) => {
    stopJapaneseSpeech();
    setKanaFilter(nextFilter);
    if (system === 'hiragana' || system === 'katakana') {
      const chars = system === 'katakana' ? KATAKANA_CHARS : HIRAGANA_CHARS;
      if (nextFilter !== 'all') {
        const first = chars.find((c) => c.group === nextFilter);
        if (first) setSelectedKanaId(first.id);
      }
    }
    if (viewMode === 'quiz') {
      setQuizSession(
        createQuizSessionForScope(
          system,
          nextFilter,
          kanjiFilter,
          kanaQuizDir,
          kanjiQuizDir,
          (questionSeqRef.current += 1)
        )
      );
    } else if (viewMode === 'reading' && system === 'hiragana') {
      setReadingSession(
        createReadingSessionForScope(
          'hiragana',
          nextFilter,
          readingKatakanaCat,
          readingKanjiScope,
          readingKanjiDir,
          (questionSeqRef.current += 1)
        )
      );
    }
  };

  const handleSelectKanjiFilter = (nextFilter: KanjiFilter) => {
    stopJapaneseSpeech();
    setKanjiFilter(nextFilter);
    setInspectedKanjiId(null);
    if (viewMode === 'quiz') {
      setQuizSession(
        createQuizSessionForScope(
          system,
          kanaFilter,
          nextFilter,
          kanaQuizDir,
          kanjiQuizDir,
          (questionSeqRef.current += 1)
        )
      );
    }
  };

  const handleSelectKanaQuizDir = (nextDir: KanaQuizDirection) => {
    if (nextDir === kanaQuizDir) return;
    stopJapaneseSpeech();
    setKanaQuizDir(nextDir);
    setQuizSession(
      createQuizSessionForScope(
        system,
        kanaFilter,
        kanjiFilter,
        nextDir,
        kanjiQuizDir,
        (questionSeqRef.current += 1)
      )
    );
  };

  const handleSelectKanjiQuizDir = (nextDir: KanjiQuizDirection) => {
    if (nextDir === kanjiQuizDir) return;
    stopJapaneseSpeech();
    setKanjiQuizDir(nextDir);
    setQuizSession(
      createQuizSessionForScope(
        system,
        kanaFilter,
        kanjiFilter,
        kanaQuizDir,
        nextDir,
        (questionSeqRef.current += 1)
      )
    );
  };

  const handleSelectTwinsGroup = (nextGroupId: string) => {
    stopJapaneseSpeech();
    setTwinsGroupId(nextGroupId);
    setTwinsSession(
      createTwinsSessionForScope(
        system,
        nextGroupId,
        (questionSeqRef.current += 1)
      )
    );
  };

  const handleSelectKatakanaCategory = (nextCat: string) => {
    stopJapaneseSpeech();
    setReadingKatakanaCat(nextCat);
    setReadingSession(
      createReadingSessionForScope(
        'katakana',
        kanaFilter,
        nextCat,
        readingKanjiScope,
        readingKanjiDir,
        (questionSeqRef.current += 1)
      )
    );
  };

  const handleSelectReadingKanjiScope = (nextScope: ReadingKanjiScope) => {
    stopJapaneseSpeech();
    setReadingKanjiScope(nextScope);
    setReadingSession(
      createReadingSessionForScope(
        'kanji',
        kanaFilter,
        readingKatakanaCat,
        nextScope,
        readingKanjiDir,
        (questionSeqRef.current += 1)
      )
    );
  };

  const handleSelectReadingKanjiDir = (nextDir: ReadingKanjiDirection) => {
    if (nextDir === readingKanjiDir) return;
    stopJapaneseSpeech();
    setReadingKanjiDir(nextDir);
    setReadingSession(
      createReadingSessionForScope(
        'kanji',
        kanaFilter,
        readingKatakanaCat,
        readingKanjiScope,
        nextDir,
        (questionSeqRef.current += 1)
      )
    );
  };

  const handleTapKanaCell = (item: KanaChar) => {
    setSelectedKanaId(item.id);
    speakJapanese(item.char, {
      slow: slowAudio,
      enabled: audioEnabled,
      literalKana: true,
    });
  };

  /* ---------- Quiz Handlers ---------- */
  const handlePickQuizChoice = useCallback(
    (choiceId: string) => {
      if (!currentQuizSession || currentQuizSession.selectedChoiceId !== null) {
        return;
      }
      const { question } = currentQuizSession;
      const isRight = choiceId === question.target.id;

      setQuizSession({
        ...currentQuizSession,
        selectedChoiceId: choiceId,
        isCorrect: isRight,
      });

      if (isRight) {
        setQuizStreak((prev) => prev + 1);
        setQuizCorrectCount((prev) => prev + 1);
        onAwardXp(question.kind === 'kanji' ? 15 : 10);
      } else {
        setQuizStreak(0);
      }

      if (audioEnabled) {
        if (question.kind === 'kana') {
          speakJapanese(question.target.char, {
            slow: slowAudio,
            enabled: true,
            literalKana: true,
          });
        } else {
          speakJapanese(getKanjiSpeechTarget(question.target), {
            slow: slowAudio,
            enabled: true,
          });
        }
      }
    },
    [currentQuizSession, onAwardXp, audioEnabled, slowAudio]
  );

  const handleNextQuizQuestion = useCallback(() => {
    if (!currentQuizSession) return;
    stopJapaneseSpeech();
    const { queue, cursor, question } = currentQuizSession;
    const nextCursor = cursor + 1;
    const seq = (questionSeqRef.current += 1);

    if (nextCursor < queue.length) {
      const nextTargetId = queue[nextCursor];
      if (system === 'kanji') {
        const pool = getKanjiPool(kanjiFilter, currentChapter);
        const target = pool.find((e) => e.id === nextTargetId) ?? pool[0];
        if (target) {
          setQuizSession({
            ...currentQuizSession,
            cursor: nextCursor,
            question: buildKanjiQuizQuestion(target, pool, kanjiQuizDir, seq),
            selectedChoiceId: null,
            isCorrect: null,
          });
          return;
        }
      } else {
        const allChars =
          system === 'katakana' ? KATAKANA_CHARS : HIRAGANA_CHARS;
        const pool = getKanaPool(system, kanaFilter);
        const target = pool.find((c) => c.id === nextTargetId) ?? pool[0];
        if (target) {
          setQuizSession({
            ...currentQuizSession,
            cursor: nextCursor,
            question: buildKanaQuizQuestion(
              target,
              pool,
              allChars,
              kanaQuizDir,
              seq
            ),
            selectedChoiceId: null,
            isCorrect: null,
          });
          return;
        }
      }
    }

    setQuizSession(
      createQuizSessionForScope(
        system,
        kanaFilter,
        kanjiFilter,
        kanaQuizDir,
        kanjiQuizDir,
        seq,
        question.target.id
      )
    );
  }, [
    currentQuizSession,
    system,
    kanjiFilter,
    currentChapter,
    kanjiQuizDir,
    kanaFilter,
    kanaQuizDir,
    createQuizSessionForScope,
  ]);

  const handleReplayQuizAudio = useCallback(() => {
    if (!currentQuestion) return;
    if (currentQuestion.kind === 'kana') {
      speakJapanese(currentQuestion.target.char, {
        slow: slowAudio,
        enabled: true,
        literalKana: true,
      });
    } else {
      speakJapanese(getKanjiSpeechTarget(currentQuestion.target), {
        slow: slowAudio,
        enabled: true,
      });
    }
  }, [currentQuestion, slowAudio]);

  /* ---------- Twins Duel Handlers ---------- */
  const handlePickTwinsChoice = useCallback(
    (glyph: string) => {
      if (!currentTwinsSession || currentTwinsSession.selectedGlyph !== null) {
        return;
      }
      const { question } = currentTwinsSession;
      const isRight = glyph === question.target.glyph;

      setTwinsSession({
        ...currentTwinsSession,
        selectedGlyph: glyph,
        isCorrect: isRight,
      });

      if (isRight) {
        setQuizStreak((prev) => prev + 1);
        setQuizCorrectCount((prev) => prev + 1);
        onAwardXp(question.system === 'kanji' ? 15 : 10);
      } else {
        setQuizStreak(0);
      }

      if (audioEnabled) {
        speakJapanese(getTwinSpeechTarget(question.system, question.target), {
          slow: slowAudio,
          enabled: true,
          literalKana:
            question.system === 'hiragana' || question.system === 'katakana',
        });
      }
    },
    [currentTwinsSession, onAwardXp, audioEnabled, slowAudio]
  );

  const handleNextTwinsQuestion = useCallback(() => {
    if (!currentTwinsSession) return;
    stopJapaneseSpeech();
    const { queue, cursor, question } = currentTwinsSession;
    const nextCursor = cursor + 1;
    const seq = (questionSeqRef.current += 1);
    const groups = TWINS_BY_SYSTEM[system];

    if (nextCursor < queue.length) {
      const nextEntry = queue[nextCursor];
      const nextGroup = groups.find((g) => g.id === nextEntry.groupId);
      const nextTarget = nextGroup?.items.find(
        (i) => i.glyph === nextEntry.glyph
      );
      if (nextGroup && nextTarget) {
        setTwinsSession({
          ...currentTwinsSession,
          cursor: nextCursor,
          question: buildTwinsQuestion(nextGroup, nextTarget, seq),
          selectedGlyph: null,
          isCorrect: null,
        });
        return;
      }
    }

    setTwinsSession(
      createTwinsSessionForScope(
        system,
        effectiveTwinsGroupId,
        seq,
        `${question.group.id}:${question.target.glyph}`
      )
    );
  }, [
    currentTwinsSession,
    system,
    effectiveTwinsGroupId,
    createTwinsSessionForScope,
  ]);

  const handleReplayTwinsAudio = useCallback(() => {
    if (!currentTwinsQuestion) return;
    speakJapanese(
      getTwinSpeechTarget(
        currentTwinsQuestion.system,
        currentTwinsQuestion.target
      ),
      {
        slow: slowAudio,
        enabled: true,
        literalKana:
          currentTwinsQuestion.system === 'hiragana' ||
          currentTwinsQuestion.system === 'katakana',
      }
    );
  }, [currentTwinsQuestion, slowAudio]);

  /* ---------- Real-World Reading Handlers ---------- */
  const handlePickReadingChoice = useCallback(
    (choiceId: string) => {
      if (
        !currentReadingSession ||
        currentReadingSession.selectedChoiceId !== null
      ) {
        return;
      }
      const { question } = currentReadingSession;
      const isRight = choiceId === question.target.id;

      setReadingSession({
        ...currentReadingSession,
        selectedChoiceId: choiceId,
        isCorrect: isRight,
      });

      if (isRight) {
        setQuizStreak((prev) => prev + 1);
        setQuizCorrectCount((prev) => prev + 1);
        onAwardXp(question.system === 'kanji' ? 15 : 10);
      } else {
        setQuizStreak(0);
      }

      if (audioEnabled) {
        speakJapanese(question.target.jp, {
          slow: slowAudio,
          enabled: true,
        });
      }
    },
    [currentReadingSession, onAwardXp, audioEnabled, slowAudio]
  );

  const handleNextReadingQuestion = useCallback(() => {
    if (!currentReadingSession) return;
    stopJapaneseSpeech();
    const { queue, cursor, question } = currentReadingSession;
    const nextCursor = cursor + 1;
    const seq = (questionSeqRef.current += 1);

    const pool =
      system === 'hiragana'
        ? getHiraganaReadingPool(kanaFilter)
        : system === 'katakana'
          ? getKatakanaReadingPool(readingKatakanaCat)
          : getKanjiReadingPool(readingKanjiScope, currentChapter);

    const fallbackPool =
      system === 'hiragana'
        ? HIRAGANA_REAL_READINGS
        : system === 'katakana'
          ? KATAKANA_REAL_READINGS
          : KANJI_REAL_READINGS;

    const direction: 'meaning' | 'reading' =
      system === 'kanji' ? readingKanjiDir : 'meaning';

    if (nextCursor < queue.length) {
      const nextTargetId = queue[nextCursor];
      const target =
        pool.find((item) => item.id === nextTargetId) ??
        fallbackPool.find((item) => item.id === nextTargetId);
      if (target) {
        setReadingSession({
          ...currentReadingSession,
          cursor: nextCursor,
          question: buildReadingQuestion(
            target,
            pool,
            fallbackPool,
            direction,
            seq
          ),
          selectedChoiceId: null,
          isCorrect: null,
        });
        return;
      }
    }

    setReadingSession(
      createReadingSessionForScope(
        system,
        kanaFilter,
        readingKatakanaCat,
        readingKanjiScope,
        readingKanjiDir,
        seq,
        question.target.id
      )
    );
  }, [
    currentReadingSession,
    system,
    kanaFilter,
    readingKatakanaCat,
    readingKanjiScope,
    currentChapter,
    readingKanjiDir,
    createReadingSessionForScope,
  ]);

  const handleReplayReadingAudio = useCallback(() => {
    if (!currentReadingQuestion) return;
    speakJapanese(currentReadingQuestion.target.jp, {
      slow: slowAudio,
      enabled: true,
    });
  }, [currentReadingQuestion, slowAudio]);

  /* ---------- Unified Keyboard Shortcuts (Quiz, Twins, Reading) ---------- */
  useEffect(() => {
    if (viewMode === 'chart') return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.defaultPrevented ||
        event.isComposing ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey
      ) {
        return;
      }
      const targetEl = event.target as HTMLElement | null;
      if (
        targetEl &&
        (targetEl.tagName === 'INPUT' ||
          targetEl.tagName === 'TEXTAREA' ||
          targetEl.tagName === 'SELECT' ||
          targetEl.isContentEditable)
      ) {
        return;
      }
      if (document.querySelector('[role="dialog"], [role="alertdialog"]')) {
        return;
      }

      const isInteractiveFocus = Boolean(
        targetEl?.closest('button, a, [role="button"], [role="tab"]')
      );

      if (viewMode === 'quiz' && currentQuestion) {
        if (event.key === 'r' || event.key === 'R') {
          event.preventDefault();
          handleReplayQuizAudio();
          return;
        }
        if (!quizAnswered && ['1', '2', '3', '4'].includes(event.key)) {
          const choice = currentQuestion.choices[Number(event.key) - 1];
          if (choice) {
            event.preventDefault();
            handlePickQuizChoice(choice.id);
          }
          return;
        }
        if (quizAnswered && event.key === 'Enter' && !isInteractiveFocus) {
          event.preventDefault();
          handleNextQuizQuestion();
        }
        return;
      }

      if (viewMode === 'twins' && currentTwinsQuestion) {
        if (event.key === 'r' || event.key === 'R') {
          event.preventDefault();
          handleReplayTwinsAudio();
          return;
        }
        if (!twinsAnswered && ['1', '2', '3'].includes(event.key)) {
          const choice = currentTwinsQuestion.choices[Number(event.key) - 1];
          if (choice) {
            event.preventDefault();
            handlePickTwinsChoice(choice.glyph);
          }
          return;
        }
        if (twinsAnswered && event.key === 'Enter' && !isInteractiveFocus) {
          event.preventDefault();
          handleNextTwinsQuestion();
        }
        return;
      }

      if (viewMode === 'reading' && currentReadingQuestion) {
        if (event.key === 'r' || event.key === 'R') {
          event.preventDefault();
          handleReplayReadingAudio();
          return;
        }
        if (!readingAnswered && ['1', '2', '3', '4'].includes(event.key)) {
          const choice = currentReadingQuestion.choices[Number(event.key) - 1];
          if (choice) {
            event.preventDefault();
            handlePickReadingChoice(choice.id);
          }
          return;
        }
        if (readingAnswered && event.key === 'Enter' && !isInteractiveFocus) {
          event.preventDefault();
          handleNextReadingQuestion();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [
    viewMode,
    currentQuestion,
    quizAnswered,
    handlePickQuizChoice,
    handleNextQuizQuestion,
    handleReplayQuizAudio,
    currentTwinsQuestion,
    twinsAnswered,
    handlePickTwinsChoice,
    handleNextTwinsQuestion,
    handleReplayTwinsAudio,
    currentReadingQuestion,
    readingAnswered,
    handlePickReadingChoice,
    handleNextReadingQuestion,
    handleReplayReadingAudio,
  ]);

  const handleStepKanji = (delta: -1 | 1) => {
    if (inspectedKanjiIndex < 0 || visibleKanji.length <= 1) return;
    stopJapaneseSpeech();
    const nextIdx =
      (inspectedKanjiIndex + delta + visibleKanji.length) % visibleKanji.length;
    const nextEntry = visibleKanji[nextIdx];
    if (nextEntry) {
      setInspectedKanjiId(nextEntry.id);
    }
  };

  const tailoredKanjiLabel = t(UI_TEXT.scriptKanjiUpTo, lang).replace(
    '{n}',
    String(currentChapter)
  );

  const allKanjiLabel =
    lang === 'es'
      ? `Todos (${ALL_KANJI_N5_ENTRIES.length})`
      : `All (${ALL_KANJI_N5_ENTRIES.length})`;

  const selectedKanaMastered = masteredSet.has(selectedKana.id);
  const inspectedKanjiMastered = inspectedKanji
    ? masteredSet.has(inspectedKanji.id)
    : false;

  const activeTwinScriptId = currentTwinsQuestion
    ? findScriptIdForTwin(
        currentTwinsQuestion.system,
        currentTwinsQuestion.target.glyph
      )
    : null;

  const masteryPct =
    activeSystemMastery.total > 0
      ? Math.round(
          (activeSystemMastery.mastered / activeSystemMastery.total) * 100
        )
      : 0;

  return (
    <div className="sp-studio">
      {/* Top Controls Bar: System Switch + Mastery Pill + 4 Study Modes */}
      <div className="sp-controls-row">
        <div className="sp-controls-lead">
          <div
            className="sp-system-seg"
            role="tablist"
            aria-label={t(UI_TEXT.ariaScriptSystem, lang)}
          >
            <button
              id="sp-sys-hiragana"
              type="button"
              role="tab"
              aria-selected={system === 'hiragana'}
              className={`sp-seg-btn ${system === 'hiragana' ? 'is-active' : ''}`}
              onClick={() => handleSelectSystem('hiragana')}
            >
              <span className="sp-sys-glyph" aria-hidden="true">
                あ
              </span>
              <span>{t(UI_TEXT.scriptSysHiragana, lang)}</span>
            </button>
            <button
              id="sp-sys-katakana"
              type="button"
              role="tab"
              aria-selected={system === 'katakana'}
              className={`sp-seg-btn ${system === 'katakana' ? 'is-active' : ''}`}
              onClick={() => handleSelectSystem('katakana')}
            >
              <span className="sp-sys-glyph" aria-hidden="true">
                ア
              </span>
              <span>{t(UI_TEXT.scriptSysKatakana, lang)}</span>
            </button>
            <button
              id="sp-sys-kanji"
              type="button"
              role="tab"
              aria-selected={system === 'kanji'}
              className={`sp-seg-btn ${system === 'kanji' ? 'is-active' : ''}`}
              onClick={() => handleSelectSystem('kanji')}
            >
              <span className="sp-sys-glyph" aria-hidden="true">
                漢
              </span>
              <span>{t(UI_TEXT.scriptSysKanji, lang)}</span>
            </button>
          </div>

          <div
            className={`sp-mastery-pill ${
              activeSystemMastery.mastered > 0 ? 'has-progress' : ''
            }`}
            aria-live="polite"
          >
            <Award size={14} aria-hidden="true" />
            <span className="sp-mastery-pill-label">
              {t(STUDIO_COPY.masteredCounter, lang)}:
            </span>
            <strong className="sp-mastery-pill-count">
              <NumberFlow value={activeSystemMastery.mastered} />
              <span> / {activeSystemMastery.total}</span>
            </strong>
            <span
              className="sp-mastery-mini-bar"
              aria-hidden="true"
              title={`${masteryPct}%`}
            >
              <span
                className="sp-mastery-mini-fill"
                style={{ width: `${masteryPct}%` }}
              />
            </span>
          </div>
        </div>

        <div
          className="sp-mode-seg"
          role="tablist"
          aria-label={t(STUDIO_COPY.ariaViewMode, lang)}
        >
          <button
            id="sp-mode-chart"
            type="button"
            role="tab"
            aria-selected={viewMode === 'chart'}
            className={`sp-mode-btn ${viewMode === 'chart' ? 'is-active' : ''}`}
            onClick={() => handleSelectViewMode('chart')}
          >
            <BookOpen size={14} aria-hidden="true" />
            <span>{t(STUDIO_COPY.modeChart, lang)}</span>
          </button>
          <button
            id="sp-mode-quiz"
            type="button"
            role="tab"
            aria-selected={viewMode === 'quiz'}
            className={`sp-mode-btn ${viewMode === 'quiz' ? 'is-active' : ''}`}
            onClick={() => handleSelectViewMode('quiz')}
          >
            <HelpCircle size={14} aria-hidden="true" />
            <span>{t(STUDIO_COPY.modeQuiz, lang)}</span>
          </button>
          <button
            id="sp-mode-twins"
            type="button"
            role="tab"
            aria-selected={viewMode === 'twins'}
            className={`sp-mode-btn ${viewMode === 'twins' ? 'is-active' : ''}`}
            onClick={() => handleSelectViewMode('twins')}
          >
            <ArrowLeftRight size={14} aria-hidden="true" />
            <span>{t(STUDIO_COPY.modeTwins, lang)}</span>
          </button>
          <button
            id="sp-mode-reading"
            type="button"
            role="tab"
            aria-selected={viewMode === 'reading'}
            className={`sp-mode-btn ${viewMode === 'reading' ? 'is-active' : ''}`}
            onClick={() => handleSelectViewMode('reading')}
          >
            <BookOpenText size={14} aria-hidden="true" />
            <span>{t(STUDIO_COPY.modeReading, lang)}</span>
          </button>
        </div>
      </div>

      {/* ===================== CONTEXT-AWARE FILTER STRIP ===================== */}
      {(viewMode === 'chart' || viewMode === 'quiz') && (
        <div
          className="sp-filter-strip"
          role="tablist"
          aria-label={t(UI_TEXT.ariaScriptFilter, lang)}
        >
          {isKanaSystem ? (
            <>
              <button
                id="sp-filter-basic"
                type="button"
                role="tab"
                aria-selected={
                  (viewMode === 'chart'
                    ? effectiveChartKanaGroup
                    : kanaFilter) === 'basic'
                }
                className={`filter-pill ${
                  (viewMode === 'chart'
                    ? effectiveChartKanaGroup
                    : kanaFilter) === 'basic'
                    ? 'is-active'
                    : ''
                }`}
                onClick={() => handleSelectKanaFilter('basic')}
              >
                {t(UI_TEXT.scriptKanaBasic, lang)}
              </button>
              <button
                id="sp-filter-dakuten"
                type="button"
                role="tab"
                aria-selected={
                  (viewMode === 'chart'
                    ? effectiveChartKanaGroup
                    : kanaFilter) === 'dakuten'
                }
                className={`filter-pill ${
                  (viewMode === 'chart'
                    ? effectiveChartKanaGroup
                    : kanaFilter) === 'dakuten'
                    ? 'is-active'
                    : ''
                }`}
                onClick={() => handleSelectKanaFilter('dakuten')}
              >
                {t(UI_TEXT.scriptKanaDakuten, lang)}
              </button>
              <button
                id="sp-filter-yoon"
                type="button"
                role="tab"
                aria-selected={
                  (viewMode === 'chart'
                    ? effectiveChartKanaGroup
                    : kanaFilter) === 'yoon'
                }
                className={`filter-pill ${
                  (viewMode === 'chart'
                    ? effectiveChartKanaGroup
                    : kanaFilter) === 'yoon'
                    ? 'is-active'
                    : ''
                }`}
                onClick={() => handleSelectKanaFilter('yoon')}
              >
                {t(UI_TEXT.scriptKanaYoon, lang)}
              </button>
              {viewMode === 'quiz' && (
                <button
                  id="sp-filter-all"
                  type="button"
                  role="tab"
                  aria-selected={kanaFilter === 'all'}
                  className={`filter-pill ${kanaFilter === 'all' ? 'is-active' : ''}`}
                  onClick={() => handleSelectKanaFilter('all')}
                >
                  {t(UI_TEXT.scriptKanaAll, lang)}
                </button>
              )}
            </>
          ) : (
            <>
              <button
                id="sp-kanji-filter-tailored"
                type="button"
                role="tab"
                aria-selected={kanjiFilter === 'tailored'}
                className={`filter-pill ${kanjiFilter === 'tailored' ? 'is-active' : ''}`}
                onClick={() => handleSelectKanjiFilter('tailored')}
              >
                <GraduationCap size={13} aria-hidden="true" />
                {tailoredKanjiLabel}
              </button>
              <button
                id="sp-kanji-filter-ch1-5"
                type="button"
                role="tab"
                aria-selected={kanjiFilter === 'ch1-5'}
                className={`filter-pill ${kanjiFilter === 'ch1-5' ? 'is-active' : ''}`}
                onClick={() => handleSelectKanjiFilter('ch1-5')}
              >
                {t(UI_TEXT.scriptKanjiCh1_5, lang)}
              </button>
              <button
                id="sp-kanji-filter-ch6-10"
                type="button"
                role="tab"
                aria-selected={kanjiFilter === 'ch6-10'}
                className={`filter-pill ${kanjiFilter === 'ch6-10' ? 'is-active' : ''}`}
                onClick={() => handleSelectKanjiFilter('ch6-10')}
              >
                {t(UI_TEXT.scriptKanjiCh6_10, lang)}
              </button>
              <button
                id="sp-kanji-filter-ch11-15"
                type="button"
                role="tab"
                aria-selected={kanjiFilter === 'ch11-15'}
                className={`filter-pill ${kanjiFilter === 'ch11-15' ? 'is-active' : ''}`}
                onClick={() => handleSelectKanjiFilter('ch11-15')}
              >
                {t(UI_TEXT.scriptKanjiCh11_15, lang)}
              </button>
              <button
                id="sp-kanji-filter-ch16-25"
                type="button"
                role="tab"
                aria-selected={kanjiFilter === 'ch16-25'}
                className={`filter-pill ${kanjiFilter === 'ch16-25' ? 'is-active' : ''}`}
                onClick={() => handleSelectKanjiFilter('ch16-25')}
              >
                {t(UI_TEXT.scriptKanjiCh16_25, lang)}
              </button>
              <button
                id="sp-kanji-filter-all"
                type="button"
                role="tab"
                aria-selected={kanjiFilter === 'all'}
                className={`filter-pill ${kanjiFilter === 'all' ? 'is-active' : ''}`}
                onClick={() => handleSelectKanjiFilter('all')}
              >
                {allKanjiLabel}
              </button>
            </>
          )}
        </div>
      )}

      {viewMode === 'twins' && (
        <div
          className="sp-filter-strip"
          role="tablist"
          aria-label={t(STUDIO_COPY.ariaTwinsFilter, lang)}
        >
          <button
            type="button"
            role="tab"
            aria-selected={effectiveTwinsGroupId === 'all'}
            className={`filter-pill ${
              effectiveTwinsGroupId === 'all' ? 'is-active' : ''
            }`}
            onClick={() => handleSelectTwinsGroup('all')}
          >
            {t(STUDIO_COPY.twinsAllFilter, lang)} ({systemTwinGroups.length})
          </button>
          {systemTwinGroups.map((group) => (
            <button
              key={group.id}
              type="button"
              role="tab"
              aria-selected={effectiveTwinsGroupId === group.id}
              className={`filter-pill sp-twin-pill ${
                effectiveTwinsGroupId === group.id ? 'is-active' : ''
              }`}
              onClick={() => handleSelectTwinsGroup(group.id)}
            >
              {getCompactTwinPillLabel(group)}
            </button>
          ))}
        </div>
      )}

      {viewMode === 'reading' && (
        <div
          className="sp-filter-strip"
          role="tablist"
          aria-label={t(STUDIO_COPY.ariaReadingFilter, lang)}
        >
          {system === 'hiragana' && (
            <>
              <button
                type="button"
                role="tab"
                aria-selected={kanaFilter === 'all'}
                className={`filter-pill ${kanaFilter === 'all' ? 'is-active' : ''}`}
                onClick={() => handleSelectKanaFilter('all')}
              >
                {t(STUDIO_COPY.readingAllFilter, lang)} (
                {HIRAGANA_REAL_READINGS.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={kanaFilter === 'basic'}
                className={`filter-pill ${kanaFilter === 'basic' ? 'is-active' : ''}`}
                onClick={() => handleSelectKanaFilter('basic')}
              >
                {t(UI_TEXT.scriptKanaBasic, lang)}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={kanaFilter === 'dakuten'}
                className={`filter-pill ${kanaFilter === 'dakuten' ? 'is-active' : ''}`}
                onClick={() => handleSelectKanaFilter('dakuten')}
              >
                {t(UI_TEXT.scriptKanaDakuten, lang)}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={kanaFilter === 'yoon'}
                className={`filter-pill ${kanaFilter === 'yoon' ? 'is-active' : ''}`}
                onClick={() => handleSelectKanaFilter('yoon')}
              >
                {t(UI_TEXT.scriptKanaYoon, lang)}
              </button>
            </>
          )}

          {system === 'katakana' && (
            <>
              <button
                type="button"
                role="tab"
                aria-selected={readingKatakanaCat === 'all'}
                className={`filter-pill ${
                  readingKatakanaCat === 'all' ? 'is-active' : ''
                }`}
                onClick={() => handleSelectKatakanaCategory('all')}
              >
                {t(STUDIO_COPY.readingAllFilter, lang)} (
                {KATAKANA_REAL_READINGS.length})
              </button>
              {KATAKANA_READING_CATEGORIES.map((cat) => (
                <button
                  key={cat.key}
                  type="button"
                  role="tab"
                  aria-selected={readingKatakanaCat === cat.key}
                  className={`filter-pill ${
                    readingKatakanaCat === cat.key ? 'is-active' : ''
                  }`}
                  onClick={() => handleSelectKatakanaCategory(cat.key)}
                >
                  {t(cat.label, lang)}
                </button>
              ))}
            </>
          )}

          {system === 'kanji' && (
            <>
              <button
                type="button"
                role="tab"
                aria-selected={readingKanjiScope === 'tailored'}
                className={`filter-pill ${
                  readingKanjiScope === 'tailored' ? 'is-active' : ''
                }`}
                onClick={() => handleSelectReadingKanjiScope('tailored')}
              >
                <GraduationCap size={13} aria-hidden="true" />
                {tailoredKanjiLabel}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={readingKanjiScope === 'all'}
                className={`filter-pill ${
                  readingKanjiScope === 'all' ? 'is-active' : ''
                }`}
                onClick={() => handleSelectReadingKanjiScope('all')}
              >
                {t(STUDIO_COPY.readingAllFilter, lang)} (
                {KANJI_REAL_READINGS.length})
              </button>
            </>
          )}
        </div>
      )}

      {/* ===================== MODE 1: CHART & STUDY VIEW ===================== */}
      {viewMode === 'chart' && isKanaSystem && (
        <div className="sp-kana-layout">
          {/* Selected Character Inspector Card (sticky right on desktop, top on mobile) */}
          <aside className="sp-kana-inspector" aria-live="polite">
            <div className="sp-inspector-head">
              <div className="sp-glyph-box is-kana" aria-hidden="true">
                <span
                  className={`sp-glyph-char ${
                    selectedKana.char.length > 1 ? 'is-combo' : ''
                  }`}
                >
                  {selectedKana.char}
                </span>
              </div>
              <div className="sp-inspector-meta">
                <div className="sp-inspector-romaji-row">
                  <span className="sp-inspector-romaji">
                    {selectedKana.romaji}
                  </span>
                  <span className="sp-system-tag">
                    {system === 'hiragana'
                      ? t(UI_TEXT.scriptSysHiragana, lang)
                      : t(UI_TEXT.scriptSysKatakana, lang)}
                  </span>
                </div>
                <div className="sp-inspector-actions">
                  <button
                    type="button"
                    className="audio-btn sp-listen-btn"
                    aria-label={t(UI_TEXT.ariaListen, lang)}
                    onClick={() =>
                      speakJapanese(selectedKana.char, {
                        slow: slowAudio,
                        enabled: true,
                        literalKana: true,
                      })
                    }
                  >
                    <Volume2 size={14} aria-hidden="true" />
                    <span>{t(UI_TEXT.listen, lang)}</span>
                  </button>
                  <button
                    type="button"
                    className={`sp-master-btn ${
                      selectedKanaMastered ? 'is-mastered' : ''
                    }`}
                    aria-pressed={selectedKanaMastered}
                    aria-label={t(STUDIO_COPY.ariaToggleMastered, lang)}
                    onClick={() => handleToggleMastered(selectedKana.id)}
                  >
                    <Check size={13} strokeWidth={2.7} aria-hidden="true" />
                    <span>
                      {selectedKanaMastered
                        ? t(STUDIO_COPY.masteredDone, lang)
                        : t(STUDIO_COPY.markMastered, lang)}
                    </span>
                  </button>
                </div>
              </div>
            </div>

            <div className="sp-tip-box">
              <div className="sp-section-eyebrow">
                <Lightbulb size={13} aria-hidden="true" />
                <span>{t(UI_TEXT.scriptMemoryTip, lang)}</span>
              </div>
              <p className="sp-tip-text">{t(selectedKana.mnemonic, lang)}</p>
            </div>

            <div className="sp-example-block">
              <div className="sp-section-eyebrow">
                <Sparkles size={13} aria-hidden="true" />
                <span>{t(UI_TEXT.scriptExampleWord, lang)}</span>
              </div>
              <div className="sp-example-row">
                <div className="sp-example-copy">
                  <div className="sp-example-jp">
                    <JpText
                      phrase={selectedKana.example.jp}
                      scriptLevel={scriptLevel}
                    />
                  </div>
                  <div className="sp-example-meaning">
                    {t(selectedKana.example.meaning, lang)}
                  </div>
                </div>
                <div className="sp-example-actions">
                  <button
                    type="button"
                    className="audio-btn"
                    aria-label={t(UI_TEXT.ariaListen, lang)}
                    onClick={() =>
                      speakJapanese(selectedKana.example.jp, {
                        slow: slowAudio,
                        enabled: true,
                      })
                    }
                  >
                    <Volume2 size={13} aria-hidden="true" />
                    <span>{t(UI_TEXT.listen, lang)}</span>
                  </button>
                  <VoicePracticeButton
                    target={selectedKana.example.jp}
                    lang={lang}
                    scriptLevel={scriptLevel}
                    slowAudio={slowAudio}
                    compact
                  />
                </div>
              </div>
            </div>

            {/* Interactive Canvas Drawing / Trace Pad */}
            <DrawingPad glyph={selectedKana.char} lang={lang} variant="kana" />
          </aside>

          {/* Gojūon 5-col / Yōon 3-col Kana Chart */}
          <div
            className="sp-kana-chart-card"
            aria-label={t(UI_TEXT.ariaScriptKanaChart, lang)}
          >
            <p className="sp-chart-hint">
              {t(UI_TEXT.scriptChartTapHint, lang)}
            </p>

            <div
              className={`sp-kana-grid ${
                effectiveChartKanaGroup === 'yoon' ? 'is-yoon' : 'is-gojuon'
              }`}
            >
              {/* Column Vowel Header */}
              <div className="sp-kana-row-label is-corner" aria-hidden="true" />
              {(effectiveChartKanaGroup === 'yoon'
                ? VOWEL_HEADERS_YOON
                : VOWEL_HEADERS_5
              ).map((vowel) => (
                <div
                  key={vowel}
                  className="sp-kana-col-header"
                  aria-hidden="true"
                >
                  {vowel}
                </div>
              ))}

              {/* Kana Rows */}
              {chartKanaRows.map((row) => (
                <React.Fragment key={row.rowKey}>
                  <div className="sp-kana-row-label" aria-hidden="true">
                    {row.rowLabel}
                  </div>
                  {row.cells.map((cell, idx) => {
                    if (!cell) {
                      return (
                        <div
                          key={`${row.rowKey}-empty-${idx}`}
                          className="sp-kana-spacer"
                          aria-hidden="true"
                        />
                      );
                    }
                    const isCellMastered = masteredSet.has(cell.id);
                    return (
                      <button
                        key={cell.id}
                        type="button"
                        className={`sp-kana-cell ${
                          selectedKana.id === cell.id ? 'is-selected' : ''
                        } ${cell.char.length > 1 ? 'is-combo' : ''} ${
                          isCellMastered ? 'is-mastered' : ''
                        }`}
                        aria-pressed={selectedKana.id === cell.id}
                        onClick={() => handleTapKanaCell(cell)}
                      >
                        {isCellMastered && (
                          <span
                            className="sp-mastered-mark"
                            aria-label={t(STUDIO_COPY.ariaMasteredBadge, lang)}
                          >
                            <Check
                              size={9}
                              strokeWidth={3.2}
                              aria-hidden="true"
                            />
                          </span>
                        )}
                        <span className="sp-kana-cell-char">{cell.char}</span>
                        <span className="sp-kana-cell-romaji">
                          {cell.romaji}
                        </span>
                      </button>
                    );
                  })}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Kanji N5 125-Item Grid */}
      {viewMode === 'chart' && system === 'kanji' && (
        <div className="sp-kanji-section">
          <div className="sp-kanji-topbar">
            <p className="sp-chart-hint">
              {t(UI_TEXT.scriptKanjiTapHint, lang)}
            </p>
            <span className="sp-kanji-count-badge">
              {visibleKanji.length} {lang === 'es' ? 'kanji' : 'Kanji'}
            </span>
          </div>

          <div
            className="sp-kanji-grid"
            aria-label={t(UI_TEXT.ariaScriptKanjiGrid, lang)}
          >
            {visibleKanji.map((entry) => {
              const isCardMastered = masteredSet.has(entry.id);
              return (
                <button
                  key={entry.id}
                  type="button"
                  className={`sp-kanji-card ${
                    inspectedKanjiId === entry.id ? 'is-selected' : ''
                  } ${isCardMastered ? 'is-mastered' : ''}`}
                  onClick={() => setInspectedKanjiId(entry.id)}
                >
                  {isCardMastered && (
                    <span
                      className="sp-kanji-mastered-mark"
                      aria-label={t(STUDIO_COPY.ariaMasteredBadge, lang)}
                    >
                      <Check size={10} strokeWidth={3.2} aria-hidden="true" />
                    </span>
                  )}
                  <span className="sp-kanji-ch-tag">
                    {chPrefix} {entry.chapter}
                  </span>
                  <span className="sp-kanji-glyph">{entry.kanji}</span>
                  <span className="sp-kanji-meaning">
                    {getShortMeaning(t(entry.meaning, lang))}
                  </span>
                  <span className="sp-kanji-reading">
                    {entry.primaryReading}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Kanji Detail Inspector (Desktop Dialog / Mobile Bottom Sheet via ResponsiveOverlay) */}
          <ResponsiveOverlay
            open={inspectedKanji !== null}
            onOpenChange={(open) => {
              if (!open) {
                stopJapaneseSpeech();
                setInspectedKanjiId(null);
              }
            }}
            title={
              inspectedKanji
                ? `${inspectedKanji.kanji} — ${t(inspectedKanji.meaning, lang)}`
                : 'Kanji N5'
            }
            description={
              inspectedKanji ? t(inspectedKanji.hint, lang) : undefined
            }
            hideDefaultHeader
            panelClassName="sp-kanji-modal-panel"
            closeLabel={t(UI_TEXT.closeLabel, lang)}
          >
            {inspectedKanji && (
              <div className="sp-kanji-inspector">
                <div className="sp-kanji-modal-header">
                  <div className="sp-glyph-box is-kanji">
                    <span className="sp-glyph-char">{inspectedKanji.kanji}</span>
                  </div>

                  <div className="sp-kanji-modal-summary">
                    <div className="sp-kanji-badges">
                      <span className="sp-badge is-chapter">
                        {chPrefix} {inspectedKanji.chapter}
                      </span>
                      <span className="sp-badge is-strokes">
                        {formatStrokeCount(inspectedKanji.strokes, lang)}
                      </span>
                    </div>
                    <h3 className="sp-kanji-modal-meaning">
                      {t(inspectedKanji.meaning, lang)}
                    </h3>
                    <div className="sp-inspector-actions">
                      <button
                        type="button"
                        className="audio-btn sp-listen-btn"
                        aria-label={t(UI_TEXT.ariaListen, lang)}
                        onClick={() =>
                          speakJapanese(getKanjiSpeechTarget(inspectedKanji), {
                            slow: slowAudio,
                            enabled: true,
                          })
                        }
                      >
                        <Volume2 size={14} aria-hidden="true" />
                        <span>{t(UI_TEXT.listen, lang)}</span>
                      </button>
                      <button
                        type="button"
                        className={`sp-master-btn ${
                          inspectedKanjiMastered ? 'is-mastered' : ''
                        }`}
                        aria-pressed={inspectedKanjiMastered}
                        aria-label={t(STUDIO_COPY.ariaToggleMastered, lang)}
                        onClick={() => handleToggleMastered(inspectedKanji.id)}
                      >
                        <Check size={13} strokeWidth={2.7} aria-hidden="true" />
                        <span>
                          {inspectedKanjiMastered
                            ? t(STUDIO_COPY.masteredDone, lang)
                            : t(STUDIO_COPY.markMastered, lang)}
                        </span>
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="sp-modal-close-btn icon-btn"
                    aria-label={t(UI_TEXT.closeLabel, lang)}
                    onClick={() => {
                      stopJapaneseSpeech();
                      setInspectedKanjiId(null);
                    }}
                  >
                    <XCircle size={18} aria-hidden="true" />
                  </button>
                </div>

                {/* On'yomi & Kun'yomi Badges */}
                <div className="sp-readings-grid">
                  <div className="sp-reading-card">
                    <span className="sp-reading-label">
                      {t(UI_TEXT.scriptOnyomi, lang)}
                    </span>
                    <div className="sp-reading-pills">
                      {inspectedKanji.onyomi.length > 0 ? (
                        inspectedKanji.onyomi.map((r) => (
                          <span key={r} className="sp-reading-pill is-on">
                            {r}
                          </span>
                        ))
                      ) : (
                        <span className="sp-reading-empty">—</span>
                      )}
                    </div>
                  </div>
                  <div className="sp-reading-card">
                    <span className="sp-reading-label">
                      {t(UI_TEXT.scriptKunyomi, lang)}
                    </span>
                    <div className="sp-reading-pills">
                      {inspectedKanji.kunyomi.length > 0 ? (
                        inspectedKanji.kunyomi.map((r) => (
                          <span key={r} className="sp-reading-pill is-kun">
                            {r}
                          </span>
                        ))
                      ) : (
                        <span className="sp-reading-empty">—</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Memory Story */}
                <div className="sp-tip-box">
                  <div className="sp-section-eyebrow">
                    <Lightbulb size={13} aria-hidden="true" />
                    <span>{t(UI_TEXT.scriptMemoryTip, lang)}</span>
                  </div>
                  <p className="sp-tip-text">{t(inspectedKanji.hint, lang)}</p>
                </div>

                {/* Interactive Canvas Drawing / Trace Pad (protected from mobile Vaul drag) */}
                <DrawingPad
                  glyph={inspectedKanji.kanji}
                  lang={lang}
                  variant="kanji"
                />

                {/* Example Words */}
                <div className="sp-example-block">
                  <div className="sp-section-eyebrow">
                    <Sparkles size={13} aria-hidden="true" />
                    <span>{t(UI_TEXT.scriptExampleWords, lang)}</span>
                  </div>
                  <div className="sp-examples-list">
                    {inspectedKanji.examples.map((ex, idx) => (
                      <div key={idx} className="sp-example-row">
                        <div className="sp-example-copy">
                          <div className="sp-example-jp">
                            <JpText
                              phrase={ex.jp}
                              scriptLevel={scriptLevel}
                            />
                          </div>
                          <div className="sp-example-meaning">
                            {t(ex.meaning, lang)}
                          </div>
                        </div>
                        <div className="sp-example-actions">
                          <button
                            type="button"
                            className="audio-btn"
                            aria-label={t(UI_TEXT.ariaListen, lang)}
                            onClick={() =>
                              speakJapanese(ex.jp, {
                                slow: slowAudio,
                                enabled: true,
                              })
                            }
                          >
                            <Volume2 size={13} aria-hidden="true" />
                            <span>{t(UI_TEXT.listen, lang)}</span>
                          </button>
                          <VoicePracticeButton
                            target={ex.jp}
                            lang={lang}
                            scriptLevel={scriptLevel}
                            slowAudio={slowAudio}
                            compact
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Prev / Next Navigation Footer */}
                {visibleKanji.length > 1 && (
                  <div className="sp-kanji-modal-footer">
                    <button
                      type="button"
                      className="btn btn-secondary sp-step-btn"
                      onClick={() => handleStepKanji(-1)}
                    >
                      <ChevronLeft size={15} aria-hidden="true" />
                      <span>{t(UI_TEXT.scriptPrevKanji, lang)}</span>
                    </button>
                    <span className="sp-step-counter">
                      {inspectedKanjiIndex + 1} / {visibleKanji.length}
                    </span>
                    <button
                      type="button"
                      className="btn btn-secondary sp-step-btn"
                      onClick={() => handleStepKanji(1)}
                    >
                      <span>{t(UI_TEXT.scriptNextKanji, lang)}</span>
                      <ChevronRight size={15} aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            )}
          </ResponsiveOverlay>
        </div>
      )}

      {/* ===================== MODE 2: QUICK QUIZ MODE ===================== */}
      {viewMode === 'quiz' && currentQuestion && currentQuizSession && (
        <div className="sp-quiz-shell">
          <div className="sp-quiz-toolbar">
            <div
              className="segmented-control sp-quiz-dir-seg"
              role="tablist"
              aria-label={t(UI_TEXT.ariaScriptQuizDir, lang)}
            >
              {isKanaSystem ? (
                <>
                  <button
                    id="sp-quiz-dir-k2r"
                    type="button"
                    role="tab"
                    aria-selected={kanaQuizDir === 'kana-to-romaji'}
                    className={`segmented-btn ${
                      kanaQuizDir === 'kana-to-romaji' ? 'is-active' : ''
                    }`}
                    onClick={() => handleSelectKanaQuizDir('kana-to-romaji')}
                  >
                    {t(UI_TEXT.scriptQuizKanaToRomaji, lang)}
                  </button>
                  <button
                    id="sp-quiz-dir-r2k"
                    type="button"
                    role="tab"
                    aria-selected={kanaQuizDir === 'romaji-to-kana'}
                    className={`segmented-btn ${
                      kanaQuizDir === 'romaji-to-kana' ? 'is-active' : ''
                    }`}
                    onClick={() => handleSelectKanaQuizDir('romaji-to-kana')}
                  >
                    {t(UI_TEXT.scriptQuizRomajiToKana, lang)}
                  </button>
                </>
              ) : (
                <>
                  <button
                    id="sp-quiz-dir-meaning"
                    type="button"
                    role="tab"
                    aria-selected={kanjiQuizDir === 'kanji-to-meaning'}
                    className={`segmented-btn ${
                      kanjiQuizDir === 'kanji-to-meaning' ? 'is-active' : ''
                    }`}
                    onClick={() => handleSelectKanjiQuizDir('kanji-to-meaning')}
                  >
                    {t(UI_TEXT.scriptQuizKanjiToMeaning, lang)}
                  </button>
                  <button
                    id="sp-quiz-dir-reading"
                    type="button"
                    role="tab"
                    aria-selected={kanjiQuizDir === 'kanji-to-reading'}
                    className={`segmented-btn ${
                      kanjiQuizDir === 'kanji-to-reading' ? 'is-active' : ''
                    }`}
                    onClick={() => handleSelectKanjiQuizDir('kanji-to-reading')}
                  >
                    {t(UI_TEXT.scriptQuizKanjiToReading, lang)}
                  </button>
                </>
              )}
            </div>

            <div className="sp-quiz-stats">
              <span className="sp-quiz-stat-pill is-streak">
                <Flame size={13} aria-hidden="true" />
                <span>{t(UI_TEXT.scriptQuizStreak, lang)}:</span>
                <strong style={{ fontVariantNumeric: 'tabular-nums' }}>
                  <NumberFlow value={quizStreak} />
                </strong>
              </span>
              <span className="sp-quiz-stat-pill is-correct">
                <CheckCircle2 size={13} aria-hidden="true" />
                <span>{t(UI_TEXT.scriptQuizCorrectCount, lang)}:</span>
                <strong style={{ fontVariantNumeric: 'tabular-nums' }}>
                  <NumberFlow value={quizCorrectCount} />
                </strong>
              </span>
            </div>
          </div>

          <div className="sp-quiz-card">
            <div className="sp-quiz-card-head">
              <span className="context-badge">
                {currentQuestion.kind === 'kanji'
                  ? `Kanji N5 · ${chPrefix} ${currentQuestion.target.chapter}`
                  : system === 'hiragana'
                    ? t(UI_TEXT.scriptSysHiragana, lang)
                    : t(UI_TEXT.scriptSysKatakana, lang)}
              </span>

              <button
                type="button"
                className="audio-btn"
                aria-label={t(UI_TEXT.ariaListen, lang)}
                onClick={handleReplayQuizAudio}
              >
                <Volume2 size={14} aria-hidden="true" />
                <span>{t(UI_TEXT.listen, lang)}</span>
              </button>
            </div>

            <p className="sp-quiz-prompt-label">
              {currentQuestion.kind === 'kana'
                ? currentQuestion.direction === 'kana-to-romaji'
                  ? t(UI_TEXT.scriptPromptKanaToRomaji, lang)
                  : t(UI_TEXT.scriptPromptRomajiToKana, lang)
                : currentQuestion.direction === 'kanji-to-meaning'
                  ? t(UI_TEXT.scriptPromptKanjiToMeaning, lang)
                  : t(UI_TEXT.scriptPromptKanjiToReading, lang)}
            </p>

            {/* Target Prompt Display */}
            <div className="sp-quiz-target-stage">
              {currentQuestion.kind === 'kana' ? (
                currentQuestion.direction === 'kana-to-romaji' ? (
                  <div
                    className={`sp-quiz-target-glyph ${
                      currentQuestion.target.char.length > 1 ? 'is-combo' : ''
                    }`}
                  >
                    {currentQuestion.target.char}
                  </div>
                ) : (
                  <button
                    type="button"
                    className="sp-quiz-audio-hero"
                    aria-label={t(UI_TEXT.ariaListen, lang)}
                    onClick={handleReplayQuizAudio}
                  >
                    <Volume2 size={20} aria-hidden="true" />
                    <span className="sp-quiz-target-romaji">
                      {currentQuestion.target.romaji}
                    </span>
                  </button>
                )
              ) : (
                <div className="sp-quiz-target-glyph is-kanji">
                  {currentQuestion.target.kanji}
                </div>
              )}
            </div>

            {/* 4 Distinct Answer Choices */}
            <div className="sp-quiz-choices">
              {currentQuestion.choices.map((choice, idx) => {
                const isSelected =
                  currentQuizSession.selectedChoiceId === choice.id;
                const isTarget = choice.id === currentQuestion.target.id;
                const stateClass = !quizAnswered
                  ? ''
                  : isTarget
                    ? 'is-correct'
                    : isSelected
                      ? 'is-wrong'
                      : 'is-muted';

                const labelText =
                  currentQuestion.kind === 'kana'
                    ? currentQuestion.direction === 'kana-to-romaji'
                      ? (choice as KanaQuizChoice).item.romaji
                      : (choice as KanaQuizChoice).item.char
                    : currentQuestion.direction === 'kanji-to-meaning'
                      ? t((choice as KanjiQuizChoice).entry.meaning, lang)
                      : (choice as KanjiQuizChoice).entry.primaryReading;

                const isJpChoice =
                  (currentQuestion.kind === 'kana' &&
                    currentQuestion.direction === 'romaji-to-kana') ||
                  (currentQuestion.kind === 'kanji' &&
                    currentQuestion.direction === 'kanji-to-reading');

                return (
                  <button
                    key={choice.id}
                    type="button"
                    disabled={quizAnswered}
                    className={`sp-quiz-choice-btn ${stateClass} ${
                      isJpChoice ? 'is-jp' : ''
                    }`}
                    onClick={() => handlePickQuizChoice(choice.id)}
                  >
                    <span className="sp-choice-kbd" aria-hidden="true">
                      {idx + 1}
                    </span>
                    <span className="sp-choice-label">{labelText}</span>
                  </button>
                );
              })}
            </div>

            {/* Instant Feedback Reveal Banner */}
            {quizAnswered && (
              <div
                className={`feedback-banner sp-quiz-feedback ${
                  currentQuizSession.isCorrect ? 'is-correct' : 'is-wrong'
                }`}
                role="status"
              >
                <div className="feedback-header">
                  <span className="feedback-title">
                    {currentQuizSession.isCorrect ? (
                      <CheckCircle2 size={17} aria-hidden="true" />
                    ) : (
                      <XCircle size={17} aria-hidden="true" />
                    )}
                    {currentQuizSession.isCorrect
                      ? `${t(UI_TEXT.scriptQuizCorrect, lang)} +${
                          currentQuestion.kind === 'kanji' ? 15 : 10
                        } XP`
                      : t(UI_TEXT.scriptQuizWrong, lang)}
                  </span>

                  <button
                    type="button"
                    className="audio-btn"
                    aria-label={t(UI_TEXT.ariaListen, lang)}
                    onClick={handleReplayQuizAudio}
                  >
                    <Volume2 size={13} aria-hidden="true" />
                    <span>{t(UI_TEXT.listen, lang)}</span>
                  </button>
                </div>

                {currentQuestion.kind === 'kana' ? (
                  <>
                    <div className="sp-reveal-answer-line">
                      <span className="sp-reveal-big">
                        {currentQuestion.target.char}
                      </span>
                      <span className="sp-reveal-sep" aria-hidden="true">
                        =
                      </span>
                      <span className="sp-reveal-romaji">
                        {currentQuestion.target.romaji}
                      </span>
                    </div>
                    <p className="feedback-note">
                      <strong>{t(UI_TEXT.scriptMemoryTip, lang)}:</strong>{' '}
                      {t(currentQuestion.target.mnemonic, lang)}
                    </p>
                    <div className="sp-reveal-example">
                      <div className="sp-example-copy">
                        <div className="sp-example-jp">
                          <JpText
                            phrase={currentQuestion.target.example.jp}
                            scriptLevel={scriptLevel}
                          />
                        </div>
                        <div className="sp-example-meaning">
                          {t(currentQuestion.target.example.meaning, lang)}
                        </div>
                      </div>
                      <div className="sp-example-actions">
                        <button
                          type="button"
                          className="audio-btn"
                          aria-label={t(UI_TEXT.ariaListen, lang)}
                          onClick={() =>
                            speakJapanese(currentQuestion.target.example.jp, {
                              slow: slowAudio,
                              enabled: true,
                            })
                          }
                        >
                          <Volume2 size={13} aria-hidden="true" />
                          <span>{t(UI_TEXT.listen, lang)}</span>
                        </button>
                        <VoicePracticeButton
                          target={currentQuestion.target.example.jp}
                          lang={lang}
                          scriptLevel={scriptLevel}
                          slowAudio={slowAudio}
                          compact
                        />
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="sp-reveal-answer-line">
                      <span className="sp-reveal-big">
                        {currentQuestion.target.kanji}
                      </span>
                      <span className="sp-reveal-meaning">
                        {t(currentQuestion.target.meaning, lang)}
                      </span>
                      <span className="sp-reveal-reading-chip">
                        {currentQuestion.target.primaryReading}
                      </span>
                    </div>
                    <p className="feedback-note">
                      <strong>{t(UI_TEXT.scriptMemoryTip, lang)}:</strong>{' '}
                      {t(currentQuestion.target.hint, lang)}
                    </p>
                    {currentQuestion.target.examples[0] && (
                      <div className="sp-reveal-example">
                        <div className="sp-example-copy">
                          <div className="sp-example-jp">
                            <JpText
                              phrase={currentQuestion.target.examples[0].jp}
                              scriptLevel={scriptLevel}
                            />
                          </div>
                          <div className="sp-example-meaning">
                            {t(
                              currentQuestion.target.examples[0].meaning,
                              lang
                            )}
                          </div>
                        </div>
                        <div className="sp-example-actions">
                          <button
                            type="button"
                            className="audio-btn"
                            aria-label={t(UI_TEXT.ariaListen, lang)}
                            onClick={() =>
                              speakJapanese(
                                currentQuestion.target.examples[0].jp,
                                { slow: slowAudio, enabled: true }
                              )
                            }
                          >
                            <Volume2 size={13} aria-hidden="true" />
                            <span>{t(UI_TEXT.listen, lang)}</span>
                          </button>
                          <VoicePracticeButton
                            target={currentQuestion.target.examples[0].jp}
                            lang={lang}
                            scriptLevel={scriptLevel}
                            slowAudio={slowAudio}
                            compact
                          />
                        </div>
                      </div>
                    )}
                  </>
                )}

                <div className="sp-quiz-next-row">
                  {currentQuizSession.isCorrect && (
                    <button
                      type="button"
                      className={`sp-master-btn ${
                        masteredSet.has(currentQuestion.target.id)
                          ? 'is-mastered'
                          : ''
                      }`}
                      aria-pressed={masteredSet.has(currentQuestion.target.id)}
                      aria-label={t(STUDIO_COPY.ariaToggleMastered, lang)}
                      onClick={() =>
                        handleToggleMastered(currentQuestion.target.id)
                      }
                    >
                      <Check size={13} strokeWidth={2.7} aria-hidden="true" />
                      <span>
                        {masteredSet.has(currentQuestion.target.id)
                          ? t(STUDIO_COPY.masteredDone, lang)
                          : t(STUDIO_COPY.markMastered, lang)}
                      </span>
                    </button>
                  )}

                  <button
                    id="sp-quiz-next-btn"
                    type="button"
                    className={`btn ${
                      currentQuizSession.isCorrect
                        ? 'btn-success'
                        : 'btn-primary'
                    }`}
                    onClick={handleNextQuizQuestion}
                  >
                    <span>{t(UI_TEXT.scriptNextQuestion, lang)}</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            <div className="sp-shortcuts-footer" aria-hidden="true">
              {t(UI_TEXT.scriptShortcutsHint, lang)}
            </div>
          </div>
        </div>
      )}

      {/* ===================== MODE 3: CONFUSABLE TWINS DUEL ===================== */}
      {viewMode === 'twins' && currentTwinsQuestion && currentTwinsSession && (
        <div className="sp-quiz-shell">
          <div className="sp-quiz-toolbar">
            <div className="sp-twins-group-heading">
              <span className="sp-twins-eyebrow-pill">
                <ArrowLeftRight size={13} aria-hidden="true" />
                <span>{t(STUDIO_COPY.twinsBadge, lang)}</span>
              </span>
              <span className="sp-twins-group-title">
                {t(currentTwinsQuestion.group.title, lang)}
              </span>
            </div>

            <div className="sp-quiz-stats">
              <span className="sp-quiz-stat-pill is-streak">
                <Flame size={13} aria-hidden="true" />
                <span>{t(UI_TEXT.scriptQuizStreak, lang)}:</span>
                <strong style={{ fontVariantNumeric: 'tabular-nums' }}>
                  <NumberFlow value={quizStreak} />
                </strong>
              </span>
              <span className="sp-quiz-stat-pill is-correct">
                <CheckCircle2 size={13} aria-hidden="true" />
                <span>{t(UI_TEXT.scriptQuizCorrectCount, lang)}:</span>
                <strong style={{ fontVariantNumeric: 'tabular-nums' }}>
                  <NumberFlow value={quizCorrectCount} />
                </strong>
              </span>
            </div>
          </div>

          <div className="sp-quiz-card">
            <div className="sp-quiz-card-head">
              <span className="context-badge">
                {system === 'kanji'
                  ? t(UI_TEXT.scriptSysKanji, lang)
                  : system === 'katakana'
                    ? t(UI_TEXT.scriptSysKatakana, lang)
                    : t(UI_TEXT.scriptSysHiragana, lang)}{' '}
                · {getCompactTwinPillLabel(currentTwinsQuestion.group)}
              </span>

              <button
                type="button"
                className="audio-btn"
                aria-label={t(UI_TEXT.ariaListen, lang)}
                onClick={handleReplayTwinsAudio}
              >
                <Volume2 size={14} aria-hidden="true" />
                <span>{t(UI_TEXT.listen, lang)}</span>
              </button>
            </div>

            <p className="sp-quiz-prompt-label">
              {currentTwinsQuestion.system === 'kanji'
                ? t(STUDIO_COPY.twinsPromptKanji, lang)
                : t(STUDIO_COPY.twinsPromptKana, lang)}
            </p>

            {/* Twins Prompt Stage */}
            <div className="sp-quiz-target-stage">
              {currentTwinsQuestion.system === 'kanji' ? (
                <button
                  type="button"
                  className="sp-twins-kanji-hero"
                  aria-label={t(UI_TEXT.ariaListen, lang)}
                  onClick={handleReplayTwinsAudio}
                >
                  <span className="sp-twins-kanji-meaning">
                    {currentTwinsQuestion.target.meaning
                      ? t(currentTwinsQuestion.target.meaning, lang)
                      : currentTwinsQuestion.target.reading}
                  </span>
                  <span className="sp-twins-kanji-reading-row">
                    <Volume2 size={15} aria-hidden="true" />
                    <span className="sp-twins-kanji-reading">
                      {currentTwinsQuestion.target.reading}
                    </span>
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  className="sp-quiz-audio-hero"
                  aria-label={t(UI_TEXT.ariaListen, lang)}
                  onClick={handleReplayTwinsAudio}
                >
                  <Volume2 size={20} aria-hidden="true" />
                  <span className="sp-quiz-target-romaji">
                    {currentTwinsQuestion.target.reading}
                  </span>
                </button>
              )}
            </div>

            {/* 2 or 3 Look-Alike Twin Choices */}
            <div
              className={`sp-twins-choices ${
                currentTwinsQuestion.choices.length >= 3 ? 'is-triple' : ''
              }`}
            >
              {currentTwinsQuestion.choices.map((item, idx) => {
                const isSelected =
                  currentTwinsSession.selectedGlyph === item.glyph;
                const isTarget =
                  item.glyph === currentTwinsQuestion.target.glyph;
                const stateClass = !twinsAnswered
                  ? ''
                  : isTarget
                    ? 'is-correct'
                    : isSelected
                      ? 'is-wrong'
                      : 'is-muted';

                return (
                  <button
                    key={item.glyph}
                    type="button"
                    disabled={twinsAnswered}
                    className={`sp-quiz-choice-btn sp-twin-choice-btn ${stateClass}`}
                    onClick={() => handlePickTwinsChoice(item.glyph)}
                  >
                    <span className="sp-choice-kbd" aria-hidden="true">
                      {idx + 1}
                    </span>
                    <span className="sp-twin-choice-glyph">{item.glyph}</span>
                    {twinsAnswered && (
                      <span className="sp-twin-choice-sub">{item.reading}</span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Side-by-Side Visual Differentiation Reveal */}
            {twinsAnswered && (
              <div
                className={`feedback-banner sp-quiz-feedback ${
                  currentTwinsSession.isCorrect ? 'is-correct' : 'is-wrong'
                }`}
                role="status"
              >
                <div className="feedback-header">
                  <span className="feedback-title">
                    {currentTwinsSession.isCorrect ? (
                      <CheckCircle2 size={17} aria-hidden="true" />
                    ) : (
                      <XCircle size={17} aria-hidden="true" />
                    )}
                    {currentTwinsSession.isCorrect
                      ? `${t(UI_TEXT.scriptQuizCorrect, lang)} +${
                          currentTwinsQuestion.system === 'kanji' ? 15 : 10
                        } XP`
                      : t(UI_TEXT.scriptQuizWrong, lang)}
                  </span>

                  <button
                    type="button"
                    className="audio-btn"
                    aria-label={t(UI_TEXT.ariaListen, lang)}
                    onClick={handleReplayTwinsAudio}
                  >
                    <Volume2 size={13} aria-hidden="true" />
                    <span>{t(UI_TEXT.listen, lang)}</span>
                  </button>
                </div>

                <p className="feedback-note sp-twins-rule-note">
                  <strong>{t(STUDIO_COPY.twinsKeyRule, lang)}:</strong>{' '}
                  {t(currentTwinsQuestion.group.tip, lang)}
                </p>

                <div
                  className={`sp-twins-compare-grid ${
                    currentTwinsQuestion.group.items.length >= 3
                      ? 'is-triple'
                      : ''
                  }`}
                >
                  {currentTwinsQuestion.group.items.map((twin) => {
                    const isTargetTwin =
                      twin.glyph === currentTwinsQuestion.target.glyph;
                    return (
                      <div
                        key={twin.glyph}
                        className={`sp-twin-compare-card ${
                          isTargetTwin ? 'is-target' : ''
                        }`}
                      >
                        <div className="sp-twin-compare-head">
                          <span className="sp-twin-compare-glyph">
                            {twin.glyph}
                          </span>
                          <div className="sp-twin-compare-meta">
                            <span className="sp-twin-compare-reading">
                              {twin.reading}
                            </span>
                            {twin.meaning && (
                              <span className="sp-twin-compare-meaning">
                                {t(twin.meaning, lang)}
                              </span>
                            )}
                          </div>
                          {isTargetTwin && (
                            <span className="sp-twin-target-chip">
                              {t(STUDIO_COPY.twinsTargetTag, lang)}
                            </span>
                          )}
                          <button
                            type="button"
                            className="sp-twin-mini-audio"
                            aria-label={`${t(UI_TEXT.ariaListen, lang)}: ${twin.glyph}`}
                            onClick={() =>
                              speakJapanese(
                                getTwinSpeechTarget(
                                  currentTwinsQuestion.system,
                                  twin
                                ),
                                {
                                  slow: slowAudio,
                                  enabled: true,
                                  literalKana:
                                    currentTwinsQuestion.system === 'hiragana' ||
                                    currentTwinsQuestion.system === 'katakana',
                                }
                              )
                            }
                          >
                            <Volume2 size={13} aria-hidden="true" />
                          </button>
                        </div>
                        <p className="sp-twin-compare-cue">
                          {t(twin.cue, lang)}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div className="sp-quiz-next-row">
                  {currentTwinsSession.isCorrect && activeTwinScriptId && (
                    <button
                      type="button"
                      className={`sp-master-btn ${
                        masteredSet.has(activeTwinScriptId) ? 'is-mastered' : ''
                      }`}
                      aria-pressed={masteredSet.has(activeTwinScriptId)}
                      aria-label={t(STUDIO_COPY.ariaToggleMastered, lang)}
                      onClick={() => handleToggleMastered(activeTwinScriptId)}
                    >
                      <Check size={13} strokeWidth={2.7} aria-hidden="true" />
                      <span>
                        {masteredSet.has(activeTwinScriptId)
                          ? t(STUDIO_COPY.masteredDone, lang)
                          : t(STUDIO_COPY.markMastered, lang)}
                      </span>
                    </button>
                  )}

                  <button
                    type="button"
                    className={`btn ${
                      currentTwinsSession.isCorrect
                        ? 'btn-success'
                        : 'btn-primary'
                    }`}
                    onClick={handleNextTwinsQuestion}
                  >
                    <span>{t(UI_TEXT.scriptNextQuestion, lang)}</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            <div className="sp-shortcuts-footer" aria-hidden="true">
              {t(STUDIO_COPY.twinsShortcutsHint, lang)}
            </div>
          </div>
        </div>
      )}

      {/* ===================== MODE 4: REAL-WORLD READING DRILLS ===================== */}
      {viewMode === 'reading' &&
        currentReadingQuestion &&
        currentReadingSession && (
          <div className="sp-quiz-shell">
            <div className="sp-quiz-toolbar">
              {system === 'kanji' ? (
                <div
                  className="segmented-control sp-quiz-dir-seg"
                  role="tablist"
                  aria-label={t(UI_TEXT.ariaScriptQuizDir, lang)}
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={readingKanjiDir === 'meaning'}
                    className={`segmented-btn ${
                      readingKanjiDir === 'meaning' ? 'is-active' : ''
                    }`}
                    onClick={() => handleSelectReadingKanjiDir('meaning')}
                  >
                    {t(STUDIO_COPY.readingDirMeaning, lang)}
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={readingKanjiDir === 'reading'}
                    className={`segmented-btn ${
                      readingKanjiDir === 'reading' ? 'is-active' : ''
                    }`}
                    onClick={() => handleSelectReadingKanjiDir('reading')}
                  >
                    {t(STUDIO_COPY.readingDirKana, lang)}
                  </button>
                </div>
              ) : (
                <div className="sp-reading-toolbar-note">
                  <BookOpenText size={14} aria-hidden="true" />
                  <span>{t(STUDIO_COPY.readingAudioHideNote, lang)}</span>
                </div>
              )}

              <div className="sp-quiz-stats">
                <span className="sp-quiz-stat-pill is-streak">
                  <Flame size={13} aria-hidden="true" />
                  <span>{t(UI_TEXT.scriptQuizStreak, lang)}:</span>
                  <strong style={{ fontVariantNumeric: 'tabular-nums' }}>
                    <NumberFlow value={quizStreak} />
                  </strong>
                </span>
                <span className="sp-quiz-stat-pill is-correct">
                  <CheckCircle2 size={13} aria-hidden="true" />
                  <span>{t(UI_TEXT.scriptQuizCorrectCount, lang)}:</span>
                  <strong style={{ fontVariantNumeric: 'tabular-nums' }}>
                    <NumberFlow value={quizCorrectCount} />
                  </strong>
                </span>
              </div>
            </div>

            <div className="sp-quiz-card">
              <div className="sp-quiz-card-head">
                <div className="sp-reading-badges">
                  <span className="context-badge">
                    {t(currentReadingQuestion.target.category, lang)}
                  </span>
                  {currentReadingQuestion.target.chapter && (
                    <span className="sp-badge is-chapter">
                      {chPrefix} {currentReadingQuestion.target.chapter}
                    </span>
                  )}
                  {currentReadingQuestion.target.focusChar && (
                    <span className="sp-badge is-strokes">
                      {t(STUDIO_COPY.readingFocusChar, lang)}:{' '}
                      {currentReadingQuestion.target.focusChar.char}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  className="audio-btn"
                  aria-label={t(UI_TEXT.ariaListen, lang)}
                  onClick={handleReplayReadingAudio}
                >
                  <Volume2 size={14} aria-hidden="true" />
                  <span>{t(UI_TEXT.listen, lang)}</span>
                </button>
              </div>

              <p className="sp-quiz-prompt-label">
                {currentReadingQuestion.system === 'katakana'
                  ? t(STUDIO_COPY.readingPromptKatakana, lang)
                  : currentReadingQuestion.system === 'hiragana'
                    ? t(STUDIO_COPY.readingPromptHiragana, lang)
                    : currentReadingQuestion.direction === 'meaning'
                      ? t(STUDIO_COPY.readingPromptKanjiMeaning, lang)
                      : t(STUDIO_COPY.readingPromptKanjiReading, lang)}
              </p>

              {/* Real-World Word Signboard Display */}
              <div className="sp-quiz-target-stage">
                <div
                  className={`sp-reading-signboard ${
                    currentReadingQuestion.system === 'kanji' ? 'is-kanji' : ''
                  }`}
                >
                  <span className="sp-reading-sign-word">
                    {currentReadingQuestion.system === 'kanji'
                      ? toNaturalKanji(currentReadingQuestion.target.jp.ruby)
                      : currentReadingQuestion.target.jp.kana}
                  </span>
                </div>
              </div>

              {/* 4 Distinct Answer Choices */}
              <div className="sp-quiz-choices">
                {currentReadingQuestion.choices.map((choice, idx) => {
                  const isSelected =
                    currentReadingSession.selectedChoiceId === choice.id;
                  const isTarget =
                    choice.id === currentReadingQuestion.target.id;
                  const stateClass = !readingAnswered
                    ? ''
                    : isTarget
                      ? 'is-correct'
                      : isSelected
                        ? 'is-wrong'
                        : 'is-muted';

                  const isJpChoice =
                    currentReadingQuestion.direction === 'reading';
                  const labelText = isJpChoice
                    ? choice.item.jp.kana
                    : t(choice.item.meaning, lang);

                  return (
                    <button
                      key={choice.id}
                      type="button"
                      disabled={readingAnswered}
                      className={`sp-quiz-choice-btn ${stateClass} ${
                        isJpChoice ? 'is-jp' : ''
                      }`}
                      onClick={() => handlePickReadingChoice(choice.id)}
                    >
                      <span className="sp-choice-kbd" aria-hidden="true">
                        {idx + 1}
                      </span>
                      <span className="sp-choice-label">{labelText}</span>
                    </button>
                  );
                })}
              </div>

              {/* Reading Feedback Reveal */}
              {readingAnswered && (
                <div
                  className={`feedback-banner sp-quiz-feedback ${
                    currentReadingSession.isCorrect ? 'is-correct' : 'is-wrong'
                  }`}
                  role="status"
                >
                  <div className="feedback-header">
                    <span className="feedback-title">
                      {currentReadingSession.isCorrect ? (
                        <CheckCircle2 size={17} aria-hidden="true" />
                      ) : (
                        <XCircle size={17} aria-hidden="true" />
                      )}
                      {currentReadingSession.isCorrect
                        ? `${t(UI_TEXT.scriptQuizCorrect, lang)} +${
                            currentReadingQuestion.system === 'kanji' ? 15 : 10
                          } XP`
                        : t(UI_TEXT.scriptQuizWrong, lang)}
                    </span>

                    <div className="sp-example-actions">
                      <button
                        type="button"
                        className="audio-btn"
                        aria-label={t(UI_TEXT.ariaListen, lang)}
                        onClick={handleReplayReadingAudio}
                      >
                        <Volume2 size={13} aria-hidden="true" />
                        <span>{t(UI_TEXT.listen, lang)}</span>
                      </button>
                      <VoicePracticeButton
                        target={currentReadingQuestion.target.jp}
                        lang={lang}
                        scriptLevel={scriptLevel}
                        slowAudio={slowAudio}
                        compact
                      />
                    </div>
                  </div>

                  <div className="sp-reveal-answer-line">
                    <span className="sp-reveal-big">
                      <JpText
                        phrase={currentReadingQuestion.target.jp}
                        scriptLevel={
                          currentReadingQuestion.system === 'kanji'
                            ? 'furigana'
                            : scriptLevel
                        }
                      />
                    </span>
                    <span className="sp-reveal-reading-chip">
                      {currentReadingQuestion.system === 'katakana'
                        ? currentReadingQuestion.target.jp.romaji
                        : `${currentReadingQuestion.target.jp.kana} · ${currentReadingQuestion.target.jp.romaji}`}
                    </span>
                    <span className="sp-reveal-meaning">
                      {t(currentReadingQuestion.target.meaning, lang)}
                    </span>
                  </div>

                  <p className="feedback-note">
                    <strong>
                      {currentReadingQuestion.target.focusChar
                        ? `${currentReadingQuestion.target.focusChar.char} (${currentReadingQuestion.target.focusChar.romaji}):`
                        : `${t(STUDIO_COPY.readingTipLabel, lang)}:`}
                    </strong>{' '}
                    {t(currentReadingQuestion.target.hint, lang)}
                  </p>

                  <div className="sp-quiz-next-row">
                    <button
                      type="button"
                      className={`btn ${
                        currentReadingSession.isCorrect
                          ? 'btn-success'
                          : 'btn-primary'
                      }`}
                      onClick={handleNextReadingQuestion}
                    >
                      <span>{t(UI_TEXT.scriptNextQuestion, lang)}</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}

              <div className="sp-shortcuts-footer" aria-hidden="true">
                {t(UI_TEXT.scriptShortcutsHint, lang)}
              </div>
            </div>
          </div>
        )}
    </div>
  );
};
