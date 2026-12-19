import React, { useEffect, useMemo, useRef, useState } from 'react';
import { toast } from 'sonner';
import {
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Coffee,
  Download,
  Eye,
  EyeOff,
  Map as MapIcon,
  Play,
  RotateCcw,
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
} from '../types/game';
import { CH14_BRIDGE_ITEMS } from '../data/chapter13';
import {
  ALL_ARCADE_DRILLS,
  ALL_CHAPTERS_LIST,
  ALL_STORY_CHALLENGES,
  getChapterModule,
} from '../data/chapters';
import { UI_TEXT, t } from '../i18n/ui';
import { JpText } from './JpText';
import { ResponsiveOverlay } from './ResponsiveOverlay';
import { TileBuilder } from './TileBuilder';
import { speakJapanese } from '../utils/speech';
import {
  exportProgressJson,
  importProgressData,
  isSrsDue,
} from '../utils/storage';

interface NotebookViewProps {
  activeChapter: ChapterId;
  currentChapter: ChapterId;
  onOpenChapterMap: () => void;
  lang: Lang;
  scriptLevel: ScriptLevel;
  audioEnabled: boolean;
  slowAudio: boolean;
  answerMode: AnswerMode;
  onAnswerModeChange: (mode: AnswerMode) => void;
  showTileGlosses: boolean;
  onToggleTileGlosses: () => void;
  progress: UserProgress;
  onToggleSaveSrs: (challenge: GrammarChallenge, wasMistake: boolean) => void;
  onGradeSrs: (id: string, isCorrect: boolean) => void;
  onToggleSrsMastered: (id: string) => void;
  onChallengeResult: (
    challenge: GrammarChallenge,
    isCorrect: boolean,
    meta?: { goldHanko?: boolean }
  ) => void;
  onImportProgress: (next: UserProgress) => void;
  onResetProgress: () => void;
  focusChapter?: ChapterId | null;
  onConsumeFocusChapter?: () => void;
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
  onOpenChapterMap,
  lang,
  scriptLevel,
  audioEnabled,
  slowAudio,
  answerMode,
  onAnswerModeChange,
  showTileGlosses,
  onToggleTileGlosses,
  progress,
  onToggleSaveSrs,
  onGradeSrs,
  onToggleSrsMastered,
  onChallengeResult,
  onImportProgress,
  onResetProgress,
  focusChapter,
  onConsumeFocusChapter,
}) => {
  const [refChapterState, setRefChapterState] = useState<{
    base: ChapterId;
    chapter: ChapterId;
  }>(() => ({
    base: activeChapter,
    chapter: focusChapter ?? activeChapter,
  }));
  const refChapter =
    refChapterState.base === activeChapter
      ? refChapterState.chapter
      : activeChapter;
  const setRefChapter = (nextChapter: ChapterId) => {
    setRefChapterState({ base: activeChapter, chapter: nextChapter });
  };

  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [confirmingReset, setConfirmingReset] = useState(false);
  const [nowTs, setNowTs] = useState<number>(() => Date.now());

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

  const [grammarScrollTick, setGrammarScrollTick] = useState<number>(() =>
    focusChapter ? 1 : 0
  );
  const [prevFocusChapter, setPrevFocusChapter] = useState<ChapterId | null>(
    focusChapter ?? null
  );
  if ((focusChapter ?? null) !== prevFocusChapter) {
    setPrevFocusChapter(focusChapter ?? null);
    if (focusChapter) {
      setRefChapterState({ base: activeChapter, chapter: focusChapter });
      setGrammarScrollTick((tick) => tick + 1);
    }
  }

  // Consume focusChapter prop separately so clearing it does not cancel the scheduled grammar scroll
  useEffect(() => {
    if (!focusChapter) return;
    onConsumeFocusChapter?.();
  }, [focusChapter, onConsumeFocusChapter]);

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

  const resolveChallenge = (item: SrsItem): GrammarChallenge | null => {
    if (
      item.challengeSnapshot &&
      Array.isArray(item.challengeSnapshot.tiles) &&
      item.challengeSnapshot.tiles.length > 0
    ) {
      return item.challengeSnapshot;
    }
    return challengeById[item.id] ?? null;
  };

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
    const entries: SrsQuizEntry[] = [];
    for (const item of dueItems) {
      const ch = resolveChallenge(item);
      if (ch) {
        entries.push({ id: item.id, challenge: ch, isSrsCard: true });
      }
    }
    startQuizSession('due', entries);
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
            {dueItems.length > 0 && (
              <button
                id="srs-practice-due-btn"
                type="button"
                className="btn btn-primary btn-sm"
                onClick={handleStartDuePractice}
              >
                <Play size={14} aria-hidden="true" />
                {t(UI_TEXT.srsPracticeDue, lang)} ({dueItems.length})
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
                    <span className="grammar-tag">{item.grammarTag}</span>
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
                        {t(item.grammarNote, lang)}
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

      {/* Full-Book Chapter Reference Selector (Ch. 1–25) */}
      {(() => {
        const selectedChapter = getChapterModule(refChapter);
        const chPrefix = lang === 'es' ? 'Cap.' : 'Ch.';
        const showCh14Bridge = refChapter === 13 || refChapter === 14;
        return (
          <>
            <div className="notebook-ref-bar">
              <div
                className="notebook-chapter-controls"
                role="group"
                aria-label={t(UI_TEXT.ariaChapterSwitch, lang)}
              >
                <button
                  id="notebook-prev-ch"
                  type="button"
                  className="chapter-nav-arrow"
                  disabled={refChapter <= 1}
                  aria-label={
                    lang === 'es' ? 'Capítulo anterior' : 'Previous chapter'
                  }
                  onClick={() =>
                    setRefChapter(Math.max(1, refChapter - 1) as ChapterId)
                  }
                >
                  <ChevronLeft size={15} aria-hidden="true" />
                </button>

                <select
                  id="notebook-chapter-select"
                  className="notebook-chapter-select"
                  aria-label={t(UI_TEXT.ariaChapterSwitch, lang)}
                  value={refChapter}
                  onChange={(e) =>
                    setRefChapter(Number(e.target.value) as ChapterId)
                  }
                >
                  {ALL_CHAPTERS_LIST.map((ch) => (
                    <option key={ch.id} value={ch.id}>
                      {chPrefix} {ch.id} · {t(ch.title, lang)}
                    </option>
                  ))}
                </select>

                <button
                  id="notebook-next-ch"
                  type="button"
                  className="chapter-nav-arrow"
                  disabled={refChapter >= 25}
                  aria-label={
                    lang === 'es' ? 'Siguiente capítulo' : 'Next chapter'
                  }
                  onClick={() =>
                    setRefChapter(Math.min(25, refChapter + 1) as ChapterId)
                  }
                >
                  <ChevronRight size={15} aria-hidden="true" />
                </button>
              </div>

              <div className="notebook-ref-actions">
                {refChapter !== currentChapter && (
                  <button
                    id="notebook-jump-current-btn"
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => setRefChapter(currentChapter)}
                  >
                    <Bookmark size={13} aria-hidden="true" />
                    {t(UI_TEXT.currentClassBadge, lang)} {currentChapter}
                  </button>
                )}
                <button
                  id="notebook-open-map-btn"
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={onOpenChapterMap}
                >
                  <MapIcon size={13} aria-hidden="true" />
                  {t(UI_TEXT.openChapterMap, lang).replace(
                    '{n}',
                    String(refChapter)
                  )}
                </button>
              </div>
            </div>

            {/* Core Grammar Reference (Selected Chapter) */}
            <div
              ref={grammarSectionRef}
              className="section-card notebook-grammar-section"
            >
              <div className="notebook-section-intro">
                <h3 className="section-heading" style={{ marginBottom: 4 }}>
                  <span>
                    {chPrefix} {selectedChapter.id} ·{' '}
                    {lang === 'es' ? 'Gramática clave' : 'Core Grammar'}
                  </span>
                  <span className="grammar-tag">
                    {selectedChapter.keyPattern}
                  </span>
                </h3>
                <p className="notebook-chapter-summary">
                  {t(selectedChapter.grammarSummary, lang)}
                </p>
              </div>
              <div className="grammar-cards-grid">
                {selectedChapter.grammarPatterns.map((gp) => (
                  <div key={gp.id} className="grammar-ref-card">
                    <span className="grammar-formula">{gp.formula}</span>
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

            {/* Essential Vocabulary Grid (Selected Chapter) */}
            <div className="section-card">
              <h3 className="section-heading">
                <span>
                  {chPrefix} {selectedChapter.id} ·{' '}
                  {lang === 'es'
                    ? 'Vocabulario esencial'
                    : 'Essential Vocabulary'}
                </span>
                <span className="grammar-tag">
                  {selectedChapter.vocabList.length}{' '}
                  {lang === 'es' ? 'palabras' : 'words'}
                </span>
              </h3>
              <div className="vocab-grid">
                {selectedChapter.vocabList.map((item) => (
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
                        <span className="vocab-tag">{t(item.tag, lang)}</span>
                      )}
                      <Volume2
                        size={13}
                        color="var(--indigo)"
                        aria-hidden="true"
                      />
                    </div>
                    <span className="vocab-jp">
                      <JpText phrase={item.jp} scriptLevel={scriptLevel} />
                    </span>
                    <span className="vocab-meaning">
                      {t(item.meaning, lang)}
                    </span>
                  </button>
                ))}
              </div>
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
