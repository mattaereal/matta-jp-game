import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import NumberFlow from '@number-flow/react';
import {
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Flame,
  Headphones,
  RotateCcw,
  Sparkles,
  Trophy,
  Volume2,
  XCircle,
} from 'lucide-react';
import type {
  BilingualText,
  ChapterId,
  GrammarChallenge,
  GrammarRole,
  Lang,
  ScriptLevel,
  SrsItem,
  VerbGroup,
  VocabItem,
  WordTile,
} from '../types/game';
import { ALL_CHAPTERS_LIST } from '../data/chapters';
import { JpText } from './JpText';
import { VoicePracticeButton } from './VoicePracticeButton';
import { cleanSpeechText, toNaturalKanji } from '../utils/jpText';
import { speakJapanese, stopJapaneseSpeech } from '../utils/speech';
import '../styles/vocabTrainer.css';

export interface VocabTrainerViewProps {
  activeChapter: ChapterId;
  currentChapter: ChapterId;
  lang: Lang;
  scriptLevel: ScriptLevel;
  audioEnabled: boolean;
  slowAudio: boolean;
  srsItems: Record<string, SrsItem>;
  onSaveVocabToSrs: (challenge: GrammarChallenge, wasMistake: boolean) => void;
  onAwardXp: (amount: number) => void;
}

type VocabScope = 'active' | 'up-to-current' | 'book';
type VocabPos = 'verb' | 'adj' | 'noun' | 'expr';
type VocabPosFilter = 'all' | VocabPos;
type VocabDrillMode = 'jp-to-meaning' | 'audio-to-meaning' | 'meaning-to-jp';
type CardOutcome = 'pending' | 'correct' | 'wrong';

interface IndexedVocab {
  item: VocabItem;
  chapter: ChapterId;
  pos: VocabPos;
  srsId: string;
}

interface VocabQuestion {
  id: string;
  target: IndexedVocab;
  choices: IndexedVocab[];
}

interface TrainerRound {
  roundNumber: number;
  questions: VocabQuestion[];
  cursor: number;
  selectedId: string | null;
  isCorrect: boolean | null;
  outcomes: CardOutcome[];
  roundScore: number;
  roundXp: number;
  missed: IndexedVocab[];
  finished: boolean;
  isMissedDrill: boolean;
}

const ROUND_SIZE = 10;
const XP_PER_CORRECT = 10;

const COPY = {
  title: {
    en: 'Vocabulary Trainer',
    es: 'Entrenador de vocabulario',
  },
  subtitle: {
    en: 'Fast 10-word recall drills from Minna no Nihongo I. Missed words auto-save to your SRS Notebook.',
    es: 'Rondas rápidas de 10 palabras de Minna no Nihongo I. Las que falles se guardan solas en tu cuaderno SRS.',
  },
  ariaScopeGroup: {
    en: 'Chapter scope',
    es: 'Alcance de capítulos',
  },
  ariaModeGroup: {
    en: 'Drill mode',
    es: 'Modo de práctica',
  },
  ariaPosGroup: {
    en: 'Word type filter',
    es: 'Filtro por tipo de palabra',
  },
  scopeActive: {
    en: 'Only Ch. {n}',
    es: 'Solo Cap. {n}',
  },
  scopeUpToCurrent: {
    en: 'Up to Ch. {n}',
    es: 'Hasta Cap. {n}',
  },
  scopeBook: {
    en: 'Full Book (1–25)',
    es: 'Libro (1–25)',
  },
  posAll: {
    en: 'All',
    es: 'Todas',
  },
  posVerb: {
    en: 'Verbs',
    es: 'Verbos',
  },
  posAdj: {
    en: 'Adjectives',
    es: 'Adjetivos',
  },
  posNoun: {
    en: 'Nouns',
    es: 'Sustantivos',
  },
  posExpr: {
    en: 'Expressions',
    es: 'Expresiones',
  },
  modeJpToMeaning: {
    en: 'JP → Meaning',
    es: 'JP → Significado',
  },
  modeAudioToMeaning: {
    en: 'Audio → Meaning',
    es: 'Audio → Significado',
  },
  modeMeaningToJp: {
    en: 'Meaning → JP',
    es: 'Significado → JP',
  },
  promptJpToMeaning: {
    en: 'What does this word mean?',
    es: '¿Qué significa esta palabra?',
  },
  promptAudioToMeaning: {
    en: 'Listen and pick the meaning',
    es: 'Escucha y elige el significado',
  },
  promptMeaningToJp: {
    en: 'Pick the matching Japanese word',
    es: 'Elige la palabra en japonés',
  },
  playWord: {
    en: 'Play word',
    es: 'Escuchar palabra',
  },
  tapReplay: {
    en: 'Tap to replay audio',
    es: 'Toca para volver a escuchar',
  },
  audioMutedHint: {
    en: 'Audio is muted — tap to listen',
    es: 'Audio silenciado · toca para escuchar',
  },
  listen: {
    en: 'Listen',
    es: 'Escuchar',
  },
  ariaListen: {
    en: 'Play Japanese pronunciation',
    es: 'Escuchar pronunciación en japonés',
  },
  streak: {
    en: 'Streak',
    es: 'Racha',
  },
  scoreLabel: {
    en: 'Score',
    es: 'Aciertos',
  },
  wordSingular: {
    en: 'word',
    es: 'palabra',
  },
  wordPlural: {
    en: 'words',
    es: 'palabras',
  },
  correctTitle: {
    en: 'Correct!',
    es: '¡Correcto!',
  },
  wrongTitle: {
    en: 'Not quite',
    es: '¡Casi! Revísala',
  },
  savedAutoNote: {
    en: 'Saved to your SRS Notebook for review',
    es: 'Guardada en tu cuaderno SRS para repasar',
  },
  saveToSrs: {
    en: '+ Save to SRS',
    es: '+ Guardar en SRS',
  },
  savedInSrs: {
    en: 'Saved in SRS',
    es: 'En tu cuaderno SRS',
  },
  verbGroupBadge: {
    en: 'Verb Group {g}',
    es: 'Verbo grupo {g}',
  },
  nextWord: {
    en: 'Next word',
    es: 'Siguiente palabra',
  },
  seeSummary: {
    en: 'See summary',
    es: 'Ver resumen',
  },
  shortcutsHint: {
    en: 'Shortcuts: 1–4 choose · R replay audio · Enter next',
    es: 'Atajos: 1–4 elegir · R escuchar · Enter siguiente',
  },
  summaryTitle: {
    en: 'Round complete!',
    es: '¡Ronda completada!',
  },
  summaryPerfect: {
    en: 'Flawless recall! Every single word clicked.',
    es: '¡Memoria impecable! Acertaste todas las palabras.',
  },
  summaryGreat: {
    en: 'Great momentum! Your vocabulary is locking in.',
    es: '¡Muy buen ritmo! El vocabulario se te está fijando.',
  },
  summarySolid: {
    en: 'Solid warm-up! Review the missed words below and go again.',
    es: '¡Buen avance! Repasa abajo las palabras que fallaste y prueba otra ronda.',
  },
  summaryKeepGoing: {
    en: 'Good practice! Every missed word is now saved in your SRS Notebook.',
    es: '¡Buena práctica! Cada palabra que fallaste ya quedó guardada en tu cuaderno SRS.',
  },
  statScore: {
    en: 'Score',
    es: 'Puntaje',
  },
  statAccuracy: {
    en: 'Accuracy',
    es: 'Precisión',
  },
  statRoundXp: {
    en: 'Round XP',
    es: 'XP de la ronda',
  },
  missedHeading: {
    en: 'Missed words ({n})',
    es: 'Palabras para repasar ({n})',
  },
  missedInSrsTag: {
    en: 'In SRS',
    es: 'En SRS',
  },
  zeroMissesNote: {
    en: 'Zero misses this round — nothing had to be added to your SRS queue.',
    es: 'Cero errores en esta ronda: no hizo falta sumar palabras al repaso.',
  },
  anotherRound10: {
    en: 'Another round of 10',
    es: 'Otra ronda de 10',
  },
  anotherRoundN: {
    en: 'Another round ({n})',
    es: 'Otra ronda ({n})',
  },
  drillMissedBtn: {
    en: 'Drill missed words ({n})',
    es: 'Repasar errores ({n})',
  },
  emptyTitle: {
    en: 'No {pos} in this filter',
    es: 'No hay {pos} en este filtro',
  },
  emptyBodyActive: {
    en: 'Ch. {ch} does not list any {pos}. Try practicing {pos} across the full book or show all words in this chapter.',
    es: 'El Cap. {ch} no incluye {pos} en su lista. Puedes practicar {pos} de todo el libro o ver todas las palabras de este capítulo.',
  },
  emptyBodyUpTo: {
    en: 'Chapters 1–{ch} do not list any {pos} yet. Expand to the full book or switch to all word types.',
    es: 'Los capítulos 1–{ch} todavía no incluyen {pos}. Puedes abrir todo el libro o elegir todos los tipos.',
  },
  emptyActionBook: {
    en: 'Practice in Full Book ({n})',
    es: 'Practicar en el libro ({n})',
  },
  emptyActionAll: {
    en: 'Show all words ({n})',
    es: 'Ver todas las palabras ({n})',
  },
} as const;

function tr(text: BilingualText, lang: Lang): string {
  return text[lang];
}

function classifyVocabPos(item: VocabItem): VocabPos {
  if (item.verbGroup || /\bverb\b/i.test(item.tag.en)) {
    return 'verb';
  }
  if (/adj/i.test(item.tag.en)) {
    return 'adj';
  }
  if (
    /noun|place|time|food|body|family|counter|position|transport|pronoun/i.test(
      item.tag.en
    )
  ) {
    return 'noun';
  }
  return 'expr';
}

function mapPosToGrammarRole(pos: VocabPos): GrammarRole {
  if (pos === 'verb') return 'verb';
  if (pos === 'adj') return 'adj';
  if (pos === 'noun') return 'noun';
  return 'expr';
}

function makeVocabSrsId(wordId: string, chapter: ChapterId): string {
  return `vocab-ch${chapter}-${wordId}`;
}

/** Master indexed catalog of all MNN vocabulary across Chapters 1–25 */
const ALL_INDEXED_VOCAB: readonly IndexedVocab[] = ALL_CHAPTERS_LIST.flatMap(
  (ch) =>
    ch.vocabList.map((item) => ({
      item,
      chapter: ch.id,
      pos: classifyVocabPos(item),
      srsId: makeVocabSrsId(item.id, ch.id),
    }))
);

function shuffleArray<T>(items: readonly T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function normalizeTextKey(raw: string): string {
  return raw.trim().toLowerCase().replace(/\s+/g, ' ');
}

function extractMeaningGlosses(raw: string): string[] {
  const withoutParens = raw.replace(/\([^)]*\)/g, ' ');
  return withoutParens
    .split('/')
    .map((part) => normalizeTextKey(part))
    .filter((part) => part.length > 0);
}

/**
 * Picks 3 strictly deduplicated distractor entries for a target word.
 * Preference order:
 * 1. Same POS in current scope pool
 * 2. Same POS across the full book
 * 3. Any POS in current scope pool
 * 4. Any POS across the full book
 */
function pickDistractors(
  target: IndexedVocab,
  scopedPool: readonly IndexedVocab[],
  count = 3
): IndexedVocab[] {
  const seenIds = new Set<string>([target.item.id]);
  const seenKana = new Set<string>([cleanSpeechText(target.item.jp.kana)]);
  const seenKanji = new Set<string>([toNaturalKanji(target.item.jp.ruby)]);
  const seenRomaji = new Set<string>([normalizeTextKey(target.item.jp.romaji)]);
  const seenEn = new Set<string>([normalizeTextKey(target.item.meaning.en)]);
  const seenEs = new Set<string>([normalizeTextKey(target.item.meaning.es)]);
  const seenGlossEn = new Set<string>(
    extractMeaningGlosses(target.item.meaning.en)
  );
  const seenGlossEs = new Set<string>(
    extractMeaningGlosses(target.item.meaning.es)
  );

  const chosen: IndexedVocab[] = [];

  const tryPickFrom = (
    candidates: readonly IndexedVocab[],
    checkGlossOverlap: boolean
  ) => {
    for (const cand of shuffleArray(candidates)) {
      if (chosen.length >= count) break;
      if (seenIds.has(cand.item.id)) continue;

      const kanaKey = cleanSpeechText(cand.item.jp.kana);
      const kanjiKey = toNaturalKanji(cand.item.jp.ruby);
      const romajiKey = normalizeTextKey(cand.item.jp.romaji);
      const enKey = normalizeTextKey(cand.item.meaning.en);
      const esKey = normalizeTextKey(cand.item.meaning.es);

      if (
        (kanaKey && seenKana.has(kanaKey)) ||
        (kanjiKey && seenKanji.has(kanjiKey)) ||
        (romajiKey && seenRomaji.has(romajiKey)) ||
        seenEn.has(enKey) ||
        seenEs.has(esKey)
      ) {
        continue;
      }

      const candGlossEn = extractMeaningGlosses(cand.item.meaning.en);
      const candGlossEs = extractMeaningGlosses(cand.item.meaning.es);

      if (checkGlossOverlap) {
        const overlapsEn = candGlossEn.some((g) => seenGlossEn.has(g));
        const overlapsEs = candGlossEs.some((g) => seenGlossEs.has(g));
        if (overlapsEn || overlapsEs) continue;
      }

      seenIds.add(cand.item.id);
      if (kanaKey) seenKana.add(kanaKey);
      if (kanjiKey) seenKanji.add(kanjiKey);
      if (romajiKey) seenRomaji.add(romajiKey);
      seenEn.add(enKey);
      seenEs.add(esKey);
      for (const g of candGlossEn) seenGlossEn.add(g);
      for (const g of candGlossEs) seenGlossEs.add(g);
      chosen.push(cand);
    }
  };

  const scopedSamePos = scopedPool.filter((e) => e.pos === target.pos);
  const bookSamePos = ALL_INDEXED_VOCAB.filter((e) => e.pos === target.pos);

  // Strict pass: avoid even partial slash-gloss overlaps (e.g. "to push / press" vs "to push / press (a button)")
  tryPickFrom(scopedSamePos, true);
  if (chosen.length < count) tryPickFrom(bookSamePos, true);
  if (chosen.length < count) tryPickFrom(scopedPool, true);
  if (chosen.length < count) tryPickFrom(ALL_INDEXED_VOCAB, true);

  // Fallback pass: relax partial gloss overlap while keeping exact JP & exact meaning unique
  if (chosen.length < count) tryPickFrom(bookSamePos, false);
  if (chosen.length < count) tryPickFrom(ALL_INDEXED_VOCAB, false);

  return chosen;
}

function buildVocabGrammarNote(
  word: VocabItem,
  chapter: ChapterId
): BilingualText {
  if (word.verbGroup === 'I') {
    return {
      en: `Verb Group I (godan) · Chapter ${chapter} MNN vocabulary.`,
      es: `Verbo del grupo I (godan) · Vocabulario del Cap. ${chapter} de MNN.`,
    };
  }
  if (word.verbGroup === 'II') {
    return {
      en: `Verb Group II (ichidan) · Chapter ${chapter} MNN vocabulary.`,
      es: `Verbo del grupo II (ichidan) · Vocabulario del Cap. ${chapter} de MNN.`,
    };
  }
  if (word.verbGroup === 'III') {
    return {
      en: `Verb Group III (irregular) · Chapter ${chapter} MNN vocabulary.`,
      es: `Verbo del grupo III (irregular) · Vocabulario del Cap. ${chapter} de MNN.`,
    };
  }
  return {
    en: `${word.tag.en} · Chapter ${chapter} MNN vocabulary.`,
    es: `${word.tag.es} · Vocabulario del Cap. ${chapter} de MNN.`,
  };
}

/**
 * Converts an MNN VocabItem + chapter into a Pocket Notebook SRS GrammarChallenge
 * (complete with 4 distinct word tiles so NotebookView's active-recall runner can drill it too).
 */
function vocabToChallenge(
  word: VocabItem,
  chapter: ChapterId,
  distractors?: readonly IndexedVocab[]
): GrammarChallenge {
  const pos = classifyVocabPos(word);
  const targetEntry: IndexedVocab = {
    item: word,
    chapter,
    pos,
    srsId: makeVocabSrsId(word.id, chapter),
  };

  const resolvedDistractors =
    distractors && distractors.length > 0
      ? distractors.filter((d) => d.item.id !== word.id).slice(0, 3)
      : pickDistractors(
          targetEntry,
          ALL_INDEXED_VOCAB.filter((e) => e.chapter === chapter),
          3
        );

  const tiles: WordTile[] = [
    {
      id: 'v-target',
      jp: word.jp,
      role: mapPosToGrammarRole(pos),
    },
    ...resolvedDistractors.map((dist, idx) => ({
      id: `v-dist-${idx}`,
      jp: dist.item.jp,
      role: mapPosToGrammarRole(dist.pos),
    })),
  ];

  return {
    id: targetEntry.srsId,
    chapter,
    grammarTag: {
      en: `Ch. ${chapter} · ${word.tag.en}`,
      es: `Cap. ${chapter} · ${word.tag.es}`,
    },
    prompt: word.meaning,
    tiles,
    acceptedTileSequences: [['v-target']],
    solution: word.jp,
    grammarNote: buildVocabGrammarNote(word, chapter),
  };
}

function getScopedPool(
  scope: VocabScope,
  activeChapter: ChapterId,
  currentChapter: ChapterId
): IndexedVocab[] {
  if (scope === 'active') {
    return ALL_INDEXED_VOCAB.filter((e) => e.chapter === activeChapter);
  }
  if (scope === 'up-to-current') {
    return ALL_INDEXED_VOCAB.filter((e) => e.chapter <= currentChapter);
  }
  return [...ALL_INDEXED_VOCAB];
}

function buildRound(
  filteredPool: readonly IndexedVocab[],
  scopedPool: readonly IndexedVocab[],
  roundNumber: number,
  options?: {
    recentIds?: ReadonlySet<string>;
    isMissedDrill?: boolean;
  }
): TrainerRound {
  if (filteredPool.length === 0) {
    return {
      roundNumber,
      questions: [],
      cursor: 0,
      selectedId: null,
      isCorrect: null,
      outcomes: [],
      roundScore: 0,
      roundXp: 0,
      missed: [],
      finished: false,
      isMissedDrill: Boolean(options?.isMissedDrill),
    };
  }

  const targetCount = options?.isMissedDrill
    ? filteredPool.length
    : Math.min(ROUND_SIZE, filteredPool.length);

  const recentIds = options?.recentIds;
  let pickedTargets: IndexedVocab[];

  if (recentIds && recentIds.size > 0 && filteredPool.length > targetCount) {
    const unseen = shuffleArray(
      filteredPool.filter((e) => !recentIds.has(e.item.id))
    );
    const seen = shuffleArray(
      filteredPool.filter((e) => recentIds.has(e.item.id))
    );
    pickedTargets = [...unseen, ...seen].slice(0, targetCount);
  } else {
    pickedTargets = shuffleArray(filteredPool).slice(0, targetCount);
  }

  const questions: VocabQuestion[] = pickedTargets.map((target, idx) => {
    const distractors = pickDistractors(target, scopedPool, 3);
    const choices = shuffleArray([target, ...distractors]);
    return {
      id: `r${roundNumber}-q${idx}-${target.srsId}`,
      target,
      choices,
    };
  });

  return {
    roundNumber,
    questions,
    cursor: 0,
    selectedId: null,
    isCorrect: null,
    outcomes: questions.map(() => 'pending'),
    roundScore: 0,
    roundXp: 0,
    missed: [],
    finished: false,
    isMissedDrill: Boolean(options?.isMissedDrill),
  };
}

function getVerbGroupClass(group: VerbGroup): string {
  if (group === 'II') return 'is-group-2';
  if (group === 'III') return 'is-group-3';
  return '';
}

function getPosLabel(pos: VocabPosFilter, lang: Lang): string {
  switch (pos) {
    case 'verb':
      return tr(COPY.posVerb, lang);
    case 'adj':
      return tr(COPY.posAdj, lang);
    case 'noun':
      return tr(COPY.posNoun, lang);
    case 'expr':
      return tr(COPY.posExpr, lang);
    default:
      return tr(COPY.posAll, lang);
  }
}

export const VocabTrainerView: React.FC<VocabTrainerViewProps> = ({
  activeChapter,
  currentChapter,
  lang,
  scriptLevel,
  audioEnabled,
  slowAudio,
  srsItems,
  onSaveVocabToSrs,
  onAwardXp,
}) => {
  const [scope, setScope] = useState<VocabScope>('active');
  const [posFilter, setPosFilter] = useState<VocabPosFilter>('all');
  const [drillMode, setDrillMode] = useState<VocabDrillMode>('jp-to-meaning');
  const [streak, setStreak] = useState(0);
  const [voiceSlot, setVoiceSlot] = useState<HTMLDivElement | null>(null);

  // Track recently seen word IDs in the active filter so consecutive "Otra ronda" clicks prefer fresh words
  const recentIdsRef = useRef<Set<string>>(new Set());
  const lastAutoSpokenRef = useRef<string | null>(null);

  const scopedPool = useMemo(
    () => getScopedPool(scope, activeChapter, currentChapter),
    [scope, activeChapter, currentChapter]
  );

  const posCounts = useMemo(() => {
    const counts: Record<VocabPosFilter, number> = {
      all: scopedPool.length,
      verb: 0,
      adj: 0,
      noun: 0,
      expr: 0,
    };
    for (const entry of scopedPool) {
      counts[entry.pos] += 1;
    }
    return counts;
  }, [scopedPool]);

  const bookPosCount = useMemo(() => {
    if (posFilter === 'all') return ALL_INDEXED_VOCAB.length;
    return ALL_INDEXED_VOCAB.filter((e) => e.pos === posFilter).length;
  }, [posFilter]);

  const filteredPool = useMemo(() => {
    if (posFilter === 'all') return scopedPool;
    return scopedPool.filter((e) => e.pos === posFilter);
  }, [scopedPool, posFilter]);

  const [round, setRound] = useState<TrainerRound>(() => {
    const initialScoped = getScopedPool('active', activeChapter, currentChapter);
    return buildRound(initialScoped, initialScoped, 1);
  });

  // Sync round when external activeChapter / currentChapter props change for the active scope
  const relevantChapterProp =
    scope === 'active'
      ? activeChapter
      : scope === 'up-to-current'
        ? currentChapter
        : 0;
  const [trackedChapterProp, setTrackedChapterProp] =
    useState<number>(relevantChapterProp);
  if (relevantChapterProp !== trackedChapterProp) {
    setTrackedChapterProp(relevantChapterProp);
    setRound((prev) =>
      buildRound(filteredPool, scopedPool, prev.roundNumber + 1)
    );
  }

  const currentQuestion: VocabQuestion | null =
    !round.finished && round.questions.length > 0
      ? (round.questions[round.cursor] ?? null)
      : null;

  const isAnswered = round.selectedId !== null;
  const chPrefix = lang === 'es' ? 'Cap.' : 'Ch.';

  const startFreshRound = useCallback(
    (
      nextScope: VocabScope,
      nextPos: VocabPosFilter,
      options?: { preserveRecent?: boolean }
    ) => {
      stopJapaneseSpeech();
      lastAutoSpokenRef.current = null;
      const nextScoped = getScopedPool(
        nextScope,
        activeChapter,
        currentChapter
      );
      const nextFiltered =
        nextPos === 'all'
          ? nextScoped
          : nextScoped.filter((e) => e.pos === nextPos);

      if (!options?.preserveRecent) {
        recentIdsRef.current.clear();
      } else if (recentIdsRef.current.size >= nextFiltered.length) {
        recentIdsRef.current.clear();
      }

      setRound((prev) => {
        const next = buildRound(
          nextFiltered,
          nextScoped,
          prev.roundNumber + 1,
          {
            recentIds: options?.preserveRecent
              ? recentIdsRef.current
              : undefined,
          }
        );
        for (const q of next.questions) {
          recentIdsRef.current.add(q.target.item.id);
        }
        return next;
      });
    },
    [activeChapter, currentChapter]
  );

  const handleSelectScope = (nextScope: VocabScope) => {
    if (nextScope === scope) return;
    setScope(nextScope);
    const nextTracked =
      nextScope === 'active'
        ? activeChapter
        : nextScope === 'up-to-current'
          ? currentChapter
          : 0;
    setTrackedChapterProp(nextTracked);
    startFreshRound(nextScope, posFilter);
  };

  const handleSelectPos = (nextPos: VocabPosFilter) => {
    if (nextPos === posFilter) return;
    setPosFilter(nextPos);
    startFreshRound(scope, nextPos);
  };

  const handleSelectDrillMode = (nextMode: VocabDrillMode) => {
    if (nextMode === drillMode) return;
    setDrillMode(nextMode);
    startFreshRound(scope, posFilter);
  };

  const handleAnotherRound = useCallback(() => {
    startFreshRound(scope, posFilter, { preserveRecent: true });
  }, [scope, posFilter, startFreshRound]);

  const handleDrillMissed = useCallback(() => {
    if (round.missed.length === 0) return;
    stopJapaneseSpeech();
    lastAutoSpokenRef.current = null;
    const missedSnapshot = [...round.missed];
    setRound((prev) =>
      buildRound(missedSnapshot, scopedPool, prev.roundNumber + 1, {
        isMissedDrill: true,
      })
    );
  }, [round.missed, scopedPool]);

  const handlePlayCurrentAudio = useCallback(() => {
    if (!currentQuestion) return;
    speakJapanese(currentQuestion.target.item.jp, {
      slow: slowAudio,
      enabled: true,
    });
  }, [currentQuestion, slowAudio]);

  // Auto-play target word in Audio → Meaning mode when audioEnabled is true
  useEffect(() => {
    if (
      drillMode !== 'audio-to-meaning' ||
      !audioEnabled ||
      !currentQuestion ||
      isAnswered ||
      round.finished
    ) {
      return;
    }
    const autoKey = `${drillMode}:${currentQuestion.id}`;
    if (lastAutoSpokenRef.current === autoKey) return;
    lastAutoSpokenRef.current = autoKey;

    speakJapanese(currentQuestion.target.item.jp, {
      slow: slowAudio,
      enabled: true,
      delayMs: 320,
    });
  }, [
    drillMode,
    audioEnabled,
    currentQuestion,
    isAnswered,
    round.finished,
    slowAudio,
  ]);

  const handlePickChoice = useCallback(
    (choiceId: string) => {
      if (!currentQuestion || isAnswered) return;

      const isRight = choiceId === currentQuestion.target.item.id;
      const targetEntry = currentQuestion.target;
      const distractors = currentQuestion.choices.filter(
        (c) => c.item.id !== targetEntry.item.id
      );

      setRound((prev) => {
        const nextOutcomes = [...prev.outcomes];
        nextOutcomes[prev.cursor] = isRight ? 'correct' : 'wrong';
        const alreadyInMissed = prev.missed.some(
          (m) => m.item.id === targetEntry.item.id
        );
        return {
          ...prev,
          selectedId: choiceId,
          isCorrect: isRight,
          outcomes: nextOutcomes,
          roundScore: isRight ? prev.roundScore + 1 : prev.roundScore,
          roundXp: isRight ? prev.roundXp + XP_PER_CORRECT : prev.roundXp,
          missed:
            !isRight && !alreadyInMissed
              ? [...prev.missed, targetEntry]
              : prev.missed,
        };
      });

      if (isRight) {
        setStreak((prev) => prev + 1);
        onAwardXp(XP_PER_CORRECT);
      } else {
        setStreak(0);
        // Automatically bookmark missed words into Pocket Notebook SRS
        onSaveVocabToSrs(
          vocabToChallenge(targetEntry.item, targetEntry.chapter, distractors),
          true
        );
      }

      if (audioEnabled) {
        speakJapanese(targetEntry.item.jp, {
          slow: slowAudio,
          enabled: true,
        });
      }
    },
    [
      currentQuestion,
      isAnswered,
      onAwardXp,
      onSaveVocabToSrs,
      audioEnabled,
      slowAudio,
    ]
  );

  const handleNextCard = useCallback(() => {
    if (!currentQuestion || !isAnswered) return;
    stopJapaneseSpeech();

    setRound((prev) => {
      const nextCursor = prev.cursor + 1;
      if (nextCursor >= prev.questions.length) {
        return {
          ...prev,
          finished: true,
          selectedId: null,
          isCorrect: null,
        };
      }
      return {
        ...prev,
        cursor: nextCursor,
        selectedId: null,
        isCorrect: null,
      };
    });
  }, [currentQuestion, isAnswered]);

  const handleToggleManualSrs = useCallback(() => {
    if (!currentQuestion) return;
    const targetEntry = currentQuestion.target;
    const distractors = currentQuestion.choices.filter(
      (c) => c.item.id !== targetEntry.item.id
    );
    onSaveVocabToSrs(
      vocabToChallenge(targetEntry.item, targetEntry.chapter, distractors),
      false
    );
  }, [currentQuestion, onSaveVocabToSrs]);

  // Stop speech cleanly on unmount (e.g. switching back to List tab or leaving Notebook)
  useEffect(() => {
    return () => {
      stopJapaneseSpeech();
    };
  }, []);

  // Keyboard shortcuts: 1-4 answer, R replay audio, Enter next / another round
  useEffect(() => {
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

      if (round.finished) {
        if (event.key === 'Enter' && !isInteractiveFocus) {
          event.preventDefault();
          handleAnotherRound();
        }
        return;
      }

      if (!currentQuestion) return;

      if (event.key === 'r' || event.key === 'R') {
        // Don't spoil Meaning → JP before the learner answers
        if (drillMode === 'meaning-to-jp' && !isAnswered) {
          return;
        }
        event.preventDefault();
        handlePlayCurrentAudio();
        return;
      }

      if (!isAnswered && ['1', '2', '3', '4'].includes(event.key)) {
        const idx = Number(event.key) - 1;
        const choice = currentQuestion.choices[idx];
        if (choice) {
          event.preventDefault();
          handlePickChoice(choice.item.id);
        }
        return;
      }

      if (isAnswered && event.key === 'Enter' && !isInteractiveFocus) {
        event.preventDefault();
        handleNextCard();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [
    round.finished,
    currentQuestion,
    drillMode,
    isAnswered,
    handleAnotherRound,
    handlePlayCurrentAudio,
    handlePickChoice,
    handleNextCard,
  ]);

  const totalCards = round.questions.length;
  const accuracyPct =
    totalCards > 0 ? Math.round((round.roundScore / totalCards) * 100) : 0;

  const isCurrentTargetSaved = currentQuestion
    ? Boolean(srsItems[currentQuestion.target.srsId])
    : false;

  const summaryMessage =
    accuracyPct === 100
      ? tr(COPY.summaryPerfect, lang)
      : accuracyPct >= 80
        ? tr(COPY.summaryGreat, lang)
        : accuracyPct >= 50
          ? tr(COPY.summarySolid, lang)
          : tr(COPY.summaryKeepGoing, lang);

  const nextRoundSize = Math.min(ROUND_SIZE, filteredPool.length);
  const anotherRoundLabel =
    nextRoundSize >= ROUND_SIZE
      ? tr(COPY.anotherRound10, lang)
      : tr(COPY.anotherRoundN, lang).replace('{n}', String(nextRoundSize));

  const posFilters: readonly { id: VocabPosFilter; label: string }[] = [
    { id: 'all', label: tr(COPY.posAll, lang) },
    { id: 'verb', label: tr(COPY.posVerb, lang) },
    { id: 'adj', label: tr(COPY.posAdj, lang) },
    { id: 'noun', label: tr(COPY.posNoun, lang) },
    { id: 'expr', label: tr(COPY.posExpr, lang) },
  ];

  const isJpChoices = drillMode === 'meaning-to-jp';
  const canShowHeaderAudio =
    drillMode === 'jp-to-meaning' ||
    (drillMode === 'meaning-to-jp' && isAnswered);

  return (
    <div className="vt-root" id="vocab-trainer-view">
      {/* Header + Live Stats */}
      <div className="vt-header">
        <div className="vt-title-wrap">
          <div className="vt-title-row">
            <h3 className="vt-title">{tr(COPY.title, lang)}</h3>
            <span className="vt-pool-pill">
              {filteredPool.length}{' '}
              {filteredPool.length === 1
                ? tr(COPY.wordSingular, lang)
                : tr(COPY.wordPlural, lang)}
            </span>
          </div>
          <p className="vt-subtitle">{tr(COPY.subtitle, lang)}</p>
        </div>

        <div className="vt-stats-row" aria-live="polite">
          <span
            className="vt-stat-pill is-streak"
            aria-label={`${tr(COPY.streak, lang)}: ${streak}`}
          >
            <Flame size={13} aria-hidden="true" />
            <strong>
              <NumberFlow value={streak} />
            </strong>
          </span>
          <span
            className="vt-stat-pill is-score"
            aria-label={`${tr(COPY.scoreLabel, lang)}: ${round.roundScore}`}
          >
            <CheckCircle2 size={13} aria-hidden="true" />
            <strong>
              <NumberFlow value={round.roundScore} />
            </strong>
          </span>
        </div>
      </div>

      {/* Compact Pool Filtering Controls (Swipeable on 375px Mobile) */}
      <div className="vt-controls">
        <div className="vt-controls-top">
          {/* Chapter Scope */}
          <div className="vt-seg-scroll">
            <div
              className="vt-scope-seg"
              role="tablist"
              aria-label={tr(COPY.ariaScopeGroup, lang)}
            >
              <button
                id="vt-scope-active"
                type="button"
                role="tab"
                aria-selected={scope === 'active'}
                className={`vt-seg-btn ${scope === 'active' ? 'is-active' : ''}`}
                onClick={() => handleSelectScope('active')}
              >
                {tr(COPY.scopeActive, lang).replace(
                  '{n}',
                  String(activeChapter)
                )}
              </button>
              <button
                id="vt-scope-current"
                type="button"
                role="tab"
                aria-selected={scope === 'up-to-current'}
                className={`vt-seg-btn ${scope === 'up-to-current' ? 'is-active' : ''}`}
                onClick={() => handleSelectScope('up-to-current')}
              >
                {tr(COPY.scopeUpToCurrent, lang).replace(
                  '{n}',
                  String(currentChapter)
                )}
              </button>
              <button
                id="vt-scope-book"
                type="button"
                role="tab"
                aria-selected={scope === 'book'}
                className={`vt-seg-btn ${scope === 'book' ? 'is-active' : ''}`}
                onClick={() => handleSelectScope('book')}
              >
                {tr(COPY.scopeBook, lang)}
              </button>
            </div>
          </div>

          {/* Drill Mode Switch */}
          <div className="vt-seg-scroll">
            <div
              className="vt-mode-seg"
              role="tablist"
              aria-label={tr(COPY.ariaModeGroup, lang)}
            >
              <button
                id="vt-mode-jp-meaning"
                type="button"
                role="tab"
                aria-selected={drillMode === 'jp-to-meaning'}
                className={`vt-seg-btn ${drillMode === 'jp-to-meaning' ? 'is-active' : ''}`}
                onClick={() => handleSelectDrillMode('jp-to-meaning')}
              >
                {tr(COPY.modeJpToMeaning, lang)}
              </button>
              <button
                id="vt-mode-audio-meaning"
                type="button"
                role="tab"
                aria-selected={drillMode === 'audio-to-meaning'}
                className={`vt-seg-btn ${drillMode === 'audio-to-meaning' ? 'is-active' : ''}`}
                onClick={() => handleSelectDrillMode('audio-to-meaning')}
              >
                <Headphones size={12} aria-hidden="true" />
                <span>{tr(COPY.modeAudioToMeaning, lang)}</span>
              </button>
              <button
                id="vt-mode-meaning-jp"
                type="button"
                role="tab"
                aria-selected={drillMode === 'meaning-to-jp'}
                className={`vt-seg-btn ${drillMode === 'meaning-to-jp' ? 'is-active' : ''}`}
                onClick={() => handleSelectDrillMode('meaning-to-jp')}
              >
                {tr(COPY.modeMeaningToJp, lang)}
              </button>
            </div>
          </div>
        </div>

        {/* Word Type (POS) Filter Pills */}
        <div
          className="vt-pos-strip"
          role="group"
          aria-label={tr(COPY.ariaPosGroup, lang)}
        >
          {posFilters.map((pill) => {
            const count = posCounts[pill.id];
            const active = posFilter === pill.id;
            return (
              <button
                key={pill.id}
                id={`vt-pos-${pill.id}`}
                type="button"
                aria-pressed={active}
                className={`vt-pos-pill ${active ? 'is-active' : ''} ${
                  count === 0 ? 'is-empty' : ''
                }`}
                onClick={() => handleSelectPos(pill.id)}
              >
                <span>{pill.label}</span>
                <span className="vt-pos-count">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Empty Filter Recovery Card (never dead-ends if e.g. Ch. 1 + Verbs has 0 items) */}
      {totalCards === 0 && (
        <div className="vt-empty-card" role="status">
          <h4 className="vt-empty-title">
            {tr(COPY.emptyTitle, lang).replace(
              '{pos}',
              getPosLabel(posFilter, lang).toLowerCase()
            )}
          </h4>
          <p className="vt-empty-body">
            {(scope === 'active'
              ? tr(COPY.emptyBodyActive, lang)
              : tr(COPY.emptyBodyUpTo, lang)
            )
              .replace(
                '{ch}',
                String(scope === 'active' ? activeChapter : currentChapter)
              )
              .replace(/\{pos\}/g, getPosLabel(posFilter, lang).toLowerCase())}
          </p>
          <div className="vt-empty-actions">
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => handleSelectScope('book')}
            >
              {tr(COPY.emptyActionBook, lang).replace(
                '{n}',
                String(bookPosCount)
              )}
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => handleSelectPos('all')}
            >
              {tr(COPY.emptyActionAll, lang).replace(
                '{n}',
                String(scopedPool.length)
              )}
            </button>
          </div>
        </div>
      )}

      {/* Segmented Round Progress Bar */}
      {totalCards > 0 && (
        <div className="vt-progress-row">
          <div
            className="vt-progress-track"
            style={{
              gridTemplateColumns: `repeat(${totalCards}, minmax(0, 1fr))`,
            }}
            aria-hidden="true"
          >
            {round.outcomes.map((outcome, idx) => {
              const isCurrent = !round.finished && idx === round.cursor;
              const segClass =
                outcome === 'correct'
                  ? 'is-correct'
                  : outcome === 'wrong'
                    ? 'is-wrong'
                    : isCurrent
                      ? 'is-current'
                      : '';
              return (
                <span key={idx} className={`vt-progress-seg ${segClass}`} />
              );
            })}
          </div>
          <span className="vt-progress-label">
            {round.finished ? totalCards : round.cursor + 1} / {totalCards}
          </span>
        </div>
      )}

      {/* Active Quiz Card */}
      {currentQuestion && !round.finished && (
        <div className="vt-card">
          <div className="vt-card-head">
            <div className="vt-card-meta">
              <span className="context-badge">
                {chPrefix} {currentQuestion.target.chapter}
              </span>
            </div>

            {canShowHeaderAudio && (
              <button
                type="button"
                className="audio-btn"
                aria-label={tr(COPY.ariaListen, lang)}
                onClick={handlePlayCurrentAudio}
              >
                <Volume2 size={14} aria-hidden="true" />
                <span>{tr(COPY.listen, lang)}</span>
              </button>
            )}
          </div>

          <p className="vt-prompt-label">
            {drillMode === 'jp-to-meaning'
              ? tr(COPY.promptJpToMeaning, lang)
              : drillMode === 'audio-to-meaning'
                ? tr(COPY.promptAudioToMeaning, lang)
                : tr(COPY.promptMeaningToJp, lang)}
          </p>

          {/* Prompt Target Stage */}
          <div className="vt-target-stage">
            {drillMode === 'jp-to-meaning' && (
              <div className="vt-target-jp-box">
                <div className="vt-target-jp-word">
                  <JpText
                    phrase={currentQuestion.target.item.jp}
                    scriptLevel={scriptLevel}
                    interactiveKanji={isAnswered}
                  />
                </div>
              </div>
            )}

            {drillMode === 'audio-to-meaning' &&
              (!isAnswered ? (
                <button
                  id="vt-audio-hero-btn"
                  type="button"
                  className="vt-audio-hero"
                  aria-label={tr(COPY.ariaListen, lang)}
                  onClick={handlePlayCurrentAudio}
                >
                  <span className="vt-audio-hero-top">
                    <span className="vt-audio-hero-icon" aria-hidden="true">
                      <Volume2 size={20} />
                    </span>
                    <span className="vt-audio-hero-title">
                      {tr(COPY.playWord, lang)}
                    </span>
                  </span>
                  <span className="vt-audio-hero-hint">
                    {audioEnabled
                      ? tr(COPY.tapReplay, lang)
                      : tr(COPY.audioMutedHint, lang)}
                  </span>
                </button>
              ) : (
                <div className="vt-audio-revealed">
                  <div className="vt-target-jp-word">
                    <JpText
                      phrase={currentQuestion.target.item.jp}
                      scriptLevel={scriptLevel}
                    />
                  </div>
                  <div className="vt-audio-revealed-meta">
                    {currentQuestion.target.item.verbGroup ? (
                      <span
                        className={`bridge-group-badge ${getVerbGroupClass(
                          currentQuestion.target.item.verbGroup
                        )}`}
                      >
                        {tr(COPY.verbGroupBadge, lang).replace(
                          '{g}',
                          currentQuestion.target.item.verbGroup
                        )}
                      </span>
                    ) : (
                      <span className="vt-pos-chip">
                        {tr(currentQuestion.target.item.tag, lang)}
                      </span>
                    )}
                  </div>
                </div>
              ))}

            {drillMode === 'meaning-to-jp' && (
              <div className="vt-target-meaning-box">
                <span className="vt-target-meaning-text">
                  {tr(currentQuestion.target.item.meaning, lang)}
                </span>
              </div>
            )}
          </div>

          {/* 4 Strictly Deduplicated Choices */}
          <div className="vt-choices-grid">
            {currentQuestion.choices.map((choice, idx) => {
              const isSelected = round.selectedId === choice.item.id;
              const isTarget =
                choice.item.id === currentQuestion.target.item.id;
              const stateClass = !isAnswered
                ? ''
                : isTarget
                  ? 'is-correct'
                  : isSelected
                    ? 'is-wrong'
                    : 'is-muted';

              return (
                <button
                  key={choice.srsId}
                  type="button"
                  disabled={isAnswered}
                  className={`vt-choice-btn ${stateClass} ${
                    isJpChoices ? 'is-jp' : ''
                  }`}
                  onClick={() => handlePickChoice(choice.item.id)}
                >
                  <span className="vt-choice-kbd" aria-hidden="true">
                    {idx + 1}
                  </span>
                  <span className="vt-choice-label">
                    {isJpChoices ? (
                      <JpText
                        phrase={choice.item.jp}
                        scriptLevel={scriptLevel}
                        interactiveKanji={false}
                      />
                    ) : (
                      tr(choice.item.meaning, lang)
                    )}
                  </span>
                  {isAnswered && isTarget && (
                    <CheckCircle2
                      size={16}
                      className="vt-choice-status-icon"
                      aria-hidden="true"
                    />
                  )}
                  {isAnswered && isSelected && !isTarget && (
                    <XCircle
                      size={16}
                      className="vt-choice-status-icon"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Instant Answer Feedback & Actions */}
          {isAnswered && (
            <div
              className={`feedback-banner vt-feedback ${
                round.isCorrect ? 'is-correct' : 'is-wrong'
              }`}
              role="status"
            >
              <div className="feedback-header">
                <span className="feedback-title">
                  {round.isCorrect ? (
                    <CheckCircle2 size={17} aria-hidden="true" />
                  ) : (
                    <XCircle size={17} aria-hidden="true" />
                  )}
                  {round.isCorrect
                    ? `${tr(COPY.correctTitle, lang)} +${XP_PER_CORRECT} XP`
                    : tr(COPY.wrongTitle, lang)}
                </span>

                {currentQuestion.target.item.verbGroup ? (
                  <span
                    className={`bridge-group-badge ${getVerbGroupClass(
                      currentQuestion.target.item.verbGroup
                    )}`}
                  >
                    {tr(COPY.verbGroupBadge, lang).replace(
                      '{g}',
                      currentQuestion.target.item.verbGroup
                    )}
                  </span>
                ) : (
                  <span className="vt-pos-chip">
                    {tr(currentQuestion.target.item.tag, lang)}
                  </span>
                )}
              </div>

              <div className="vt-feedback-reveal">
                <span className="vt-feedback-jp">
                  <JpText
                    phrase={currentQuestion.target.item.jp}
                    scriptLevel={scriptLevel}
                  />
                </span>
                <span className="vt-feedback-sep" aria-hidden="true">
                  —
                </span>
                <span className="vt-feedback-meaning">
                  {tr(currentQuestion.target.item.meaning, lang)}
                </span>
              </div>

              {!round.isCorrect && (
                <p className="vt-feedback-srs-note">
                  <BookmarkCheck size={14} aria-hidden="true" />
                  <span>{tr(COPY.savedAutoNote, lang)}</span>
                </p>
              )}

              <div className="vt-feedback-actions">
                <div className="vt-feedback-tools">
                  <button
                    type="button"
                    className="audio-btn"
                    aria-label={tr(COPY.ariaListen, lang)}
                    onClick={handlePlayCurrentAudio}
                  >
                    <Volume2 size={13} aria-hidden="true" />
                    <span>{tr(COPY.listen, lang)}</span>
                  </button>

                  <VoicePracticeButton
                    target={currentQuestion.target.item.jp}
                    lang={lang}
                    scriptLevel={scriptLevel}
                    slowAudio={slowAudio}
                    compact
                    resultContainer={voiceSlot}
                  />

                  {round.isCorrect && (
                    <button
                      type="button"
                      className={`btn btn-secondary btn-sm vt-srs-toggle-btn ${
                        isCurrentTargetSaved ? 'is-saved' : ''
                      }`}
                      aria-pressed={isCurrentTargetSaved}
                      onClick={handleToggleManualSrs}
                    >
                      {isCurrentTargetSaved ? (
                        <BookmarkCheck size={13} aria-hidden="true" />
                      ) : (
                        <Bookmark size={13} aria-hidden="true" />
                      )}
                      <span>
                        {isCurrentTargetSaved
                          ? tr(COPY.savedInSrs, lang)
                          : tr(COPY.saveToSrs, lang)}
                      </span>
                    </button>
                  )}
                </div>

                <button
                  id="vt-next-btn"
                  type="button"
                  className={`btn vt-next-btn ${
                    round.isCorrect ? 'btn-success' : 'btn-primary'
                  }`}
                  onClick={handleNextCard}
                >
                  <span>
                    {round.cursor + 1 >= totalCards
                      ? tr(COPY.seeSummary, lang)
                      : tr(COPY.nextWord, lang)}
                  </span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </div>

              <div ref={setVoiceSlot} className="vt-voice-slot" />
            </div>
          )}

          <div className="vt-shortcuts-footer" aria-hidden="true">
            {tr(COPY.shortcutsHint, lang)}
          </div>
        </div>
      )}

      {/* Round Complete Summary */}
      {round.finished && totalCards > 0 && (
        <div className="vt-summary" id="vt-round-summary">
          <div className="vt-summary-hero">
            <span
              className={`vt-summary-icon ${
                accuracyPct === 100 ? 'is-perfect' : ''
              }`}
              aria-hidden="true"
            >
              {accuracyPct === 100 ? (
                <Trophy size={22} />
              ) : (
                <Sparkles size={22} />
              )}
            </span>
            <h4 className="vt-summary-title">{tr(COPY.summaryTitle, lang)}</h4>
            <p className="vt-summary-copy">{summaryMessage}</p>
          </div>

          <div className="vt-summary-stats">
            <div className="vt-summary-stat">
              <span className="vt-summary-stat-val is-matcha">
                {round.roundScore}/{totalCards}
              </span>
              <span className="vt-summary-stat-label">
                {tr(COPY.statScore, lang)}
              </span>
            </div>
            <div className="vt-summary-stat">
              <span className="vt-summary-stat-val">{accuracyPct}%</span>
              <span className="vt-summary-stat-label">
                {tr(COPY.statAccuracy, lang)}
              </span>
            </div>
            <div className="vt-summary-stat">
              <span className="vt-summary-stat-val is-gold">
                +{round.roundXp} XP
              </span>
              <span className="vt-summary-stat-label">
                {tr(COPY.statRoundXp, lang)}
              </span>
            </div>
          </div>

          {round.missed.length > 0 ? (
            <div className="vt-missed-section">
              <h5 className="vt-missed-heading">
                <XCircle size={14} aria-hidden="true" />
                <span>
                  {tr(COPY.missedHeading, lang).replace(
                    '{n}',
                    String(round.missed.length)
                  )}
                </span>
              </h5>
              <div className="vt-missed-list">
                {round.missed.map((entry) => (
                  <div key={entry.srsId} className="vt-missed-row">
                    <div className="vt-missed-info">
                      <div className="vt-missed-top">
                        <span className="vt-missed-jp">
                          <JpText
                            phrase={entry.item.jp}
                            scriptLevel={scriptLevel}
                          />
                        </span>
                        {entry.item.verbGroup && (
                          <span
                            className={`bridge-group-badge ${getVerbGroupClass(
                              entry.item.verbGroup
                            )}`}
                          >
                            {tr(COPY.verbGroupBadge, lang).replace(
                              '{g}',
                              entry.item.verbGroup
                            )}
                          </span>
                        )}
                      </div>
                      <span className="vt-missed-meaning">
                        {tr(entry.item.meaning, lang)}
                      </span>
                    </div>
                    <div className="vt-missed-actions">
                      <span className="vt-missed-srs-tag">
                        <BookmarkCheck size={11} aria-hidden="true" />
                        <span>{tr(COPY.missedInSrsTag, lang)}</span>
                      </span>
                      <button
                        type="button"
                        className="audio-btn"
                        aria-label={tr(COPY.ariaListen, lang)}
                        onClick={() =>
                          speakJapanese(entry.item.jp, {
                            slow: slowAudio,
                            enabled: true,
                          })
                        }
                      >
                        <Volume2 size={13} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <p className="vt-perfect-note">{tr(COPY.zeroMissesNote, lang)}</p>
          )}

          <div className="vt-summary-actions">
            <button
              id="vt-another-round-btn"
              type="button"
              className="btn btn-primary"
              onClick={handleAnotherRound}
            >
              <RotateCcw size={15} aria-hidden="true" />
              <span>{anotherRoundLabel}</span>
            </button>

            {round.missed.length > 0 && (
              <button
                id="vt-drill-missed-btn"
                type="button"
                className="btn btn-secondary"
                onClick={handleDrillMissed}
              >
                <span>
                  {tr(COPY.drillMissedBtn, lang).replace(
                    '{n}',
                    String(round.missed.length)
                  )}
                </span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
