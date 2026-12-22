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
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Flame,
  GraduationCap,
  HelpCircle,
  Lightbulb,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import type { ChapterId, Lang, ScriptLevel } from '../types/game';
import {
  HIRAGANA_CHARS,
  KANJI_N5_ENTRIES,
  KATAKANA_CHARS,
  type KanaChar,
  type KanaRowGroup,
  type KanjiEntry,
  type KanjiGroupId,
} from '../data/scriptPractice';
import { UI_TEXT, t } from '../i18n/ui';
import { JpText } from './JpText';
import { ResponsiveOverlay } from './ResponsiveOverlay';
import { VoicePracticeButton } from './VoicePracticeButton';
import { speakJapanese } from '../utils/speech';
import '../styles/scriptPractice.css';

export interface ScriptPracticeViewProps {
  lang: Lang;
  scriptLevel: ScriptLevel;
  currentChapter: ChapterId;
  audioEnabled: boolean;
  slowAudio: boolean;
  onAwardXp: (amount: number) => void;
}

type ScriptSystem = 'hiragana' | 'katakana' | 'kanji';
type ScriptViewMode = 'chart' | 'quiz';
type KanaFilter = KanaRowGroup | 'all';
type KanjiFilter = 'tailored' | KanjiGroupId | 'all';
type KanaQuizDirection = 'kana-to-romaji' | 'romaji-to-kana';
type KanjiQuizDirection = 'kanji-to-meaning' | 'kanji-to-reading';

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
  if (filter === 'all') return KANJI_N5_ENTRIES;
  if (filter === 'tailored') {
    const filtered = KANJI_N5_ENTRIES.filter(
      (entry) => entry.chapter <= currentChapter
    );
    return filtered.length >= 4
      ? filtered
      : KANJI_N5_ENTRIES.filter((entry) => entry.group === 'ch1-5');
  }
  return KANJI_N5_ENTRIES.filter((entry) => entry.group === filter);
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
    tryPickFrom(KANJI_N5_ENTRIES);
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

function getKanjiSpeechTarget(entry: KanjiEntry) {
  return entry.examples[0]?.jp ?? entry.primaryReading.split('/')[0].trim();
}

export const ScriptPracticeView: React.FC<ScriptPracticeViewProps> = ({
  lang,
  scriptLevel,
  currentChapter,
  audioEnabled,
  slowAudio,
  onAwardXp,
}) => {
  const [system, setSystem] = useState<ScriptSystem>('hiragana');
  const [viewMode, setViewMode] = useState<ScriptViewMode>('chart');
  const [kanaFilter, setKanaFilter] = useState<KanaFilter>('basic');
  const [kanjiFilter, setKanjiFilter] = useState<KanjiFilter>('tailored');
  const [kanaQuizDir, setKanaQuizDir] =
    useState<KanaQuizDirection>('kana-to-romaji');
  const [kanjiQuizDir, setKanjiQuizDir] =
    useState<KanjiQuizDirection>('kanji-to-meaning');

  // Chart selection state
  const [selectedKanaId, setSelectedKanaId] = useState<string>(
    HIRAGANA_CHARS[0].id
  );
  const [inspectedKanjiId, setInspectedKanjiId] = useState<string | null>(null);

  // Quiz state
  const questionSeqRef = useRef(1);
  const [quizSession, setQuizSession] = useState<{
    scopeKey: string;
    queue: string[];
    cursor: number;
    question: ScriptQuizQuestion;
    selectedChoiceId: string | null;
    isCorrect: boolean | null;
  } | null>(null);
  const [quizStreak, setQuizStreak] = useState(0);
  const [quizCorrectCount, setQuizCorrectCount] = useState(0);

  const lastAutoSpokenRef = useRef<string | null>(null);

  const chPrefix = lang === 'es' ? 'Cap.' : 'Ch.';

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

  // Derived active session so changing currentChapter or entering quiz always has a valid question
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

  // Auto-play audio in "Audio / Romaji → Kana" quiz mode
  useEffect(() => {
    if (
      viewMode !== 'quiz' ||
      !audioEnabled ||
      !currentQuestion ||
      currentQuestion.kind !== 'kana' ||
      currentQuestion.direction !== 'romaji-to-kana' ||
      quizAnswered
    ) {
      return;
    }
    const autoKey = `${activeQuizScopeKey}:${currentQuestion.id}`;
    if (lastAutoSpokenRef.current === autoKey) return;
    lastAutoSpokenRef.current = autoKey;

    speakJapanese(currentQuestion.target.char, {
      slow: slowAudio,
      enabled: true,
      delayMs: 320,
    });
  }, [
    viewMode,
    audioEnabled,
    activeQuizScopeKey,
    currentQuestion,
    quizAnswered,
    slowAudio,
  ]);

  // Handlers for controls
  const handleSelectSystem = (nextSystem: ScriptSystem) => {
    if (nextSystem === system) return;
    setSystem(nextSystem);
    setInspectedKanjiId(null);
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
    }
  };

  const handleSelectViewMode = (nextMode: ScriptViewMode) => {
    if (nextMode === viewMode) return;
    setViewMode(nextMode);
    if (nextMode === 'quiz') {
      setInspectedKanjiId(null);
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
    }
  };

  const handleSelectKanaFilter = (nextFilter: KanaFilter) => {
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
    }
  };

  const handleSelectKanjiFilter = (nextFilter: KanjiFilter) => {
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

  const handleTapKanaCell = (item: KanaChar) => {
    setSelectedKanaId(item.id);
    speakJapanese(item.char, { slow: slowAudio, enabled: audioEnabled });
  };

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

    // Reshuffle a fresh deck without immediately repeating the last target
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
      });
    } else {
      speakJapanese(getKanjiSpeechTarget(currentQuestion.target), {
        slow: slowAudio,
        enabled: true,
      });
    }
  }, [currentQuestion, slowAudio]);

  // Quiz keyboard shortcuts: 1-4 answer, Enter next, R audio
  useEffect(() => {
    if (viewMode !== 'quiz' || !currentQuestion) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) {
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
      if (document.querySelector('[role="dialog"]')) {
        return;
      }

      if (event.key === 'r' || event.key === 'R') {
        event.preventDefault();
        handleReplayQuizAudio();
        return;
      }

      if (!quizAnswered && ['1', '2', '3', '4'].includes(event.key)) {
        const idx = Number(event.key) - 1;
        const choice = currentQuestion.choices[idx];
        if (choice) {
          event.preventDefault();
          handlePickQuizChoice(choice.id);
        }
        return;
      }

      if (quizAnswered && event.key === 'Enter') {
        event.preventDefault();
        handleNextQuizQuestion();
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
  ]);

  const handleStepKanji = (delta: -1 | 1) => {
    if (inspectedKanjiIndex < 0 || visibleKanji.length <= 1) return;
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

  const isKanaSystem = system === 'hiragana' || system === 'katakana';

  return (
    <div className="sp-studio">
      {/* Top Controls Bar: System Segmented Bar + Chart/Quiz Switch */}
      <div className="sp-controls-row">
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
          className="sp-mode-seg"
          role="tablist"
          aria-label={t(UI_TEXT.ariaScriptViewMode, lang)}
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
            <span>{t(UI_TEXT.scriptModeChart, lang)}</span>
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
            <span>{t(UI_TEXT.scriptModeQuiz, lang)}</span>
          </button>
        </div>
      </div>

      {/* Swipeable Filter Strip */}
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
                (viewMode === 'chart' ? effectiveChartKanaGroup : kanaFilter) ===
                'basic'
              }
              className={`filter-pill ${
                (viewMode === 'chart' ? effectiveChartKanaGroup : kanaFilter) ===
                'basic'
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
                (viewMode === 'chart' ? effectiveChartKanaGroup : kanaFilter) ===
                'dakuten'
              }
              className={`filter-pill ${
                (viewMode === 'chart' ? effectiveChartKanaGroup : kanaFilter) ===
                'dakuten'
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
                (viewMode === 'chart' ? effectiveChartKanaGroup : kanaFilter) ===
                'yoon'
              }
              className={`filter-pill ${
                (viewMode === 'chart' ? effectiveChartKanaGroup : kanaFilter) ===
                'yoon'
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
              {t(UI_TEXT.scriptKanjiAll, lang)}
            </button>
          </>
        )}
      </div>

      {/* ===================== CHART & STUDY VIEW ===================== */}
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
                <button
                  type="button"
                  className="audio-btn sp-listen-btn"
                  aria-label={t(UI_TEXT.ariaListen, lang)}
                  onClick={() =>
                    speakJapanese(selectedKana.char, {
                      slow: slowAudio,
                      enabled: true,
                    })
                  }
                >
                  <Volume2 size={14} aria-hidden="true" />
                  <span>{t(UI_TEXT.listen, lang)}</span>
                </button>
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
                  {row.cells.map((cell, idx) =>
                    cell ? (
                      <button
                        key={cell.id}
                        type="button"
                        className={`sp-kana-cell ${
                          selectedKana.id === cell.id ? 'is-selected' : ''
                        } ${cell.char.length > 1 ? 'is-combo' : ''}`}
                        aria-pressed={selectedKana.id === cell.id}
                        onClick={() => handleTapKanaCell(cell)}
                      >
                        <span className="sp-kana-cell-char">{cell.char}</span>
                        <span className="sp-kana-cell-romaji">
                          {cell.romaji}
                        </span>
                      </button>
                    ) : (
                      <div
                        key={`${row.rowKey}-empty-${idx}`}
                        className="sp-kana-spacer"
                        aria-hidden="true"
                      />
                    )
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Kanji N5 Grid */}
      {viewMode === 'chart' && system === 'kanji' && (
        <div className="sp-kanji-section">
          <div className="sp-kanji-topbar">
            <p className="sp-chart-hint">
              {t(UI_TEXT.scriptKanjiTapHint, lang)}
            </p>
            <span className="sp-kanji-count-badge">
              {visibleKanji.length} Kanji
            </span>
          </div>

          <div
            className="sp-kanji-grid"
            aria-label={t(UI_TEXT.ariaScriptKanjiGrid, lang)}
          >
            {visibleKanji.map((entry) => (
              <button
                key={entry.id}
                type="button"
                className={`sp-kanji-card ${
                  inspectedKanjiId === entry.id ? 'is-selected' : ''
                }`}
                onClick={() => setInspectedKanjiId(entry.id)}
              >
                <span className="sp-kanji-ch-tag">
                  {chPrefix} {entry.chapter}
                </span>
                <span className="sp-kanji-glyph">{entry.kanji}</span>
                <span className="sp-kanji-meaning">
                  {getShortMeaning(t(entry.meaning, lang))}
                </span>
                <span className="sp-kanji-reading">{entry.primaryReading}</span>
              </button>
            ))}
          </div>

          {/* Kanji Detail Inspector (Desktop Dialog / Mobile Bottom Sheet via ResponsiveOverlay) */}
          <ResponsiveOverlay
            open={inspectedKanji !== null}
            onOpenChange={(open) => {
              if (!open) setInspectedKanjiId(null);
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
                  </div>

                  <button
                    type="button"
                    className="sp-modal-close-btn icon-btn"
                    aria-label={t(UI_TEXT.closeLabel, lang)}
                    onClick={() => setInspectedKanjiId(null)}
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

      {/* ===================== QUICK QUIZ MODE ===================== */}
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
    </div>
  );
};
