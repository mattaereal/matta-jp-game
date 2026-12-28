import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { toast } from 'sonner';
import {
  Check,
  CheckCircle2,
  Coffee,
  Download,
  Eye,
  EyeOff,
  Flame,
  GraduationCap,
  List,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Trash2,
  Upload,
  Volume2,
  X,
} from 'lucide-react';
import type {
  AnswerMode,
  ChapterId,
  GrammarChallenge,
  Lang,
  ScriptLevel,
  SrsItem,
  UserProgress,
  UserSettings,
  VocabItem,
} from '../types/game';
import type { CloudSyncStatus } from '../services/cloudSync';
import { CH14_BRIDGE_ITEMS } from '../data/chapter13';
import {
  ALL_ARCADE_DRILLS,
  ALL_STORY_CHALLENGES,
  getChapterModule,
} from '../data/chapters';
import { UI_TEXT, t } from '../i18n/ui';
import { AccountSyncPanel } from './AccountSyncPanel';
import { JpText } from './JpText';
import { RichTextJp } from './RichTextJp';
import { ResponsiveOverlay } from './ResponsiveOverlay';
import { TileBuilder } from './TileBuilder';
import { VocabTrainerView } from './VocabTrainerView';
import { formatGrammarTag, toPlainKanji } from '../utils/jpText';
import { speakJapanese, stopJapaneseSpeech } from '../utils/speech';
import {
  exportProgressJson,
  getEffectiveDailyStreak,
  getLocalDateKey,
  getPreviousDateKey,
  importProgressData,
  isSrsDue,
} from '../utils/storage';

export type NotebookVocabMode = 'list' | 'train';
type NotebookVocabPosFilter = 'all' | 'verb' | 'adj' | 'noun' | 'expr';

const NOOP_AWARD_XP = (): void => undefined;

const WEEKDAY_SHORT: Record<Lang, readonly string[]> = {
  en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  es: ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'],
};

function classifyNotebookVocabPos(item: VocabItem): Exclude<NotebookVocabPosFilter, 'all'> {
  if (item.verbGroup || /\bverb\b/i.test(item.tag.en)) return 'verb';
  if (/adj/i.test(item.tag.en)) return 'adj';
  if (
    /noun|place|time|food|body|family|counter|position|transport|pronoun/i.test(
      item.tag.en
    )
  ) {
    return 'noun';
  }
  return 'expr';
}

function normalizeVocabFilterText(raw: string): string {
  const folded = raw
    .normalize('NFKC')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
  let out = '';
  for (let i = 0; i < folded.length; i += 1) {
    const code = folded.charCodeAt(i);
    if (code >= 0x30a1 && code <= 0x30f6) {
      out += String.fromCharCode(code - 0x60);
    } else {
      out += folded[i];
    }
  }
  return out.replace(/\s+/g, ' ').trim();
}

interface NotebookViewProps {
  activeChapter: ChapterId;
  currentChapter: ChapterId;
  lang: Lang;
  scriptLevel: ScriptLevel;
  audioEnabled: boolean;
  slowAudio: boolean;
  answerMode: AnswerMode;
  onAnswerModeChange: (mode: AnswerMode) => void;
  showTileGlosses: boolean;
  onToggleTileGlosses: () => void;
  settings: UserSettings;
  progress: UserProgress;
  onToggleSaveSrs: (challenge: GrammarChallenge, wasMistake: boolean) => void;
  onGradeSrs: (id: string, isCorrect: boolean) => void;
  onToggleSrsMastered: (id: string) => void;
  onChallengeResult: (
    challenge: GrammarChallenge,
    isCorrect: boolean,
    meta?: { goldHanko?: boolean }
  ) => void;
  onAwardXp?: (amount: number) => void;
  onImportProgress: (next: UserProgress) => void;
  onMergeCloudProgress: (merged: UserProgress) => void;
  onResetProgress: () => void;
  cloudSyncStatus?: CloudSyncStatus;
  cloudSyncError?: string | null;
  onRequestManualCloudSync?: () => Promise<void>;
  focusChapter?: ChapterId | null;
  onConsumeFocusChapter?: () => void;
  initialVocabMode?: NotebookVocabMode | null;
  onConsumeInitialVocabMode?: () => void;
}

interface SrsQuizEntry {
  id: string;
  challenge: GrammarChallenge;
  isSrsCard: boolean;
}

const DAY_MS = 24 * 60 * 60 * 1000;

function pickRandomItems<T>(items: readonly T[], count: number): T[] {
  const pool = [...items];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, count);
}

export const NotebookView: React.FC<NotebookViewProps> = ({
  activeChapter,
  currentChapter,
  lang,
  scriptLevel,
  audioEnabled,
  slowAudio,
  answerMode,
  onAnswerModeChange,
  showTileGlosses,
  onToggleTileGlosses,
  settings,
  progress,
  onToggleSaveSrs,
  onGradeSrs,
  onToggleSrsMastered,
  onChallengeResult,
  onAwardXp,
  onImportProgress,
  onMergeCloudProgress,
  onResetProgress,
  cloudSyncStatus,
  cloudSyncError,
  onRequestManualCloudSync,
  focusChapter,
  onConsumeFocusChapter,
  initialVocabMode,
  onConsumeInitialVocabMode,
}) => {
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [confirmingReset, setConfirmingReset] = useState(false);
  const [nowTs, setNowTs] = useState<number>(() => Date.now());
  const [vocabMode, setVocabMode] = useState<NotebookVocabMode>(
    () => initialVocabMode ?? 'list'
  );
  const [vocabSearch, setVocabSearch] = useState('');
  const [vocabPosFilter, setVocabPosFilter] =
    useState<NotebookVocabPosFilter>('all');

  // Active-recall SRS quiz modal state (retain last session payload while closing so exit transitions never collapse)
  const [quizOpen, setQuizOpen] = useState(false);
  const [quizSessionId, setQuizSessionId] = useState(0);
  const [quizMode, setQuizMode] = useState<'due' | 'warmup' | null>(null);
  const [quizQueue, setQuizQueue] = useState<SrsQuizEntry[]>([]);
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizCompletedIds, setQuizCompletedIds] = useState<string[]>([]);
  const [quizFirstTryCorrect, setQuizFirstTryCorrect] = useState(0);
  const [quizAttemptedIds, setQuizAttemptedIds] = useState<
    Record<string, boolean>
  >({});
  const [quizFinished, setQuizFinished] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const grammarSectionRef = useRef<HTMLDivElement | null>(null);
  const vocabSectionRef = useRef<HTMLDivElement | null>(null);

  const [prevActiveChapter, setPrevActiveChapter] =
    useState<ChapterId>(activeChapter);
  if (activeChapter !== prevActiveChapter) {
    setPrevActiveChapter(activeChapter);
    setVocabSearch('');
    setVocabPosFilter('all');
  }

  const [grammarScrollTick, setGrammarScrollTick] = useState<number>(() =>
    focusChapter ? 1 : 0
  );
  const [prevFocusChapter, setPrevFocusChapter] = useState<ChapterId | null>(
    focusChapter ?? null
  );
  if ((focusChapter ?? null) !== prevFocusChapter) {
    setPrevFocusChapter(focusChapter ?? null);
    if (focusChapter) {
      setGrammarScrollTick((tick) => tick + 1);
    }
  }

  const [vocabScrollTick, setVocabScrollTick] = useState<number>(() =>
    initialVocabMode === 'train' ? 1 : 0
  );
  const [prevInitialVocabMode, setPrevInitialVocabMode] =
    useState<NotebookVocabMode | null>(initialVocabMode ?? null);
  if ((initialVocabMode ?? null) !== prevInitialVocabMode) {
    setPrevInitialVocabMode(initialVocabMode ?? null);
    if (initialVocabMode) {
      setVocabMode(initialVocabMode);
      if (initialVocabMode === 'train') {
        setVocabScrollTick((tick) => tick + 1);
      }
    }
  }

  // Consume focusChapter prop separately so clearing it does not cancel the scheduled grammar scroll
  useEffect(() => {
    if (!focusChapter) return;
    onConsumeFocusChapter?.();
  }, [focusChapter, onConsumeFocusChapter]);

  // Consume initialVocabMode prop separately so clearing it does not cancel the scheduled vocab scroll
  useEffect(() => {
    if (!initialVocabMode) return;
    onConsumeInitialVocabMode?.();
  }, [initialVocabMode, onConsumeInitialVocabMode]);

  // Smoothly scroll Grammar Reference into view after CommandPalette's exit & scroll-lock finish
  useEffect(() => {
    if (grammarScrollTick === 0) return;
    let raf1 = 0;
    let raf2 = 0;
    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const delayMs = prefersReduced ? 40 : 220;

    const timerId = window.setTimeout(() => {
      raf1 = window.requestAnimationFrame(() => {
        raf2 = window.requestAnimationFrame(() => {
          grammarSectionRef.current?.scrollIntoView({
            behavior: prefersReduced ? 'auto' : 'smooth',
            block: 'start',
          });
        });
      });
    }, delayMs);

    return () => {
      window.clearTimeout(timerId);
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
    };
  }, [grammarScrollTick]);

  // Smoothly scroll Vocabulary Trainer into view after CommandPalette's exit & scroll-lock finish
  useEffect(() => {
    if (vocabScrollTick === 0) return;
    let raf1 = 0;
    let raf2 = 0;
    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const delayMs = prefersReduced ? 40 : 220;

    const timerId = window.setTimeout(() => {
      raf1 = window.requestAnimationFrame(() => {
        raf2 = window.requestAnimationFrame(() => {
          vocabSectionRef.current?.scrollIntoView({
            behavior: prefersReduced ? 'auto' : 'smooth',
            block: 'start',
          });
        });
      });
    }, delayMs);

    return () => {
      window.clearTimeout(timerId);
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
    };
  }, [vocabScrollTick]);

  const selectedChapter = useMemo(
    () => getChapterModule(activeChapter),
    [activeChapter]
  );

  const vocabPosCounts = useMemo(() => {
    const counts: Record<NotebookVocabPosFilter, number> = {
      all: selectedChapter.vocabList.length,
      verb: 0,
      adj: 0,
      noun: 0,
      expr: 0,
    };
    for (const item of selectedChapter.vocabList) {
      counts[classifyNotebookVocabPos(item)] += 1;
    }
    return counts;
  }, [selectedChapter]);

  const filteredVocabList = useMemo(() => {
    const q = normalizeVocabFilterText(vocabSearch);
    return selectedChapter.vocabList.filter((item) => {
      if (
        vocabPosFilter !== 'all' &&
        classifyNotebookVocabPos(item) !== vocabPosFilter
      ) {
        return false;
      }
      if (!q) return true;
      const haystacks = [
        normalizeVocabFilterText(item.meaning.en),
        normalizeVocabFilterText(item.meaning.es),
        normalizeVocabFilterText(item.jp.kana),
        normalizeVocabFilterText(item.jp.romaji),
        normalizeVocabFilterText(toPlainKanji(item.jp.ruby)),
        normalizeVocabFilterText(item.tag.en),
        normalizeVocabFilterText(item.tag.es),
      ];
      return haystacks.some((h) => h.includes(q));
    });
  }, [selectedChapter, vocabPosFilter, vocabSearch]);

  // Build master lookup of all authored GrammarChallenges across all 25 chapters + Review Arcade
  const { challengeById, allPoolChallenges } = useMemo(() => {
    const map: Record<string, GrammarChallenge> = {};
    const pool: GrammarChallenge[] = [];
    for (const ch of ALL_STORY_CHALLENGES) {
      map[ch.id] = ch;
      pool.push(ch);
    }
    for (const drill of ALL_ARCADE_DRILLS) {
      if (!map[drill.id]) {
        map[drill.id] = drill;
        pool.push(drill);
      }
    }
    return { challengeById: map, allPoolChallenges: pool };
  }, []);

  // Stop speech cleanly when unmounting NotebookView
  useEffect(() => {
    return () => {
      stopJapaneseSpeech();
    };
  }, []);

  const resolveChallenge = useCallback(
    (item: SrsItem): GrammarChallenge | null => {
      if (
        item.challengeSnapshot &&
        Array.isArray(item.challengeSnapshot.tiles) &&
        item.challengeSnapshot.tiles.length > 0
      ) {
        return item.challengeSnapshot;
      }
      return challengeById[item.id] ?? null;
    },
    [challengeById]
  );

  const srsItems = useMemo(() => {
    return Object.values(progress.srsItems).sort((a, b) => {
      const aDue = isSrsDue(a, nowTs);
      const bDue = isSrsDue(b, nowTs);
      if (aDue !== bDue) return aDue ? -1 : 1;
      if (a.mastered !== b.mastered) return a.mastered ? 1 : -1;
      if (!a.mastered && a.dueAt !== b.dueAt) return a.dueAt - b.dueAt;
      return b.savedAt - a.savedAt;
    });
  }, [progress.srsItems, nowTs]);

  const dueItems = useMemo(
    () => srsItems.filter((item) => isSrsDue(item, nowTs)),
    [srsItems, nowTs]
  );

  const playableDueEntries = useMemo<SrsQuizEntry[]>(() => {
    const entries: SrsQuizEntry[] = [];
    for (const item of dueItems) {
      const ch = resolveChallenge(item);
      if (ch) {
        entries.push({ id: item.id, challenge: ch, isSrsCard: true });
      }
    }
    return entries;
  }, [dueItems, resolveChallenge]);

  const activeCount = useMemo(
    () => srsItems.filter((item) => !item.mastered).length,
    [srsItems]
  );

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = importProgressData(String(reader.result ?? ''));
      if (result.ok) {
        onImportProgress(result.progress);
        setNowTs(Date.now());
        toast.success(t(UI_TEXT.importSuccess, lang));
      } else {
        toast.error(t(UI_TEXT.importInvalidJson, lang));
      }
    };
    reader.onerror = () => {
      toast.error(t(UI_TEXT.importInvalidJson, lang));
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const startQuizSession = (
    mode: 'due' | 'warmup',
    entries: SrsQuizEntry[]
  ) => {
    if (entries.length === 0) return;
    setQuizSessionId((id) => id + 1);
    setQuizMode(mode);
    setQuizQueue(entries);
    setQuizIdx(0);
    setQuizCompletedIds([]);
    setQuizFirstTryCorrect(0);
    setQuizAttemptedIds({});
    setQuizFinished(false);
    setQuizOpen(true);
  };

  const handleStartDuePractice = () => {
    startQuizSession('due', playableDueEntries);
  };

  const handleStartMorningWarmup = () => {
    const entries: SrsQuizEntry[] = [];
    const usedIds = new Set<string>();

    for (const item of dueItems) {
      if (entries.length >= 3) break;
      const ch = resolveChallenge(item);
      if (ch && !usedIds.has(ch.id)) {
        usedIds.add(ch.id);
        entries.push({ id: item.id, challenge: ch, isSrsCard: true });
      }
    }

    if (entries.length < 3) {
      const tailoredPool = allPoolChallenges.filter(
        (ch) => !usedIds.has(ch.id) && ch.chapter <= currentChapter
      );
      const remainingPool =
        tailoredPool.length > 0
          ? tailoredPool
          : allPoolChallenges.filter((ch) => !usedIds.has(ch.id));
      const extras = pickRandomItems(remainingPool, 3 - entries.length);
      for (const ch of extras) {
        usedIds.add(ch.id);
        entries.push({
          id: ch.id,
          challenge: ch,
          isSrsCard: Boolean(progress.srsItems[ch.id]),
        });
      }
    }

    startQuizSession('warmup', entries);
  };

  const handleCloseQuiz = () => {
    setQuizOpen(false);
    setNowTs(Date.now());
  };

  const currentQuizEntry = quizQueue[quizIdx];
  const quizItemIds = useMemo(
    () => quizQueue.map((entry) => entry.challenge.id),
    [quizQueue]
  );

  const handleQuizToggleSaveSrs = (
    challenge: GrammarChallenge,
    wasMistake: boolean
  ) => {
    // When an existing SRS card is missed inside the SRS runner, handleQuizResult
    // grades it via onGradeSrs so misses are incremented exactly once.
    if (
      wasMistake &&
      (currentQuizEntry?.isSrsCard || Boolean(progress.srsItems[challenge.id]))
    ) {
      return;
    }
    onToggleSaveSrs(challenge, wasMistake);
  };

  const handleQuizResult = (
    challenge: GrammarChallenge,
    isCorrect: boolean,
    meta?: { goldHanko?: boolean }
  ) => {
    if (!currentQuizEntry) return;

    const alreadyAttempted = Boolean(quizAttemptedIds[challenge.id]);
    if (!alreadyAttempted) {
      setQuizAttemptedIds((prev) => ({ ...prev, [challenge.id]: true }));
      if (isCorrect) {
        setQuizFirstTryCorrect((prev) => prev + 1);
      }
    }

    if (isCorrect) {
      setQuizCompletedIds((prev) =>
        prev.includes(challenge.id) ? prev : [...prev, challenge.id]
      );
    }

    const isTrackedInSrs =
      currentQuizEntry.isSrsCard || Boolean(progress.srsItems[challenge.id]);

    if (isTrackedInSrs) {
      // Only promote Leitner box if recalled cleanly on the first attempt;
      // any miss resets to Box 1 and increments misses once.
      if (!isCorrect) {
        onGradeSrs(challenge.id, false);
      } else if (!alreadyAttempted) {
        onGradeSrs(challenge.id, true);
      }
    } else {
      onChallengeResult(challenge, isCorrect, meta);
    }
  };

  const handleQuizNext = () => {
    if (quizIdx + 1 >= quizQueue.length) {
      setQuizFinished(true);
      setNowTs(Date.now());
    } else {
      setQuizIdx((prev) => prev + 1);
    }
  };

  const renderLeitnerPill = (item: SrsItem) => {
    if (item.mastered) {
      return (
        <span className="leitner-pill is-mastered">
          {t(UI_TEXT.srsLeitnerBox, lang)} {item.box} ·{' '}
          {t(UI_TEXT.srsMasteredBadge, lang)}
        </span>
      );
    }
    if (isSrsDue(item, nowTs)) {
      return (
        <span className="leitner-pill is-due">
          {t(UI_TEXT.srsLeitnerBox, lang)} {item.box} ·{' '}
          {t(UI_TEXT.srsDueNow, lang)}
        </span>
      );
    }
    const daysLeft = Math.max(1, Math.ceil((item.dueAt - nowTs) / DAY_MS));
    return (
      <span className="leitner-pill">
        {t(UI_TEXT.srsLeitnerBox, lang)} {item.box} ·{' '}
        {t(UI_TEXT.srsNextIn, lang)} {daysLeft}
        {t(UI_TEXT.srsDaysShort, lang)}
      </span>
    );
  };

  const todayDateKey = getLocalDateKey();
  const effectiveDailyStreak = getEffectiveDailyStreak(progress, todayDateKey);
  const bestDailyStreak = Math.max(
    progress.bestDailyStreak,
    effectiveDailyStreak
  );
  const studiedToday =
    progress.lastStudyDate === todayDateKey ||
    progress.studyDates.includes(todayDateKey);

  const last7StudyDays = useMemo(() => {
    const studiedSet = new Set(progress.studyDates);
    if (progress.lastStudyDate) {
      studiedSet.add(progress.lastStudyDate);
    }
    const days: Array<{
      dateKey: string;
      weekdayLabel: string;
      dayNumber: number;
      studied: boolean;
      isToday: boolean;
    }> = [];
    let cursor = todayDateKey;
    for (let i = 0; i < 7; i += 1) {
      const [year, month, day] = cursor.split('-').map(Number);
      const localNoon = new Date(year, month - 1, day, 12, 0, 0);
      days.push({
        dateKey: cursor,
        weekdayLabel: WEEKDAY_SHORT[lang][localNoon.getDay()],
        dayNumber: day,
        studied: studiedSet.has(cursor),
        isToday: i === 0,
      });
      cursor = getPreviousDateKey(cursor);
    }
    return days.reverse();
  }, [lang, progress.lastStudyDate, progress.studyDates, todayDateKey]);

  return (
    <section className="notebook-grid">
      <div className="page-header" style={{ marginBottom: 0 }}>
        <div>
          <h2 className="page-title">{t(UI_TEXT.notebookTitle, lang)}</h2>
          <div className="save-tools-row">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => exportProgressJson(progress)}
            >
              <Download size={14} aria-hidden="true" />
              {t(UI_TEXT.exportSave, lang)}
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload size={14} aria-hidden="true" />
              {t(UI_TEXT.importSave, lang)}
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              style={{ display: 'none' }}
              onChange={handleImportFile}
            />

            {!confirmingReset ? (
              <button
                id="reset-save-btn"
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setConfirmingReset(true)}
              >
                <Trash2 size={14} aria-hidden="true" />
                {t(UI_TEXT.resetSave, lang)}
              </button>
            ) : (
              <div className="confirm-inline" role="alert">
                <span>{t(UI_TEXT.confirmReset, lang)}</span>
                <button
                  id="confirm-reset-btn"
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => {
                    onResetProgress();
                    setConfirmingReset(false);
                    setNowTs(Date.now());
                  }}
                >
                  {t(UI_TEXT.resetSave, lang)}
                </button>
                <button
                  id="cancel-reset-btn"
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setConfirmingReset(false)}
                >
                  {t(UI_TEXT.cancel, lang)}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Daily Study Streak (Real Local Calendar) */}
      <div
        id="notebook-daily-streak-card"
        className="section-card daily-streak-card"
      >
        <div className="daily-streak-header">
          <div className="daily-streak-title-group">
            <Flame
              size={17}
              aria-hidden="true"
              className={`daily-streak-flame ${studiedToday ? 'is-active' : ''}`}
            />
            <h3 className="daily-streak-heading">
              {t(UI_TEXT.dailyStreakTitle, lang)}
            </h3>
          </div>
          <span
            id="daily-streak-status-badge"
            className={`daily-streak-status ${studiedToday ? 'is-done' : 'is-todo'}`}
          >
            {studiedToday && (
              <Check size={12} strokeWidth={2.6} aria-hidden="true" />
            )}
            <span>
              {studiedToday
                ? t(UI_TEXT.dailyStreakDoneToday, lang)
                : t(UI_TEXT.dailyStreakTodoToday, lang)}
            </span>
          </span>
        </div>

        <div className="daily-streak-body">
          <div className="daily-streak-metrics">
            <div className="daily-streak-primary">
              <span className="daily-streak-count">{effectiveDailyStreak}</span>
              <span className="daily-streak-unit">
                {effectiveDailyStreak === 1
                  ? t(UI_TEXT.dailyStreakDaySingular, lang)
                  : t(UI_TEXT.dailyStreakDayPlural, lang)}
              </span>
            </div>
            <div className="daily-streak-best">
              <span>{t(UI_TEXT.dailyStreakBest, lang)}:</span>{' '}
              <strong>
                {bestDailyStreak}{' '}
                {bestDailyStreak === 1
                  ? t(UI_TEXT.dailyStreakDaySingular, lang)
                  : t(UI_TEXT.dailyStreakDayPlural, lang)}
              </strong>
            </div>
          </div>

          <ol
            className="daily-streak-calendar"
            aria-label={t(UI_TEXT.dailyStreakWeekAria, lang)}
          >
            {last7StudyDays.map((day) => {
              const statusText = day.studied
                ? t(UI_TEXT.dailyStreakStudied, lang)
                : t(UI_TEXT.dailyStreakNotStudied, lang);
              const todaySuffix = day.isToday
                ? ` (${t(UI_TEXT.dailyStreakTodayTag, lang)})`
                : '';
              const dayAria = `${day.weekdayLabel} ${day.dayNumber}${todaySuffix}: ${statusText}`;
              return (
                <li
                  key={day.dateKey}
                  className={`daily-streak-day ${day.isToday ? 'is-today' : ''}`}
                  data-date={day.dateKey}
                  data-studied={day.studied ? 'true' : 'false'}
                  title={dayAria}
                >
                  <span className="daily-streak-weekday" aria-hidden="true">
                    {day.weekdayLabel}
                  </span>
                  <span
                    className={`daily-streak-stamp ${day.studied ? 'is-studied' : ''}`}
                    role="img"
                    aria-label={dayAria}
                  >
                    {day.studied ? (
                      <Check size={15} strokeWidth={2.75} aria-hidden="true" />
                    ) : (
                      <span className="daily-streak-daynum" aria-hidden="true">
                        {day.dayNumber}
                      </span>
                    )}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      {/* Opt-In Cloud Sync & Sensei Dashboard */}
      <AccountSyncPanel
        lang={lang}
        progress={progress}
        settings={settings}
        onMergeCloudProgress={onMergeCloudProgress}
        externalSyncManaged={Boolean(onRequestManualCloudSync)}
        externalSyncStatus={cloudSyncStatus}
        externalSyncError={cloudSyncError}
        onRequestManualSync={onRequestManualCloudSync}
      />

      {/* SRS Review Queue & Active-Recall Runner */}
      <div className="section-card">
        <h3 className="section-heading">
          <span>{t(UI_TEXT.srsSectionTitle, lang)}</span>
          <span className="grammar-tag">
            {activeCount} {t(UI_TEXT.activeCount, lang)}
          </span>
        </h3>

        <div
          className={`srs-due-banner ${dueItems.length === 0 ? 'is-caught-up' : ''}`}
        >
          <div>
            <div style={{ fontWeight: 700, fontSize: 15 }}>
              {dueItems.length > 0
                ? lang === 'es'
                  ? `${dueItems.length} ${dueItems.length === 1 ? 'tarjeta pendiente hoy' : 'tarjetas pendientes hoy'}`
                  : `${dueItems.length} ${t(UI_TEXT.srsDueNow, lang)}`
                : t(UI_TEXT.srsAllCaughtUp, lang)}
            </div>
            <div
              style={{
                fontSize: 13,
                color: 'var(--ink-secondary)',
                marginTop: 2,
              }}
            >
              {t(UI_TEXT.srsMorningWarmupDesc, lang)}
            </div>
          </div>

          <div className="action-group" style={{ gap: 8 }}>
            {playableDueEntries.length > 0 && (
              <button
                id="srs-practice-due-btn"
                type="button"
                className="btn btn-primary btn-sm"
                onClick={handleStartDuePractice}
              >
                <Play size={14} aria-hidden="true" />
                {t(UI_TEXT.srsPracticeDue, lang)} ({playableDueEntries.length})
              </button>
            )}
            <button
              id="srs-morning-warmup-btn"
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={handleStartMorningWarmup}
            >
              <Coffee size={14} aria-hidden="true" />
              {t(UI_TEXT.srsMorningWarmup, lang)} (3)
            </button>
          </div>
        </div>

        {srsItems.length === 0 ? (
          <p style={{ color: 'var(--ink-secondary)', margin: 0 }}>
            {t(UI_TEXT.srsEmpty, lang)}
          </p>
        ) : (
          <div className="srs-list">
            {srsItems.map((item) => {
              const isRevealed = Boolean(revealedIds[item.id]);
              return (
                <div
                  key={item.id}
                  className={`srs-item-card ${item.mastered ? 'is-mastered' : ''}`}
                >
                  <div className="challenge-top" style={{ marginBottom: 2 }}>
                    <span className="grammar-tag">
                      <RichTextJp
                        text={formatGrammarTag(item.grammarTag, lang)}
                        scriptLevel={scriptLevel}
                      />
                    </span>
                    <div className="action-group" style={{ gap: 6 }}>
                      {renderLeitnerPill(item)}
                      {item.misses > 0 && (
                        <span
                          style={{
                            fontSize: 11.5,
                            color: 'var(--vermilion)',
                            fontWeight: 600,
                          }}
                        >
                          {item.misses}
                          {t(UI_TEXT.missedCount, lang)}
                        </span>
                      )}
                    </div>
                  </div>
                  <div style={{ fontWeight: 600, fontSize: 14.5 }}>
                    {t(item.prompt, lang)}
                  </div>

                  {isRevealed && (
                    <div
                      style={{
                        background: 'var(--bg-washi)',
                        padding: '10px 12px',
                        borderRadius: 'var(--radius-sm)',
                      }}
                    >
                      <div
                        style={{
                          fontFamily: 'var(--font-jp)',
                          fontSize: 16,
                          fontWeight: 600,
                          lineHeight: 1.8,
                        }}
                      >
                        <JpText
                          phrase={item.solution}
                          scriptLevel={scriptLevel}
                        />
                      </div>
                      <div
                        style={{
                          fontSize: 12.5,
                          color: 'var(--ink-secondary)',
                          marginTop: 4,
                        }}
                      >
                        <RichTextJp
                          text={t(item.grammarNote, lang)}
                          scriptLevel={scriptLevel}
                        />
                      </div>
                    </div>
                  )}

                  <div
                    className="action-group"
                    style={{ marginTop: 'auto', paddingTop: 6 }}
                  >
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => toggleReveal(item.id)}
                    >
                      {isRevealed ? (
                        <EyeOff size={13} aria-hidden="true" />
                      ) : (
                        <Eye size={13} aria-hidden="true" />
                      )}
                      {isRevealed
                        ? t(UI_TEXT.hideAnswer, lang)
                        : t(UI_TEXT.revealAnswer, lang)}
                    </button>
                    <button
                      type="button"
                      className="audio-btn"
                      aria-label={t(UI_TEXT.ariaListen, lang)}
                      onClick={() =>
                        speakJapanese(item.solution, {
                          slow: slowAudio,
                          enabled: audioEnabled,
                        })
                      }
                    >
                      <Volume2 size={13} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      style={{ marginLeft: 'auto' }}
                      onClick={() => {
                        onToggleSrsMastered(item.id);
                        setNowTs(Date.now());
                      }}
                    >
                      {item.mastered ? (
                        <>
                          <RotateCcw size={13} aria-hidden="true" />
                          {t(UI_TEXT.restoreReview, lang)}
                        </>
                      ) : (
                        <>
                          <CheckCircle2
                            size={13}
                            color="var(--matcha)"
                            aria-hidden="true"
                          />
                          {t(UI_TEXT.markMastered, lang)}
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Active Chapter Grammar & Vocabulary Guide (synced with Header selector) */}
      {(() => {
        const chPrefix = lang === 'es' ? 'Cap.' : 'Ch.';
        const showCh14Bridge = activeChapter === 13 || activeChapter === 14;
        const posFilterOptions: ReadonlyArray<{
          id: NotebookVocabPosFilter;
          labelKey:
            | 'notebookVocabFilterAll'
            | 'notebookVocabFilterVerbs'
            | 'notebookVocabFilterAdj'
            | 'notebookVocabFilterNouns'
            | 'notebookVocabFilterExpr';
        }> = [
          { id: 'all', labelKey: 'notebookVocabFilterAll' },
          { id: 'verb', labelKey: 'notebookVocabFilterVerbs' },
          { id: 'adj', labelKey: 'notebookVocabFilterAdj' },
          { id: 'noun', labelKey: 'notebookVocabFilterNouns' },
          { id: 'expr', labelKey: 'notebookVocabFilterExpr' },
        ];
        return (
          <>
            {/* Core Grammar Reference (Active Chapter) */}
            <div
              ref={grammarSectionRef}
              className="section-card notebook-grammar-section"
            >
              <div className="notebook-section-intro">
                <div className="notebook-chapter-eyebrow">
                  {t(UI_TEXT.notebookGuideEyebrow, lang)}
                </div>
                <h3
                  className="section-heading notebook-chapter-heading"
                  style={{ marginBottom: 6 }}
                >
                  <span>
                    {chPrefix} {selectedChapter.id} ·{' '}
                    {t(selectedChapter.title, lang)}
                  </span>
                  <span className="grammar-tag">
                    <RichTextJp
                      text={formatGrammarTag(selectedChapter.keyPattern, lang)}
                      scriptLevel={scriptLevel}
                    />
                  </span>
                </h3>
                <p className="notebook-chapter-summary">
                  {t(selectedChapter.grammarSummary, lang)}
                </p>
              </div>
              <div className="grammar-cards-grid">
                {selectedChapter.grammarPatterns.map((gp) => (
                  <div key={gp.id} className="grammar-ref-card">
                    <span className="grammar-formula">
                      <RichTextJp
                        text={formatGrammarTag(gp.formula, lang)}
                        scriptLevel={scriptLevel}
                      />
                    </span>
                    <div style={{ fontWeight: 700, fontSize: 15.5 }}>
                      {t(gp.title, lang)}
                    </div>
                    <p
                      style={{
                        margin: 0,
                        fontSize: 13.5,
                        color: 'var(--ink-secondary)',
                      }}
                    >
                      {t(gp.explanation, lang)}
                    </p>
                    <div
                      className="explore-example-box"
                      style={{ margin: '6px 0 0' }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 8,
                        }}
                      >
                        <div
                          className="explore-example-jp"
                          style={{ fontSize: 15.5 }}
                        >
                          <JpText
                            phrase={gp.example}
                            scriptLevel={scriptLevel}
                          />
                        </div>
                        <button
                          type="button"
                          className="audio-btn"
                          aria-label={t(UI_TEXT.ariaListen, lang)}
                          onClick={() =>
                            speakJapanese(gp.example, {
                              slow: slowAudio,
                              enabled: audioEnabled,
                            })
                          }
                        >
                          <Volume2 size={13} aria-hidden="true" />
                        </button>
                      </div>
                      <div
                        className="explore-example-tr"
                        style={{ fontSize: 13 }}
                      >
                        {t(gp.exampleTranslation, lang)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Essential Vocabulary Reference + MNN Vocabulary Trainer */}
            <div
              ref={vocabSectionRef}
              className="section-card notebook-vocab-section"
            >
              <div className="notebook-vocab-header">
                <h3 className="section-heading" style={{ marginBottom: 0 }}>
                  <span>
                    {chPrefix} {selectedChapter.id} ·{' '}
                    {lang === 'es'
                      ? 'Vocabulario esencial'
                      : 'Essential Vocabulary'}
                  </span>
                </h3>

                <div
                  className="notebook-vocab-seg"
                  role="tablist"
                  aria-label={t(UI_TEXT.ariaNotebookVocabMode, lang)}
                >
                  <button
                    id="btn-notebook-vocab-list"
                    type="button"
                    role="tab"
                    aria-selected={vocabMode === 'list'}
                    className={`notebook-vocab-seg-btn ${vocabMode === 'list' ? 'is-active' : ''}`}
                    onClick={() => {
                      if (vocabMode === 'list') return;
                      stopJapaneseSpeech();
                      setVocabMode('list');
                    }}
                  >
                    <List size={14} aria-hidden="true" />
                    <span>
                      {t(UI_TEXT.notebookVocabListTab, lang)} (
                      {selectedChapter.vocabList.length})
                    </span>
                  </button>
                  <button
                    id="btn-notebook-vocab-train"
                    type="button"
                    role="tab"
                    aria-selected={vocabMode === 'train'}
                    className={`notebook-vocab-seg-btn ${vocabMode === 'train' ? 'is-active' : ''}`}
                    onClick={() => {
                      if (vocabMode === 'train') return;
                      stopJapaneseSpeech();
                      setVocabMode('train');
                    }}
                  >
                    <GraduationCap size={14} aria-hidden="true" />
                    <span>{t(UI_TEXT.notebookVocabTrainTab, lang)}</span>
                  </button>
                </div>
              </div>

              {vocabMode === 'train' ? (
                <div className="notebook-vocab-trainer-slot">
                  <VocabTrainerView
                    activeChapter={activeChapter}
                    currentChapter={currentChapter}
                    lang={lang}
                    scriptLevel={scriptLevel}
                    audioEnabled={audioEnabled}
                    slowAudio={slowAudio}
                    srsItems={progress.srsItems}
                    onSaveVocabToSrs={onToggleSaveSrs}
                    onAwardXp={onAwardXp ?? NOOP_AWARD_XP}
                  />
                </div>
              ) : (
                <>
                  <div className="notebook-vocab-toolbar">
                    <div className="notebook-vocab-search-wrap">
                      <Search
                        size={14}
                        className="notebook-vocab-search-icon"
                        aria-hidden="true"
                      />
                      <input
                        id="notebook-vocab-search"
                        type="search"
                        className="notebook-vocab-search-input"
                        value={vocabSearch}
                        onChange={(e) => setVocabSearch(e.target.value)}
                        placeholder={t(
                          UI_TEXT.notebookVocabSearchPlaceholder,
                          lang
                        )}
                        aria-label={t(
                          UI_TEXT.notebookVocabSearchPlaceholder,
                          lang
                        )}
                      />
                      {vocabSearch && (
                        <button
                          type="button"
                          className="notebook-vocab-search-clear"
                          onClick={() => setVocabSearch('')}
                          aria-label={t(UI_TEXT.clearTray, lang)}
                        >
                          <X size={13} aria-hidden="true" />
                        </button>
                      )}
                    </div>

                    <div
                      className="notebook-vocab-pos-chips"
                      role="group"
                      aria-label={t(UI_TEXT.ariaNotebookVocabFilter, lang)}
                    >
                      {posFilterOptions.map((opt) => {
                        const count = vocabPosCounts[opt.id];
                        if (opt.id !== 'all' && count === 0) return null;
                        const isActive = vocabPosFilter === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            aria-pressed={isActive}
                            className={`notebook-vocab-pos-chip ${isActive ? 'is-active' : ''}`}
                            onClick={() => setVocabPosFilter(opt.id)}
                          >
                            <span>{t(UI_TEXT[opt.labelKey], lang)}</span>
                            <span className="notebook-vocab-pos-count">
                              {count}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {filteredVocabList.length === 0 ? (
                    <div className="notebook-vocab-empty" role="status">
                      <span>{t(UI_TEXT.notebookVocabNoMatches, lang)}</span>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => {
                          setVocabSearch('');
                          setVocabPosFilter('all');
                        }}
                      >
                        {t(UI_TEXT.notebookVocabResetFilter, lang)}
                      </button>
                    </div>
                  ) : (
                    <div className="vocab-grid">
                      {filteredVocabList.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          className="vocab-card"
                          onClick={() =>
                            speakJapanese(item.jp, {
                              slow: slowAudio,
                              enabled: audioEnabled,
                            })
                          }
                        >
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              width: '100%',
                              gap: 6,
                            }}
                          >
                            {item.verbGroup ? (
                              <span
                                className={`bridge-group-badge ${
                                  item.verbGroup === 'II'
                                    ? 'is-group-2'
                                    : item.verbGroup === 'III'
                                      ? 'is-group-3'
                                      : ''
                                }`}
                              >
                                {t(item.tag, lang)}
                              </span>
                            ) : (
                              <span className="vocab-tag">
                                {t(item.tag, lang)}
                              </span>
                            )}
                            <Volume2
                              size={13}
                              color="var(--indigo)"
                              aria-hidden="true"
                            />
                          </div>
                          <span className="vocab-jp">
                            <JpText
                              phrase={item.jp}
                              scriptLevel={scriptLevel}
                              interactiveKanji={false}
                            />
                          </span>
                          <span className="vocab-meaning">
                            {t(item.meaning, lang)}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Chapter 14 Preview · Verb Groups & て-Form Bridge (visible on Ch. 13 & Ch. 14) */}
            {showCh14Bridge && (
              <div className="section-card">
                <h3 className="section-heading" style={{ marginBottom: 6 }}>
                  <span>{t(UI_TEXT.ch14BridgeTitle, lang)}</span>
                </h3>
                <p
                  style={{
                    margin: '0 0 16px',
                    fontSize: 14,
                    color: 'var(--ink-secondary)',
                  }}
                >
                  {t(UI_TEXT.ch14BridgeSubtitle, lang)}
                </p>

                <div className="bridge-grid">
                  {CH14_BRIDGE_ITEMS.map((item) => (
                    <div key={item.id} className="bridge-card">
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 8,
                        }}
                      >
                        <span
                          className={`bridge-group-badge ${
                            item.verbGroup === 'II'
                              ? 'is-group-2'
                              : item.verbGroup === 'III'
                                ? 'is-group-3'
                                : ''
                          }`}
                        >
                          {t(UI_TEXT.verbGroupLabel, lang)} {item.verbGroup}
                        </span>
                        <button
                          type="button"
                          className="audio-btn"
                          aria-label={t(UI_TEXT.ariaListen, lang)}
                          onClick={() =>
                            speakJapanese(
                              `${item.masuForm.tts ?? item.masuForm.kana}、${item.ch14TeForm.tts ?? item.ch14TeForm.kana}`,
                              { slow: slowAudio, enabled: audioEnabled }
                            )
                          }
                        >
                          <Volume2 size={13} aria-hidden="true" />
                        </button>
                      </div>

                      <div style={{ fontWeight: 700, fontSize: 14 }}>
                        {t(item.meaning, lang)}
                      </div>

                      <div className="bridge-forms-row">
                        <button
                          type="button"
                          className="bridge-form-chip"
                          style={{ border: 'none', cursor: 'pointer' }}
                          title={t(UI_TEXT.ch14MasuCol, lang)}
                          onClick={() =>
                            speakJapanese(item.masuForm, {
                              slow: slowAudio,
                              enabled: audioEnabled,
                            })
                          }
                        >
                          <JpText
                            phrase={item.masuForm}
                            scriptLevel={scriptLevel}
                            interactiveKanji={false}
                          />
                        </button>
                        <span className="bridge-arrow" aria-hidden="true">
                          →
                        </span>
                        <button
                          type="button"
                          className="bridge-form-chip"
                          style={{ border: 'none', cursor: 'pointer' }}
                          title={t(UI_TEXT.ch14StemCol, lang)}
                          onClick={() =>
                            speakJapanese(item.ch13Stem, {
                              slow: slowAudio,
                              enabled: audioEnabled,
                            })
                          }
                        >
                          <JpText
                            phrase={item.ch13Stem}
                            scriptLevel={scriptLevel}
                            interactiveKanji={false}
                          />
                        </button>
                        <span className="bridge-arrow" aria-hidden="true">
                          →
                        </span>
                        <button
                          type="button"
                          className="bridge-form-chip is-te"
                          style={{ border: 'none', cursor: 'pointer' }}
                          title={t(UI_TEXT.ch14TeCol, lang)}
                          onClick={() =>
                            speakJapanese(item.ch14TeForm, {
                              slow: slowAudio,
                              enabled: audioEnabled,
                            })
                          }
                        >
                          <JpText
                            phrase={item.ch14TeForm}
                            scriptLevel={scriptLevel}
                            interactiveKanji={false}
                          />
                        </button>
                      </div>

                      <p className="bridge-rule">{t(item.rule, lang)}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        );
      })()}

      {/* Active-Recall SRS Quiz Overlay (Desktop Base UI Dialog + Mobile Vaul Sheet) */}
      <ResponsiveOverlay
        open={quizOpen && quizQueue.length > 0}
        onOpenChange={(next) => {
          if (!next) handleCloseQuiz();
        }}
        title={
          quizMode === 'warmup'
            ? t(UI_TEXT.srsMorningWarmup, lang)
            : t(UI_TEXT.srsPracticeDue, lang)
        }
        panelClassName="srs-quiz-panel"
        hideDefaultHeader
        handleOnly
        closeLabel={t(UI_TEXT.closeLabel, lang)}
      >
        {quizMode !== null && quizQueue.length > 0 && (
          <>
            <div className="modal-header">
              <div>
                <h3
                  id="srs-quiz-modal-title"
                  className="modal-title"
                  aria-hidden="true"
                >
                  {quizMode === 'warmup'
                    ? t(UI_TEXT.srsMorningWarmup, lang)
                    : t(UI_TEXT.srsPracticeDue, lang)}
                </h3>
                {!quizFinished && (
                  <p
                    style={{
                      margin: '4px 0 0',
                      fontSize: 13,
                      color: 'var(--ink-secondary)',
                    }}
                  >
                    {quizIdx + 1} / {quizQueue.length}
                  </p>
                )}
              </div>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={handleCloseQuiz}
              >
                <X size={14} aria-hidden="true" />
                {t(UI_TEXT.srsBackToNotebook, lang)}
              </button>
            </div>

            {quizFinished ? (
              <div style={{ textAlign: 'center', padding: '18px 8px' }}>
                <Sparkles
                  size={34}
                  color="var(--matcha)"
                  aria-hidden="true"
                  style={{ marginBottom: 8 }}
                />
                <h4 className="complete-title" style={{ marginTop: 4 }}>
                  {t(UI_TEXT.srsSessionDone, lang)}
                </h4>
                <p
                  style={{
                    color: 'var(--ink-secondary)',
                    fontSize: 15,
                    fontWeight: 600,
                    marginBottom: 20,
                  }}
                >
                  {quizFirstTryCorrect} / {quizQueue.length}
                </p>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleCloseQuiz}
                >
                  {t(UI_TEXT.srsBackToNotebook, lang)}
                </button>
              </div>
            ) : (
              currentQuizEntry && (
                <TileBuilder
                  key={`${quizSessionId}:${currentQuizEntry.challenge.id}`}
                  challenge={currentQuizEntry.challenge}
                  lang={lang}
                  scriptLevel={scriptLevel}
                  audioEnabled={audioEnabled}
                  slowAudio={slowAudio}
                  answerMode={answerMode}
                  onAnswerModeChange={onAnswerModeChange}
                  showTileGlosses={showTileGlosses}
                  onToggleTileGlosses={onToggleTileGlosses}
                  isSavedInSrs={Boolean(
                    progress.srsItems[currentQuizEntry.challenge.id]
                  )}
                  onToggleSaveSrs={handleQuizToggleSaveSrs}
                  onResult={handleQuizResult}
                  onNext={handleQuizNext}
                  stepProgress={{
                    current: quizIdx,
                    total: quizQueue.length,
                    itemIds: quizItemIds,
                    completedIds: quizCompletedIds,
                  }}
                />
              )
            )}
          </>
        )}
      </ResponsiveOverlay>
    </section>
  );
};
