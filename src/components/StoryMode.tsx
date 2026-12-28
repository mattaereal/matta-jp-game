import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  Camera,
  Check,
  CheckCircle2,
  Compass,
  Eye,
  EyeOff,
  Lightbulb,
  Lock,
  MapPin,
  MessageCircle,
  Pencil,
  Pin,
  RotateCcw,
  Sparkles,
  Stamp,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import type {
  AnswerMode,
  BilingualText,
  ChapterId,
  DesireOption,
  GrammarChallenge,
  JpPhrase,
  Lang,
  SceneHotspot,
  ScriptLevel,
  UserProgress,
} from '../types/game';
import { ALL_CHAPTERS_MAP, getStoryActChallenges } from '../data/chapters';
import { CHARACTERS } from '../data/characters';
import { UI_TEXT, t } from '../i18n/ui';
import { JpText } from './JpText';
import { ResponsiveOverlay } from './ResponsiveOverlay';
import { SakuraOverlay } from './SakuraOverlay';
import { TileBuilder } from './TileBuilder';
import { VoicePracticeButton } from './VoicePracticeButton';
import { resolveAssetUrl } from '../utils/assets';
import { triggerCelebrationBurst } from '../utils/celebration';
import { speakJapanese } from '../utils/speech';

export interface StoryModeProps {
  activeChapter: ChapterId;
  currentChapter: ChapterId;
  onChapterChange: (chapter: ChapterId) => void;
  onSetCurrentChapter: (chapter: ChapterId) => void;
  lang: Lang;
  scriptLevel: ScriptLevel;
  audioEnabled: boolean;
  slowAudio: boolean;
  answerMode: AnswerMode;
  onAnswerModeChange: (mode: AnswerMode) => void;
  hideTranslation: boolean;
  onToggleHideTranslation: () => void;
  showTileGlosses: boolean;
  onToggleTileGlosses: () => void;
  progress: UserProgress;
  onDiscoverHotspot: (hotspotId: string) => void;
  onSolvePuzzle: (puzzleId: string, stampId?: string) => void;
  onChooseDesire: (actId: string, optionId: string) => void;
  onEarnStamp: (stampId: string) => void;
  onToggleSaveSrs: (challenge: GrammarChallenge, wasMistake: boolean) => void;
  onChallengeResult: (
    challenge: GrammarChallenge,
    isCorrect: boolean,
    meta?: { goldHanko?: boolean }
  ) => void;
  onGoToArcade: () => void;
}

type StoryPhase = 'intro' | 'branch' | 'dialogue' | 'complete';

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function seededShuffleArray<T>(items: readonly T[], seed: number): T[] {
  const arr = [...items];
  let s = seed >>> 0 || 1;
  for (let i = arr.length - 1; i > 0; i--) {
    s = (s + 0x6d2b79f5) >>> 0;
    let tVal = Math.imul(s ^ (s >>> 15), 1 | s);
    tVal = (tVal + Math.imul(tVal ^ (tVal >>> 7), 61 | tVal)) ^ tVal;
    const rand = ((tVal ^ (tVal >>> 14)) >>> 0) / 4294967296;
    const j = Math.floor(rand * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Detects generic positional labels like `Button 1 / 2 / 3` or `Clue A / B / C`
 * so shuffled options preserve sequential visual slot numbering without leaking
 * the original unshuffled index.
 */
function hasOrdinalSlotLabels(
  options: readonly { label: BilingualText }[]
): boolean {
  if (options.length < 2) return false;
  const checkLang = (lang: Lang): boolean => {
    const first = options[0].label[lang].trim();
    const numMatch = first.match(/^(.+\s)1$/);
    if (numMatch) {
      const prefix = numMatch[1];
      return options.every(
        (opt, idx) => opt.label[lang].trim() === `${prefix}${idx + 1}`
      );
    }
    const alphaMatch = first.match(/^(.+\s)A$/);
    if (alphaMatch) {
      const prefix = alphaMatch[1];
      return options.every(
        (opt, idx) =>
          opt.label[lang].trim() ===
          `${prefix}${String.fromCharCode(65 + idx)}`
      );
    }
    return false;
  };
  return checkLang('en') && checkLang('es');
}

export const StoryMode: React.FC<StoryModeProps> = ({
  activeChapter,
  currentChapter,
  onChapterChange,
  onSetCurrentChapter,
  lang,
  scriptLevel,
  audioEnabled,
  slowAudio,
  answerMode,
  onAnswerModeChange,
  hideTranslation,
  onToggleHideTranslation,
  showTileGlosses,
  onToggleTileGlosses,
  progress,
  onDiscoverHotspot,
  onSolvePuzzle,
  onChooseDesire,
  onEarnStamp,
  onToggleSaveSrs,
  onChallengeResult,
  onGoToArcade,
}) => {
  const [actIndex, setActIndex] = useState(0);
  const [subMode, setSubMode] = useState<'dialogue' | 'explore'>('dialogue');
  const [phase, setPhase] = useState<StoryPhase>('intro');
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [solvedCurrentChallenge, setSolvedCurrentChallenge] = useState(false);
  const [selectedHotspot, setSelectedHotspot] = useState<SceneHotspot | null>(
    null
  );
  const [puzzleSelections, setPuzzleSelections] = useState<
    Record<string, string>
  >({});
  const [peekedLines, setPeekedLines] = useState<Record<string, boolean>>({});
  const [stampBookOpen, setStampBookOpen] = useState(false);
  const [voiceFeedbackSlot, setVoiceFeedbackSlot] =
    useState<HTMLDivElement | null>(null);

  const bgWrapperRef = useRef<HTMLDivElement | null>(null);
  const lastSpokenKeyRef = useRef<string | null>(null);

  const chapter = ALL_CHAPTERS_MAP[activeChapter];
  const acts = chapter.acts;
  const closingLines = chapter.closingLines;

  const act = acts[actIndex] ?? acts[0];
  const speaker = CHARACTERS[act.characterId];

  const actChallenges = useMemo(
    () => getStoryActChallenges(act, progress.chosenDesires),
    [act, progress.chosenDesires]
  );

  const safeChallengeIdx = Math.min(
    challengeIdx,
    Math.max(0, actChallenges.length - 1)
  );
  const currentChallenge = actChallenges[safeChallengeIdx];

  const chosenDesireForAct = useMemo(() => {
    const chosenId = progress.chosenDesires[act.id];
    return act.branchPoint?.options.find((opt) => opt.id === chosenId) ?? null;
  }, [act, progress.chosenDesires]);

  const carriedKeepsakes = useMemo(() => {
    const items: Array<{ actId: string; option: DesireOption }> = [];
    for (const storyAct of acts) {
      const optId = progress.chosenDesires[storyAct.id];
      const opt = storyAct.branchPoint?.options.find((o) => o.id === optId);
      if (opt) {
        items.push({ actId: storyAct.id, option: opt });
      }
    }
    return items;
  }, [acts, progress.chosenDesires]);

  const allStamps = useMemo(() => {
    const actStamps = acts.map((storyAct) => ({
      id: storyAct.id,
      seal: `第${storyAct.actNumber}幕`,
      label: storyAct.stampTitle ?? storyAct.location,
      earned: progress.stamps.includes(storyAct.id),
    }));

    const puzzleStamps: Array<{
      id: string;
      seal: string;
      label: BilingualText;
      earned: boolean;
    }> = [];

    for (const storyAct of acts) {
      for (const hs of storyAct.hotspots) {
        if (!hs.puzzle) continue;
        const stampId = `puzzle-${hs.id}`;
        const seal =
          hs.puzzle.type === 'vending'
            ? '自販'
            : hs.puzzle.type === 'clue'
              ? '案内'
              : '撮影';
        puzzleStamps.push({
          id: stampId,
          seal,
          label: hs.puzzle.rewardStamp,
          earned:
            progress.stamps.includes(stampId) ||
            progress.solvedPuzzleIds.includes(hs.id),
        });
      }
    }

    return [...actStamps, ...puzzleStamps];
  }, [acts, progress.solvedPuzzleIds, progress.stamps]);

  const earnedStampCount = allStamps.filter((s) => s.earned).length;

  const discoveredInAct = act.hotspots.filter((h) =>
    progress.discoveredHotspotIds.includes(h.id)
  ).length;

  const isActCompleted = (idx: number) => {
    const targetAct = acts[idx];
    if (progress.stamps.includes(targetAct.id)) return true;
    const challenges = getStoryActChallenges(targetAct, progress.chosenDesires);
    return challenges.every((c) =>
      progress.completedChallengeIds.includes(c.id)
    );
  };

  const activeDialogueLine = useMemo<{
    jp: JpPhrase;
    tr?: BilingualText;
  }>(() => {
    if (phase === 'intro') {
      return {
        jp: act.introLine,
        tr: act.introTranslation,
      };
    }

    if (phase === 'branch' && act.branchPoint) {
      return {
        jp: act.branchPoint.promptJp ?? act.introLine,
        tr: act.branchPoint.prompt,
      };
    }

    if (phase === 'complete') {
      const closing = closingLines[act.id];
      if (closing) {
        return closing;
      }
      return {
        jp: act.introLine,
        tr: act.introTranslation,
      };
    }

    if (solvedCurrentChallenge && currentChallenge?.successReaction) {
      return {
        jp: currentChallenge.successReaction.jp,
        tr: currentChallenge.successReaction.translation,
      };
    }

    if (currentChallenge?.npcLine) {
      return {
        jp: currentChallenge.npcLine,
        tr: currentChallenge.npcTranslation,
      };
    }

    return {
      jp: act.introLine,
      tr: act.introTranslation,
    };
  }, [act, closingLines, currentChallenge, phase, solvedCurrentChallenge]);

  const currentLineKey = `${act.id}:${phase}:${currentChallenge?.id ?? 'none'}:${
    solvedCurrentChallenge ? 'reaction' : 'prompt'
  }`;
  const currentPromptLineKey = `${act.id}:dialogue:${
    currentChallenge?.id ?? 'none'
  }:prompt`;
  const isCurrentLinePeeked = Boolean(peekedLines[currentLineKey]);
  const usedTranslationPeekForChallenge = Boolean(
    peekedLines[currentPromptLineKey]
  );

  const speakerVoiceGender: 'male' | 'female' =
    speaker.id === 'kenji' ? 'male' : 'female';

  // Auto-speak active NPC dialogue line when entering intro, branch, new challenge, reaction, or completion
  useEffect(() => {
    if (subMode !== 'dialogue' || stampBookOpen || !audioEnabled) return;
    if (lastSpokenKeyRef.current === currentLineKey) return;
    lastSpokenKeyRef.current = currentLineKey;
    speakJapanese(activeDialogueLine.jp, {
      slow: slowAudio,
      enabled: true,
      voiceGender: speakerVoiceGender,
      delayMs: 380,
    });
  }, [
    activeDialogueLine.jp,
    audioEnabled,
    currentLineKey,
    slowAudio,
    speakerVoiceGender,
    stampBookOpen,
    subMode,
  ]);

  const handleSelectAct = (idx: number) => {
    setActIndex(idx);
    setPhase('intro');
    setChallengeIdx(0);
    setSolvedCurrentChallenge(false);
    setSelectedHotspot(null);
    setSubMode('dialogue');
    lastSpokenKeyRef.current = null;
  };

  const handleStartConversation = () => {
    setSubMode('dialogue');
    setChallengeIdx(0);
    setSolvedCurrentChallenge(false);
    if (act.branchPoint && !progress.chosenDesires[act.id]) {
      setPhase('branch');
    } else {
      setPhase('dialogue');
    }
  };

  const handlePickDesire = (option: DesireOption) => {
    onChooseDesire(act.id, option.id);
    if (audioEnabled) {
      speakJapanese(option.itemJp, { slow: slowAudio, enabled: true });
    }
    setChallengeIdx(0);
    setSolvedCurrentChallenge(false);
    setPhase('dialogue');
    lastSpokenKeyRef.current = null;
  };

  const handleHotspotClick = (hs: SceneHotspot) => {
    setSelectedHotspot(hs);
    onDiscoverHotspot(hs.id);
    speakJapanese(hs.example, { slow: slowAudio, enabled: audioEnabled });
  };

  const handlePuzzleOptionClick = (
    hs: SceneHotspot,
    optionId: string,
    isCorrect: boolean,
    optionJp?: JpPhrase
  ) => {
    setPuzzleSelections((prev) => ({ ...prev, [hs.id]: optionId }));
    if (optionJp && audioEnabled) {
      speakJapanese(optionJp, { slow: slowAudio, enabled: true });
    }
    if (isCorrect) {
      onSolvePuzzle(hs.id, `puzzle-${hs.id}`);
    }
  };

  const handleChallengeResult = (
    challenge: GrammarChallenge,
    isCorrect: boolean,
    meta?: { goldHanko?: boolean }
  ) => {
    onChallengeResult(challenge, isCorrect, meta);
    if (isCorrect) {
      setSolvedCurrentChallenge(true);
    }
  };

  const handleNextChallenge = () => {
    setSolvedCurrentChallenge(false);
    if (safeChallengeIdx < actChallenges.length - 1) {
      setChallengeIdx(safeChallengeIdx + 1);
    } else {
      const isFinalChapter25Act =
        activeChapter === 25 && actIndex === acts.length - 1;
      setPhase('complete');
      onEarnStamp(act.id);
      triggerCelebrationBurst(isFinalChapter25Act ? 'graduation' : 'sakura');
    }
  };

  const handleToggleTranslation = () => {
    setPeekedLines({});
    onToggleHideTranslation();
  };

  const handlePeekLine = () => {
    setPeekedLines((prev) => ({ ...prev, [currentLineKey]: true }));
  };

  // Ref-based parallax using CSS custom properties (zero React re-renders)
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!bgWrapperRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    bgWrapperRef.current.style.setProperty('--px', `${(-nx * 12).toFixed(2)}px`);
    bgWrapperRef.current.style.setProperty('--py', `${(-ny * 8).toFixed(2)}px`);
  };

  const handleMouseLeave = () => {
    if (!bgWrapperRef.current) return;
    bgWrapperRef.current.style.setProperty('--px', '0px');
    bgWrapperRef.current.style.setProperty('--py', '0px');
  };

  const tintByAct: 'sakura' | 'golden' | 'warm' | 'rain' =
    chapter.id === 13
      ? actIndex === 0
        ? 'sakura'
        : actIndex === 1
          ? 'warm'
          : 'golden'
      : chapter.sceneTint;
  const canChangeDesireChoice = Boolean(
    act.branchPoint && subMode === 'dialogue' && phase === 'dialogue'
  );

  const selectedHotspotPuzzle = selectedHotspot?.puzzle;
  const displayedPuzzleOptions = useMemo(() => {
    if (!selectedHotspot || !selectedHotspotPuzzle) return [];
    const shuffled = seededShuffleArray(
      selectedHotspotPuzzle.options,
      hashString(`${act.id}:${selectedHotspot.id}`)
    );
    if (!hasOrdinalSlotLabels(selectedHotspotPuzzle.options)) {
      return shuffled;
    }
    return shuffled.map((opt, idx) => ({
      ...opt,
      label: selectedHotspotPuzzle.options[idx]?.label ?? opt.label,
    }));
  }, [act.id, selectedHotspot, selectedHotspotPuzzle]);
  const isSelectedPuzzleSolved = selectedHotspot
    ? progress.solvedPuzzleIds.includes(selectedHotspot.id)
    : false;
  const selectedPuzzleOptionId = selectedHotspot
    ? puzzleSelections[selectedHotspot.id]
    : undefined;
  const selectedPuzzleOption = selectedHotspotPuzzle?.options.find(
    (opt) => opt.id === selectedPuzzleOptionId
  );
  const solvedPuzzleCorrectOption = selectedHotspotPuzzle?.options.find(
    (opt) => opt.isCorrect
  );

  const isCurrentClassChapter = activeChapter === currentChapter;
  const singleActDone = acts.length === 1 ? isActCompleted(0) : false;

  return (
    <section className="story-layout">
      {/* Slim 1-line Story Bar: Act tabs on left, Dialogue/Explore + Stamp Book on right */}
      <div className="act-strip">
        <div className="act-strip-left">
          {acts.length > 1 ? (
            <div
              className="act-pills"
              role="tablist"
              aria-label={t(UI_TEXT.ariaStoryActs, lang)}
            >
              {acts.map((item, idx) => {
                const done = isActCompleted(idx);
                const active = idx === actIndex;
                return (
                  <button
                    key={item.id}
                    id={`act-tab-${idx + 1}`}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    title={t(item.location, lang)}
                    className={`act-pill ${active ? 'is-active' : ''} ${
                      done ? 'is-done' : ''
                    }`}
                    onClick={() => handleSelectAct(idx)}
                  >
                    <span className="act-pill-num">
                      {done ? <Check size={12} /> : item.actNumber}
                    </span>
                    <span className="act-pill-label">
                      {t(item.location, lang)}
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="story-single-act-meta">
              <span
                className={`story-location-pill ${singleActDone ? 'is-done' : ''}`}
              >
                {singleActDone ? (
                  <Check size={12} aria-hidden="true" />
                ) : (
                  <MapPin size={12} aria-hidden="true" />
                )}
                <span>{t(act.location, lang)}</span>
              </span>

              {isCurrentClassChapter ? (
                <span className="chapter-class-chip is-current">
                  <Bookmark size={11} aria-hidden="true" />
                  <span>{t(UI_TEXT.statusCurrent, lang)}</span>
                </span>
              ) : (
                <button
                  type="button"
                  className="chapter-pin-inline"
                  title={t(UI_TEXT.setCurrentChapter, lang)}
                  onClick={() => onSetCurrentChapter(activeChapter)}
                >
                  <Pin size={11} aria-hidden="true" />
                  <span>
                    {lang === 'es' ? 'Marcar clase' : 'Set as Class'}
                  </span>
                </button>
              )}
            </div>
          )}
        </div>

        <div className="act-strip-right">
          <div className="submode-switch">
            <button
              id="submode-dialogue"
              type="button"
              className={`submode-btn ${subMode === 'dialogue' ? 'is-active' : ''}`}
              aria-pressed={subMode === 'dialogue'}
              aria-label={t(UI_TEXT.dialogueTab, lang)}
              title={t(UI_TEXT.dialogueTab, lang)}
              onClick={() => setSubMode('dialogue')}
            >
              <MessageCircle size={14} aria-hidden="true" />
              <span className="submode-label">
                {t(UI_TEXT.dialogueTab, lang)}
              </span>
            </button>
            <button
              id="submode-explore"
              type="button"
              className={`submode-btn ${subMode === 'explore' ? 'is-active' : ''}`}
              aria-pressed={subMode === 'explore'}
              aria-label={`${t(UI_TEXT.exploreTab, lang)} (${discoveredInAct}/${act.hotspots.length})`}
              title={`${t(UI_TEXT.exploreTab, lang)} (${discoveredInAct}/${act.hotspots.length})`}
              onClick={() => setSubMode('explore')}
            >
              <Compass size={14} aria-hidden="true" />
              <span className="submode-label">
                {t(UI_TEXT.exploreTab, lang)} ({discoveredInAct}/
                {act.hotspots.length})
              </span>
            </button>
          </div>

          <button
            id="btn-stamp-book"
            type="button"
            className="btn btn-secondary btn-sm stamp-book-trigger"
            aria-label={`${t(UI_TEXT.stampBookButton, lang)} (${earnedStampCount}/${allStamps.length})`}
            title={`${t(UI_TEXT.stampBookButton, lang)} (${earnedStampCount}/${allStamps.length})`}
            onClick={() => setStampBookOpen(true)}
          >
            <BookOpen size={14} aria-hidden="true" className="stamp-book-icon-desktop" />
            <Stamp size={13} aria-hidden="true" className="stamp-book-icon-mobile" />
            <span className="stamp-book-text">
              <span className="stamp-book-label">
                {t(UI_TEXT.stampBookButton, lang)}{' '}
              </span>
              <span className="stamp-book-paren" aria-hidden="true">
                (
              </span>
              <span className="stamp-book-count">
                {earnedStampCount}/{allStamps.length}
              </span>
              <span className="stamp-book-paren" aria-hidden="true">
                )
              </span>
            </span>
          </button>
        </div>
      </div>

      {/* Unified Side-by-Side Visual Novel Canvas */}
      <div className="vn-stage-grid">
        {/* LEFT COLUMN: Unified Visual Novel Card (16:9 Scene + Integrated Character Dialogue) */}
        <div className="vn-stage-column">
          <div className="vn-unified-card">
            <div
              className="scene-stage-card"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              <div ref={bgWrapperRef} className="scene-bg-wrapper">
                <img
                  src={resolveAssetUrl(act.backgroundUrl)}
                  alt={t(act.title, lang)}
                  className="scene-bg-img"
                  draggable={false}
                />
              </div>
              <div className="scene-vignette" />
              <SakuraOverlay tint={tintByAct} />

              {/* Camera viewfinder overlay when inspecting Act 3 camera puzzle */}
              {subMode === 'explore' &&
                selectedHotspotPuzzle?.type === 'camera' && (
                  <div className="viewfinder-frame" aria-hidden="true" />
                )}

              {/* Scene Top Bar: Location on left, Keepsake + Stamps on right */}
              <div className="scene-top-bar">
                <div className="scene-location-tag">
                  <MapPin
                    size={13}
                    color="var(--vermilion)"
                    style={{ flexShrink: 0 }}
                    aria-hidden="true"
                  />
                  <span className="scene-location-title">
                    <JpText phrase={act.titleJp} scriptLevel={scriptLevel} />
                  </span>
                  <span className="scene-location-sub">
                    · {t(act.timeOfDay, lang)}
                  </span>
                </div>

                <div className="scene-top-right">
                  {carriedKeepsakes.map(({ actId, option }) => (
                    <span
                      key={`${actId}-${option.id}`}
                      className="scene-keepsake-pill"
                      title={`${t(UI_TEXT.keepsakeLabel, lang)}: ${t(option.keepsakeNote, lang)}`}
                    >
                      <span aria-hidden="true">{option.icon}</span>
                      <span className="scene-keepsake-text">
                        {t(option.label, lang)}
                      </span>
                      {canChangeDesireChoice && actId === act.id && (
                        <button
                          type="button"
                          className="scene-keepsake-edit"
                          aria-label={t(UI_TEXT.changeChoice, lang)}
                          title={t(UI_TEXT.changeChoice, lang)}
                          onClick={() => {
                            setSolvedCurrentChallenge(false);
                            setPhase('branch');
                          }}
                        >
                          <Pencil size={11} aria-hidden="true" />
                        </button>
                      )}
                    </span>
                  ))}

                  <button
                    type="button"
                    className="scene-stamp-counter"
                    onClick={() => setStampBookOpen(true)}
                    aria-label={t(UI_TEXT.stampBookTitle, lang)}
                  >
                    <Stamp size={13} />
                    <span>
                      <span className="scene-stamp-label">
                        {t(UI_TEXT.stampsCollected, lang)}:{' '}
                      </span>
                      {discoveredInAct}/{act.hotspots.length}
                    </span>
                  </button>
                </div>
              </div>

              {/* Point & Click Hotspots (visible in Explore mode) */}
              {subMode === 'explore' &&
                act.hotspots.map((hs) => {
                  const isDiscovered = progress.discoveredHotspotIds.includes(
                    hs.id
                  );
                  const isSelected = selectedHotspot?.id === hs.id;
                  const hasPuzzle = Boolean(hs.puzzle);
                  const isPuzzleDone = progress.solvedPuzzleIds.includes(hs.id);
                  const pinClasses = [
                    'hotspot-pin',
                    isDiscovered ? 'is-discovered' : '',
                    isSelected ? 'is-selected' : '',
                    hasPuzzle ? 'has-puzzle' : '',
                    hs.x < 22 ? 'align-left' : '',
                    hs.x > 78 ? 'align-right' : '',
                    hs.y > 72 ? 'align-top' : '',
                  ]
                    .filter(Boolean)
                    .join(' ');

                  return (
                    <button
                      key={hs.id}
                      id={`hotspot-${hs.id}`}
                      type="button"
                      className={pinClasses}
                      style={{ left: `${hs.x}%`, top: `${hs.y}%` }}
                      aria-pressed={isSelected}
                      aria-label={`${t(hs.label, lang)}${
                        hasPuzzle ? ` · ${t(UI_TEXT.puzzleTitle, lang)}` : ''
                      }`}
                      onClick={() => handleHotspotClick(hs)}
                    >
                      <span className="hotspot-dot-wrap">
                        <span className="hotspot-ring" />
                        <span className="hotspot-dot">
                          {isPuzzleDone || (isDiscovered && !hasPuzzle) ? (
                            <Check size={14} />
                          ) : hs.puzzle?.type === 'camera' ? (
                            <Camera size={13} />
                          ) : (
                            <Sparkles size={13} />
                          )}
                        </span>
                      </span>
                      <span className="hotspot-label">{t(hs.label, lang)}</span>
                    </button>
                  );
                })}
            </div>

            {/* Integrated Character Dialogue Panel anchored seamlessly below the 16:9 artwork */}
            {subMode === 'dialogue' ? (
              <div
                className="vn-dialogue-panel"
                style={
                  {
                    '--speaker-accent': speaker.accentColor,
                  } as React.CSSProperties
                }
              >
                <div
                  key={speaker.id}
                  className="vn-portrait-frame"
                  style={{ borderColor: speaker.accentColor }}
                >
                  <img
                    src={resolveAssetUrl(speaker.portraitUrl)}
                    alt={speaker.name}
                    className="vn-portrait-img"
                  />
                </div>

                <div className="vn-dialogue-body">
                  <div className="vn-speaker-row">
                    <span className="vn-speaker-name">
                      <span
                        className="vn-speaker-dot"
                        style={{ background: speaker.accentColor }}
                      />
                      <span>{speaker.name}</span>
                      <span className="vn-speaker-role">
                        · <JpText phrase={speaker.nameJp} scriptLevel={scriptLevel} />{' '}
                        · {t(speaker.role, lang)}
                      </span>
                    </span>

                    <div className="action-group" style={{ gap: 6 }}>
                      <button
                        id="btn-toggle-translation"
                        type="button"
                        className={`peek-btn ${hideTranslation ? 'is-active' : ''}`}
                        aria-pressed={hideTranslation}
                        aria-label={t(
                          hideTranslation
                            ? UI_TEXT.showTranslation
                            : UI_TEXT.hideTranslation,
                          lang
                        )}
                        title={t(
                          hideTranslation
                            ? UI_TEXT.showTranslation
                            : UI_TEXT.hideTranslation,
                          lang
                        )}
                        onClick={handleToggleTranslation}
                      >
                        {hideTranslation ? (
                          <Eye size={12} aria-hidden="true" />
                        ) : (
                          <EyeOff size={12} aria-hidden="true" />
                        )}
                        {t(
                          hideTranslation
                            ? UI_TEXT.translationToggleShow
                            : UI_TEXT.translationToggleHide,
                          lang
                        )}
                      </button>
                      <button
                        type="button"
                        className="audio-btn"
                        aria-label={t(UI_TEXT.ariaListen, lang)}
                        onClick={() =>
                          speakJapanese(activeDialogueLine.jp, {
                            slow: slowAudio,
                            enabled: true,
                            voiceGender: speakerVoiceGender,
                          })
                        }
                      >
                        <Volume2 size={13} aria-hidden="true" />
                        {t(UI_TEXT.listen, lang)}
                      </button>
                      <VoicePracticeButton
                        target={activeDialogueLine.jp}
                        lang={lang}
                        scriptLevel={scriptLevel}
                        slowAudio={slowAudio}
                        voiceGender={speakerVoiceGender}
                        compact={true}
                        resultContainer={voiceFeedbackSlot}
                      />
                    </div>
                  </div>

                  <div className="vn-line-jp">
                    <JpText
                      phrase={activeDialogueLine.jp}
                      scriptLevel={scriptLevel}
                    />
                  </div>

                  {activeDialogueLine.tr && (
                    <div className="vn-line-tr-row">
                      <div
                        className={`vn-line-tr ${
                          hideTranslation
                            ? `vn-tr-blurred ${isCurrentLinePeeked ? 'is-revealed' : ''}`
                            : ''
                        }`}
                        title={
                          hideTranslation && !isCurrentLinePeeked
                            ? t(UI_TEXT.tapToRevealTranslation, lang)
                            : undefined
                        }
                        onClick={
                          hideTranslation && !isCurrentLinePeeked
                            ? handlePeekLine
                            : undefined
                        }
                        role={
                          hideTranslation && !isCurrentLinePeeked
                            ? 'button'
                            : undefined
                        }
                        tabIndex={
                          hideTranslation && !isCurrentLinePeeked
                            ? 0
                            : undefined
                        }
                        onKeyDown={
                          hideTranslation && !isCurrentLinePeeked
                            ? (e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault();
                                  handlePeekLine();
                                }
                              }
                            : undefined
                        }
                      >
                        {t(activeDialogueLine.tr, lang)}
                      </div>
                    </div>
                  )}

                  <div
                    ref={setVoiceFeedbackSlot}
                    className="vn-voice-feedback-slot"
                  />
                </div>
              </div>
            ) : (
              <div className="vn-explore-footer">
                <div className="vn-explore-footer-hint">
                  <Compass
                    size={16}
                    color="var(--vermilion)"
                    style={{ flexShrink: 0 }}
                  />
                  <span>{t(UI_TEXT.exploreHint, lang)}</span>
                </div>
                <span className="context-badge">
                  {discoveredInAct}/{act.hotspots.length}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Interactive Japanese Deck aligned cleanly at the same top edge */}
        <div className="vn-action-column">
          {subMode === 'explore' ? (
            <div className="explore-panel">
              {selectedHotspot ? (
                <div className="explore-panel-stack">
                  <div className="explore-word-row">
                    <span className="explore-word-jp">
                      <JpText
                        phrase={selectedHotspot.word}
                        scriptLevel={scriptLevel}
                      />
                    </span>
                    <span className="explore-word-meaning">
                      {t(selectedHotspot.label, lang)}
                    </span>
                    <button
                      type="button"
                      className="audio-btn"
                      aria-label={t(UI_TEXT.ariaListen, lang)}
                      onClick={() =>
                        speakJapanese(selectedHotspot.example, {
                          slow: slowAudio,
                          enabled: true,
                        })
                      }
                    >
                      <Volume2 size={13} />
                      {t(UI_TEXT.listen, lang)}
                    </button>
                  </div>

                  <div className="explore-example-box">
                    <div className="explore-example-jp">
                      <JpText
                        phrase={selectedHotspot.example}
                        scriptLevel={scriptLevel}
                      />
                    </div>
                    <div className="explore-example-tr">
                      {t(selectedHotspot.exampleTranslation, lang)}
                    </div>
                  </div>

                  <div className="explore-tip">
                    <Lightbulb
                      size={15}
                      color="var(--ochre)"
                      style={{ flexShrink: 0, marginTop: 2 }}
                    />
                    <span>{t(selectedHotspot.grammarTip, lang)}</span>
                  </div>

                  {/* Interactive Hotspot Micro-Puzzle */}
                  {selectedHotspotPuzzle && (
                    <div
                      className={`hotspot-puzzle-box ${
                        isSelectedPuzzleSolved ? 'is-solved' : ''
                      }`}
                    >
                      <div className="puzzle-header">
                        <span className="puzzle-badge">
                          {selectedHotspotPuzzle.type === 'camera' ? (
                            <Camera size={13} />
                          ) : (
                            <Sparkles size={13} />
                          )}
                          {isSelectedPuzzleSolved
                            ? t(UI_TEXT.puzzleSolvedBadge, lang)
                            : t(UI_TEXT.puzzleTitle, lang)}
                        </span>
                        {selectedHotspotPuzzle.promptJp && (
                          <button
                            type="button"
                            className="audio-btn"
                            aria-label={t(UI_TEXT.ariaListen, lang)}
                            onClick={() =>
                              speakJapanese(selectedHotspotPuzzle.promptJp!, {
                                slow: slowAudio,
                                enabled: true,
                                voiceGender: speakerVoiceGender,
                              })
                            }
                          >
                            <Volume2 size={13} />
                            {t(UI_TEXT.listen, lang)}
                          </button>
                        )}
                      </div>

                      {selectedHotspotPuzzle.type === 'camera' ? (
                        <div className="viewfinder-frame">
                          <p className="puzzle-prompt">
                            {t(selectedHotspotPuzzle.prompt, lang)}
                          </p>
                          {selectedHotspotPuzzle.promptJp && (
                            <div
                              style={{
                                fontFamily: 'var(--font-jp)',
                                fontSize: 16,
                                fontWeight: 600,
                                color: 'var(--ink-primary)',
                              }}
                            >
                              <JpText
                                phrase={selectedHotspotPuzzle.promptJp}
                                scriptLevel={scriptLevel}
                              />
                            </div>
                          )}
                        </div>
                      ) : (
                        <>
                          <p className="puzzle-prompt">
                            {t(selectedHotspotPuzzle.prompt, lang)}
                          </p>
                          {selectedHotspotPuzzle.promptJp && (
                            <div
                              style={{
                                fontFamily: 'var(--font-jp)',
                                fontSize: 16,
                                fontWeight: 600,
                                color: 'var(--ink-primary)',
                                marginBottom: 8,
                              }}
                            >
                              <JpText
                                phrase={selectedHotspotPuzzle.promptJp}
                                scriptLevel={scriptLevel}
                              />
                            </div>
                          )}
                        </>
                      )}

                      <div className="puzzle-options-grid">
                        {displayedPuzzleOptions.map((opt) => {
                          const isPicked = selectedPuzzleOptionId === opt.id;
                          const optClass =
                            isSelectedPuzzleSolved && opt.isCorrect
                              ? 'is-correct'
                              : isPicked
                                ? opt.isCorrect
                                  ? 'is-correct'
                                  : 'is-wrong'
                                : '';

                          return (
                            <button
                              key={opt.id}
                              type="button"
                              className={`puzzle-option-btn ${optClass}`}
                              disabled={isSelectedPuzzleSolved}
                              onClick={() =>
                                handlePuzzleOptionClick(
                                  selectedHotspot,
                                  opt.id,
                                  opt.isCorrect,
                                  opt.jp
                                )
                              }
                            >
                              <span
                                style={{
                                  fontSize: 11.5,
                                  color: 'var(--ink-muted)',
                                }}
                              >
                                {t(opt.label, lang)}
                              </span>
                              {opt.jp && (
                                <span
                                  style={{
                                    fontFamily: 'var(--font-jp)',
                                    fontSize: 15,
                                  }}
                                >
                                  <JpText
                                    phrase={opt.jp}
                                    scriptLevel={scriptLevel}
                                    interactiveKanji={false}
                                  />
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {(isSelectedPuzzleSolved || selectedPuzzleOption) && (
                        <div className="puzzle-feedback">
                          {isSelectedPuzzleSolved ? (
                            <>
                              <CheckCircle2
                                size={16}
                                color="var(--matcha)"
                                style={{ flexShrink: 0 }}
                              />
                              <span>
                                {solvedPuzzleCorrectOption
                                  ? t(solvedPuzzleCorrectOption.feedback, lang)
                                  : t(UI_TEXT.puzzleSuccess, lang)}{' '}
                                <strong>
                                  ({t(UI_TEXT.puzzleSuccess, lang)}:{' '}
                                  {t(selectedHotspotPuzzle.rewardStamp, lang)})
                                </strong>
                              </span>
                            </>
                          ) : selectedPuzzleOption ? (
                            <>
                              <XCircle
                                size={16}
                                color="var(--vermilion)"
                                style={{ flexShrink: 0 }}
                              />
                              <span>
                                {t(selectedPuzzleOption.feedback, lang)}
                              </span>
                            </>
                          ) : null}
                        </div>
                      )}
                    </div>
                  )}

                  <div className="explore-panel-footer">
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => setSubMode('dialogue')}
                    >
                      <MessageCircle size={15} />
                      {t(UI_TEXT.startDialogue, lang)} {speaker.name}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="explore-empty-card">
                  <div className="explore-empty-icon" aria-hidden="true">
                    <Compass size={22} />
                  </div>
                  <h3 className="explore-empty-title">
                    {t(UI_TEXT.exploreTab, lang)}
                  </h3>
                  <p className="explore-empty-desc">
                    {t(UI_TEXT.exploreHint, lang)}
                  </p>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setSubMode('dialogue')}
                  >
                    <MessageCircle size={15} />
                    {t(UI_TEXT.startDialogue, lang)} {speaker.name}
                  </button>
                </div>
              )}
            </div>
          ) : phase === 'intro' ? (
            <div className="challenge-card vn-intro-card">
              <div className="challenge-top">
                <span className="grammar-tag">{t(act.title, lang)}</span>
                <span className="context-badge">{t(act.timeOfDay, lang)}</span>
              </div>

              <h2 className="vn-intro-heading">{t(act.location, lang)}</h2>
              <p className="vn-intro-desc">{t(UI_TEXT.exploreHint, lang)}</p>

              <div className="vn-intro-actions">
                <button
                  id="btn-intro-continue"
                  type="button"
                  className="btn btn-primary vn-intro-cta"
                  onClick={handleStartConversation}
                >
                  {t(UI_TEXT.introContinue, lang)}
                  <ArrowRight size={16} />
                </button>

                <div className="action-group" style={{ gap: 8 }}>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => setSubMode('explore')}
                  >
                    <Compass size={14} />
                    {t(UI_TEXT.exploreTab, lang)} ({discoveredInAct}/
                    {act.hotspots.length})
                  </button>
                  {act.branchPoint && chosenDesireForAct && (
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => setPhase('branch')}
                    >
                      <Pencil size={13} />
                      {t(UI_TEXT.changeChoice, lang)} ({chosenDesireForAct.icon}{' '}
                      {t(chosenDesireForAct.label, lang)})
                    </button>
                  )}
                </div>
              </div>
            </div>
          ) : phase === 'branch' && act.branchPoint ? (
            <div className="challenge-card">
              <div className="challenge-top">
                <span className="grammar-tag">
                  {t(
                    activeChapter === 14
                      ? UI_TEXT.branchTitleCh14
                      : UI_TEXT.branchTitle,
                    lang
                  )}
                </span>
                <span className="context-badge">{t(act.location, lang)}</span>
              </div>

              <p className="challenge-prompt" style={{ marginBottom: 4 }}>
                {t(act.branchPoint.prompt, lang)}
              </p>
              <p
                style={{
                  color: 'var(--ink-secondary)',
                  fontSize: 13,
                  margin: '0 0 12px',
                }}
              >
                {t(UI_TEXT.branchSubtitle, lang)}
              </p>

              <div className="desire-picker-grid">
                {act.branchPoint.options.map((opt) => {
                  const isSelected = progress.chosenDesires[act.id] === opt.id;
                  return (
                    <button
                      key={opt.id}
                      id={`desire-opt-${opt.id}`}
                      type="button"
                      className={`desire-option-card ${
                        isSelected ? 'is-selected' : ''
                      }`}
                      aria-pressed={isSelected}
                      onClick={() => handlePickDesire(opt)}
                    >
                      <span className="desire-option-icon" aria-hidden="true">
                        {opt.icon}
                      </span>
                      <span className="desire-option-copy">
                        <span className="desire-option-jp">
                          <JpText
                            phrase={opt.itemJp}
                            scriptLevel={scriptLevel}
                            interactiveKanji={false}
                          />
                        </span>
                        <span className="desire-option-label">
                          {t(opt.label, lang)}
                        </span>
                        <span className="desire-option-note">
                          {t(opt.keepsakeNote, lang)}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : phase === 'complete' ? (
            <div className="complete-card">
              <div
                className="hanko-stamp"
                style={{ fontSize: 15, padding: '5px 13px' }}
              >
                {actIndex === acts.length - 1
                  ? `第${activeChapter}課 修了`
                  : '幕 完了'}
              </div>
              <h2 className="complete-title">
                {actIndex === acts.length - 1
                  ? t(chapter.completeTitle, lang)
                  : `${t(act.title, lang)} — ${t(UI_TEXT.actClear, lang)}`}
              </h2>
              <p
                style={{
                  color: 'var(--ink-secondary)',
                  fontSize: 14,
                  margin: '0 auto 16px',
                }}
              >
                {t(chapter.completeBody, lang)}
              </p>

              {act.diaryPostcard && (
                <div
                  className="diary-postcard"
                  style={{ textAlign: 'left', margin: '0 auto 18px' }}
                >
                  <div className="diary-postcard-header">
                    <span style={{ fontWeight: 700, fontSize: 13.5 }}>
                      {t(UI_TEXT.diaryPostcardTitle, lang)} ·{' '}
                      {t(act.diaryPostcard.title, lang)}
                    </span>
                    <button
                      type="button"
                      className="audio-btn"
                      aria-label={t(UI_TEXT.ariaListen, lang)}
                      onClick={() =>
                        speakJapanese(act.diaryPostcard!.jp, {
                          slow: slowAudio,
                          enabled: true,
                        })
                      }
                    >
                      <Volume2 size={13} />
                      {t(UI_TEXT.listen, lang)}
                    </button>
                  </div>
                  <p className="diary-postcard-jp">
                    <JpText
                      phrase={act.diaryPostcard.jp}
                      scriptLevel={scriptLevel}
                    />
                  </p>
                  <p className="diary-postcard-tr">
                    {t(act.diaryPostcard.translation, lang)}
                  </p>
                </div>
              )}

              <div className="action-group" style={{ justifyContent: 'center' }}>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    setChallengeIdx(0);
                    setSolvedCurrentChallenge(false);
                    setPhase('intro');
                    lastSpokenKeyRef.current = null;
                  }}
                >
                  <RotateCcw size={14} />
                  {t(UI_TEXT.replayAct, lang)}
                </button>

                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setStampBookOpen(true)}
                >
                  <BookOpen size={14} />
                  {t(UI_TEXT.stampBookButton, lang)} ({earnedStampCount}/
                  {allStamps.length})
                </button>

                {actIndex < acts.length - 1 ? (
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => handleSelectAct(actIndex + 1)}
                  >
                    {t(UI_TEXT.nextAct, lang)}
                    <ArrowRight size={15} />
                  </button>
                ) : activeChapter < 25 ? (
                  <>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={onGoToArcade}
                    >
                      {t(UI_TEXT.goToArcade, lang)}
                    </button>
                    <button
                      id="btn-next-chapter"
                      type="button"
                      className="btn btn-primary"
                      onClick={() =>
                        onChapterChange((activeChapter + 1) as ChapterId)
                      }
                    >
                      {lang === 'es'
                        ? `Siguiente: Cap. ${activeChapter + 1}`
                        : `Next Chapter · Ch. ${activeChapter + 1}`}
                      <ArrowRight size={15} />
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={onGoToArcade}
                  >
                    {t(UI_TEXT.goToArcade, lang)}
                    <ArrowRight size={15} />
                  </button>
                )}
              </div>
            </div>
          ) : (
            <TileBuilder
              key={currentChallenge.id}
              challenge={currentChallenge}
              lang={lang}
              scriptLevel={scriptLevel}
              audioEnabled={audioEnabled}
              slowAudio={slowAudio}
              answerMode={answerMode}
              onAnswerModeChange={onAnswerModeChange}
              showTileGlosses={showTileGlosses}
              onToggleTileGlosses={onToggleTileGlosses}
              isSavedInSrs={Boolean(progress.srsItems[currentChallenge.id])}
              onToggleSaveSrs={onToggleSaveSrs}
              onResult={handleChallengeResult}
              onNext={handleNextChallenge}
              nextLabel={
                safeChallengeIdx < actChallenges.length - 1
                  ? t(UI_TEXT.nextStep, lang)
                  : actIndex < acts.length - 1
                    ? t(UI_TEXT.nextAct, lang)
                    : t(UI_TEXT.nextStep, lang)
              }
              speaker={speaker}
              hideInlineReaction={true}
              usedTranslationPeek={usedTranslationPeekForChallenge}
              stepProgress={{
                current: safeChallengeIdx,
                total: actChallenges.length,
                itemIds: actChallenges.map((c) => c.id),
                completedIds: progress.completedChallengeIds,
              }}
            />
          )}
        </div>
      </div>

      {/* Tokyo Stamp Book (スタンプ帳) Modal (Desktop Base UI Dialog / Mobile Vaul Drawer) */}
      <ResponsiveOverlay
        open={stampBookOpen}
        onOpenChange={setStampBookOpen}
        title={t(UI_TEXT.stampBookTitle, lang)}
        panelClassName="stamp-book-panel"
        hideDefaultHeader
        closeLabel={t(UI_TEXT.closeLabel, lang)}
      >
        <div className="modal-header">
          <div>
            <h2
              id="stamp-book-title"
              className="modal-title"
              aria-hidden="true"
            >
              {t(UI_TEXT.stampBookTitle, lang)}
            </h2>
            <p
              style={{
                margin: '4px 0 0',
                fontSize: 13.5,
                color: 'var(--ink-secondary)',
              }}
            >
              {t(UI_TEXT.stampBookSubtitle, lang)}
            </p>
          </div>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            aria-label={t(UI_TEXT.closeLabel, lang)}
            onClick={() => setStampBookOpen(false)}
          >
            <X size={17} aria-hidden="true" />
            {t(UI_TEXT.closeLabel, lang)}
          </button>
        </div>

        <div className="eki-stamp-grid">
          {allStamps.map((stamp) => (
            <div
              key={stamp.id}
              className={`eki-stamp-cell ${stamp.earned ? 'is-earned' : ''}`}
            >
              <div className="eki-stamp-seal">
                {stamp.earned ? stamp.seal : <Lock size={18} />}
              </div>
              <div className="eki-stamp-label">{t(stamp.label, lang)}</div>
              {!stamp.earned && (
                <div
                  style={{
                    fontSize: 11,
                    color: 'var(--ink-muted)',
                    lineHeight: 1.3,
                  }}
                >
                  {t(UI_TEXT.stampLocked, lang)}
                </div>
              )}
            </div>
          ))}
        </div>

        {carriedKeepsakes.length > 0 && (
          <div style={{ marginBottom: 18 }}>
            <div className="action-group" style={{ gap: 8 }}>
              {carriedKeepsakes.map(({ actId, option }) => (
                <span
                  key={`modal-${actId}-${option.id}`}
                  className="keepsake-pill"
                >
                  <span aria-hidden="true">{option.icon}</span>
                  <span>{t(option.keepsakeNote, lang)}</span>
                </span>
              ))}
            </div>
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {acts.map((storyAct, idx) => {
            if (!storyAct.diaryPostcard) return null;
            const unlocked = isActCompleted(idx);
            return unlocked ? (
              <div key={storyAct.id} className="diary-postcard">
                <div className="diary-postcard-header">
                  <span style={{ fontWeight: 700, fontSize: 14 }}>
                    {t(UI_TEXT.diaryPostcardTitle, lang)} ·{' '}
                    {t(storyAct.diaryPostcard.title, lang)}
                  </span>
                  <button
                    type="button"
                    className="audio-btn"
                    aria-label={t(UI_TEXT.ariaListen, lang)}
                    onClick={() =>
                      speakJapanese(storyAct.diaryPostcard!.jp, {
                        slow: slowAudio,
                        enabled: true,
                      })
                    }
                  >
                    <Volume2 size={14} />
                    {t(UI_TEXT.listen, lang)}
                  </button>
                </div>
                <p className="diary-postcard-jp">
                  <JpText
                    phrase={storyAct.diaryPostcard.jp}
                    scriptLevel={scriptLevel}
                  />
                </p>
                <p className="diary-postcard-tr">
                  {t(storyAct.diaryPostcard.translation, lang)}
                </p>
              </div>
            ) : (
              <div
                key={storyAct.id}
                className="diary-postcard"
                style={{ opacity: 0.65, borderStyle: 'dashed' }}
              >
                <div className="diary-postcard-header">
                  <span
                    style={{
                      fontWeight: 700,
                      fontSize: 14,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                    }}
                  >
                    <Lock size={14} />
                    {t(storyAct.diaryPostcard.title, lang)}
                  </span>
                </div>
                <p className="diary-postcard-tr" style={{ marginTop: 0 }}>
                  {t(UI_TEXT.stampLocked, lang)}
                </p>
              </div>
            );
          })}
        </div>
      </ResponsiveOverlay>
    </section>
  );
};
