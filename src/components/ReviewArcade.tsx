import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import NumberFlow from '@number-flow/react';
import {
  ArrowRight,
  CheckCircle2,
  Flame,
  Hammer,
  Languages,
  Layers,
  Play,
  RotateCcw,
  Sparkles,
  Timer,
  Trophy,
  Volume2,
  XCircle,
} from 'lucide-react';
import type {
  AnswerMode,
  ArcadeCategory,
  ArcadeSubMode,
  BilingualText,
  ChapterId,
  GrammarChallenge,
  JpPhrase,
  Lang,
  ParticleBlitzItem,
  ScriptLevel,
  UiStyle,
  UserProgress,
} from '../types/game';
import {
  ALL_ARCADE_DRILLS,
  ALL_BOOK_FORGE_DRILLS,
  ALL_PARTICLE_BLITZ,
} from '../data/chapters';
import { UI_TEXT, t } from '../i18n/ui';
import { JpText } from './JpText';
import { ScriptPracticeView } from './ScriptPracticeView';
import { TileBuilder } from './TileBuilder';
import { triggerCelebrationBurst } from '../utils/celebration';
import { speakJapanese } from '../utils/speech';

interface ReviewArcadeProps {
  currentChapter: ChapterId;
  lang: Lang;
  scriptLevel: ScriptLevel;
  uiStyle: UiStyle;
  audioEnabled: boolean;
  slowAudio: boolean;
  answerMode: AnswerMode;
  onAnswerModeChange: (mode: AnswerMode) => void;
  showTileGlosses: boolean;
  onToggleTileGlosses: () => void;
  progress: UserProgress;
  onToggleSaveSrs: (challenge: GrammarChallenge, wasMistake: boolean) => void;
  onChallengeResult: (
    challenge: GrammarChallenge,
    isCorrect: boolean,
    meta?: { goldHanko?: boolean }
  ) => void;
  onCompleteStem: (stemId: string) => void;
  onFinishBlitz: (score: number) => void;
  onAwardScriptXp: (amount: number) => void;
  masteredScriptIds?: string[];
  onToggleMasteredScript?: (id: string) => void;
  initialSubMode?: ArcadeSubMode | null;
  onConsumeInitialSubMode?: () => void;
}

type ForgeDeckKey = 'ch13' | 'ch14' | 'advanced';
type BlitzScope = 'tailored' | 'all';

const FLASHBACK_FILTERS: {
  id: ArcadeCategory;
  shortLabel?: BilingualText;
}[] = [
  { id: 'tailored' },
  { id: 'all', shortLabel: { en: 'All (1–25)', es: 'Todo (1–25)' } },
  { id: 'ch1-5', shortLabel: { en: '1–5', es: '1–5' } },
  { id: 'ch6-10', shortLabel: { en: '6–10', es: '6–10' } },
  { id: 'ch11-15', shortLabel: { en: '11–15', es: '11–15' } },
  { id: 'ch16-20', shortLabel: { en: '16–20', es: '16–20' } },
  { id: 'ch21-25', shortLabel: { en: '21–25', es: '21–25' } },
];

const LOCAL_ARCADE_TEXT: Record<string, BilingualText> = {
  forgeDeckAdvanced: {
    en: 'Ch. 17–25 · ない/た/たら',
    es: 'Cap. 17–25 · ない/た/たら',
  },
  forgeAdvancedPrompt: {
    en: 'Conjugate to the target form:',
    es: 'Pasa el verbo a esta forma:',
  },
  forgeAdvancedSubtitle: {
    en: 'Practice ない-form (Ch. 17), dictionary form (Ch. 18), た-form (Ch. 19), and たら conditionals (Ch. 25).',
    es: 'Practica la forma ない (Cap. 17), la forma diccionario (Cap. 18), la forma た (Cap. 19) y el condicional たら (Cap. 25).',
  },
  blitzScopeAria: {
    en: 'Particle Rush chapter scope',
    es: 'Rango de capítulos para Contrarreloj de partículas',
  },
  blitzItemsCount: {
    en: 'sentences in pool',
    es: 'oraciones disponibles',
  },
};

function getDefaultForgeDeck(ch: ChapterId): ForgeDeckKey {
  if (ch <= 13) return 'ch13';
  if (ch <= 16) return 'ch14';
  return 'advanced';
}

const BLITZ_DURATION_SECONDS = 60;

function shuffleArray<T>(items: readonly T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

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

function buildShuffledBlitzDeck(
  pool: readonly ParticleBlitzItem[]
): ParticleBlitzItem[] {
  return shuffleArray(pool).map((item) => ({
    ...item,
    choices: shuffleArray(item.choices),
  }));
}

function buildBlitzSpeechPhrase(
  item: ParticleBlitzItem,
  particle: string
): JpPhrase {
  const overrideTts =
    item.ttsByParticle?.[particle] ??
    (item.tts ? item.tts.replace(/\{p\}/g, () => particle) : undefined);

  return {
    ruby: `${item.before.ruby}${particle} ${item.after.ruby}`,
    kana: `${item.before.kana}${particle} ${item.after.kana}`,
    romaji: `${item.before.romaji} ${particle} ${item.after.romaji}`,
    tts:
      overrideTts ??
      `${item.before.tts ?? item.before.kana}${particle} ${item.after.tts ?? item.after.kana}`,
  };
}

function getBlitzPool(
  scope: BlitzScope,
  currentChapter: ChapterId
): ParticleBlitzItem[] {
  if (scope === 'all') return ALL_PARTICLE_BLITZ;
  const strictPool = ALL_PARTICLE_BLITZ.filter(
    (item) => item.chapter <= currentChapter
  );
  if (strictPool.length >= 6) return strictPool;
  return ALL_PARTICLE_BLITZ.filter((item) => item.chapter <= 5);
}

const ARCADE_SUBMODES: readonly ArcadeSubMode[] = [
  'flashback',
  'stem-forge',
  'particle-rush',
  'script-practice',
];

function prefersReducedMotion(): boolean {
  if (
    typeof window === 'undefined' ||
    typeof window.matchMedia !== 'function'
  ) {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export const ReviewArcade: React.FC<ReviewArcadeProps> = ({
  currentChapter,
  lang,
  scriptLevel,
  uiStyle,
  audioEnabled,
  slowAudio,
  answerMode,
  onAnswerModeChange,
  showTileGlosses,
  onToggleTileGlosses,
  progress,
  onToggleSaveSrs,
  onChallengeResult,
  onCompleteStem,
  onFinishBlitz,
  onAwardScriptXp,
  masteredScriptIds,
  onToggleMasteredScript,
  initialSubMode,
  onConsumeInitialSubMode,
}) => {
  const [subMode, setSubMode] = useState<ArcadeSubMode>(
    () => initialSubMode ?? 'flashback'
  );
  const [prevInitialSubMode, setPrevInitialSubMode] =
    useState<ArcadeSubMode | null>(initialSubMode ?? null);

  if ((initialSubMode ?? null) !== prevInitialSubMode) {
    setPrevInitialSubMode(initialSubMode ?? null);
    if (initialSubMode) {
      setSubMode(initialSubMode);
    }
  }

  useEffect(() => {
    if (!initialSubMode) return;
    onConsumeInitialSubMode?.();
  }, [initialSubMode, onConsumeInitialSubMode]);
  const modeTabListRef = useRef<HTMLDivElement | null>(null);
  const modeTabRefs = useRef<
    Partial<Record<ArcadeSubMode, HTMLButtonElement | null>>
  >({});
  const hasMeasuredModeTabRef = useRef(false);
  const prevSubModeRef = useRef<ArcadeSubMode>(subMode);
  const [modeTabIndicator, setModeTabIndicator] = useState<{
    left: number;
    top: number;
    width: number;
    height: number;
    animate: boolean;
  } | null>(null);

  const measureModeTabIndicator = useCallback(
    (targetMode: ArcadeSubMode, allowAnimate: boolean) => {
      const btn = modeTabRefs.current[targetMode];
      if (!btn || btn.offsetWidth === 0) return;

      const nextAnimate =
        allowAnimate && hasMeasuredModeTabRef.current && !prefersReducedMotion();
      hasMeasuredModeTabRef.current = true;

      setModeTabIndicator((prev) => {
        if (
          prev &&
          prev.left === btn.offsetLeft &&
          prev.top === btn.offsetTop &&
          prev.width === btn.offsetWidth &&
          prev.height === btn.offsetHeight &&
          prev.animate === nextAnimate
        ) {
          return prev;
        }
        return {
          left: btn.offsetLeft,
          top: btn.offsetTop,
          width: btn.offsetWidth,
          height: btn.offsetHeight,
          animate: nextAnimate,
        };
      });
    },
    []
  );

  useLayoutEffect(() => {
    const modeChanged = prevSubModeRef.current !== subMode;
    prevSubModeRef.current = subMode;
    measureModeTabIndicator(subMode, modeChanged);
    const frameId = window.requestAnimationFrame(() => {
      measureModeTabIndicator(prevSubModeRef.current, false);
    });
    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, [lang, uiStyle, measureModeTabIndicator, subMode]);

  useEffect(() => {
    const container = modeTabListRef.current;
    if (!container) return;

    let cancelled = false;
    const handleRelayout = () => {
      if (!cancelled) {
        measureModeTabIndicator(prevSubModeRef.current, false);
      }
    };

    const observer =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(handleRelayout)
        : null;
    if (observer) {
      observer.observe(container);
      for (const modeKey of ARCADE_SUBMODES) {
        const btn = modeTabRefs.current[modeKey];
        if (btn) {
          observer.observe(btn);
        }
      }
    }
    window.addEventListener('resize', handleRelayout);

    if (typeof document !== 'undefined' && document.fonts?.ready) {
      void document.fonts.ready.then(handleRelayout);
    }

    return () => {
      cancelled = true;
      observer?.disconnect();
      window.removeEventListener('resize', handleRelayout);
    };
  }, [measureModeTabIndicator]);

  // Flashback Drills state (defaults to tailored "Up to Ch. N")
  const [category, setCategory] = useState<ArcadeCategory>('tailored');
  const [index, setIndex] = useState(0);

  // Verb Stem Forge state (3 decks: Ch. 13, Ch. 14, Ch. 17–25)
  const [forgeDeck, setForgeDeck] = useState<ForgeDeckKey>(() =>
    getDefaultForgeDeck(currentChapter)
  );
  const [stemIndex, setStemIndex] = useState(0);
  const [stemSolved, setStemSolved] = useState(false);
  const [stemWrongIds, setStemWrongIds] = useState<string[]>([]);
  const [stemFinished, setStemFinished] = useState(false);
  const [stemVisitSeed, setStemVisitSeed] = useState<number>(() =>
    Math.floor(Math.random() * 0x7fffffff)
  );

  // Particle Rush 60s Blitz state (scoped to currentChapter by default)
  const [blitzScope, setBlitzScope] = useState<BlitzScope>('tailored');
  const [blitzPhase, setBlitzPhase] = useState<'idle' | 'playing' | 'finished'>(
    'idle'
  );
  const activeBlitzPool = useMemo(
    () => getBlitzPool(blitzScope, currentChapter),
    [blitzScope, currentChapter]
  );
  const activeBlitzPoolRef = useRef<ParticleBlitzItem[]>(activeBlitzPool);
  useEffect(() => {
    activeBlitzPoolRef.current = activeBlitzPool;
  }, [activeBlitzPool]);

  const [blitzDeck, setBlitzDeck] = useState<ParticleBlitzItem[]>(() =>
    buildShuffledBlitzDeck(getBlitzPool('tailored', currentChapter))
  );
  const [blitzIdx, setBlitzIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState(BLITZ_DURATION_SECONDS);
  const [blitzScore, setBlitzScore] = useState(0);
  const [blitzCombo, setBlitzCombo] = useState(0);
  const [blitzRunBestCombo, setBlitzRunBestCombo] = useState(0);
  const [blitzCorrectCount, setBlitzCorrectCount] = useState(0);
  const [blitzFeedback, setBlitzFeedback] = useState<{
    particle: string;
    isCorrect: boolean;
  } | null>(null);
  const [isNewRecord, setIsNewRecord] = useState(false);

  const blitzEndAtRef = useRef<number>(0);
  const blitzScoreRef = useRef<number>(0);
  const blitzBestBeforeRunRef = useRef<number>(progress.bestBlitzScore);
  const blitzAdvanceTimerRef = useRef<number | null>(null);
  const onFinishBlitzRef = useRef(onFinishBlitz);

  useEffect(() => {
    onFinishBlitzRef.current = onFinishBlitz;
  }, [onFinishBlitz]);

  const clearBlitzAdvanceTimer = () => {
    if (blitzAdvanceTimerRef.current !== null) {
      window.clearTimeout(blitzAdvanceTimerRef.current);
      blitzAdvanceTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      clearBlitzAdvanceTimer();
    };
  }, []);

  useEffect(() => {
    if (blitzPhase !== 'playing') return;

    const intervalId = window.setInterval(() => {
      const remaining = Math.max(
        0,
        Math.ceil((blitzEndAtRef.current - Date.now()) / 1000)
      );
      setTimeLeft(remaining);
      if (remaining <= 0) {
        window.clearInterval(intervalId);
        clearBlitzAdvanceTimer();
        setBlitzFeedback(null);
        const beatPersonalBest =
          blitzScoreRef.current > 0 &&
          blitzScoreRef.current > blitzBestBeforeRunRef.current;
        setIsNewRecord(beatPersonalBest);
        setBlitzPhase('finished');
        onFinishBlitzRef.current(blitzScoreRef.current);
        if (beatPersonalBest) {
          triggerCelebrationBurst('sakura');
        }
      }
    }, 250);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [blitzPhase]);

  const deck = useMemo(() => {
    if (category === 'all') return ALL_ARCADE_DRILLS;
    if (category === 'tailored') {
      const maxCh = currentChapter <= 1 ? 3 : currentChapter;
      const filtered = ALL_ARCADE_DRILLS.filter((d) => d.chapter <= maxCh);
      return filtered.length > 0 ? filtered : ALL_ARCADE_DRILLS;
    }
    if (category === 'ch1-5') {
      return ALL_ARCADE_DRILLS.filter((d) => d.chapter >= 1 && d.chapter <= 5);
    }
    if (category === 'ch6-10') {
      return ALL_ARCADE_DRILLS.filter((d) => d.chapter >= 6 && d.chapter <= 10);
    }
    if (category === 'ch11-15') {
      return ALL_ARCADE_DRILLS.filter(
        (d) => d.chapter >= 11 && d.chapter <= 15
      );
    }
    if (category === 'ch16-20') {
      return ALL_ARCADE_DRILLS.filter(
        (d) => d.chapter >= 16 && d.chapter <= 20
      );
    }
    if (category === 'ch21-25') {
      return ALL_ARCADE_DRILLS.filter(
        (d) => d.chapter >= 21 && d.chapter <= 25
      );
    }
    return ALL_ARCADE_DRILLS.filter((d) => d.category === category);
  }, [category, currentChapter]);

  const deckItemIds = useMemo(() => deck.map((d) => d.id), [deck]);
  const currentDrill = deck[index % deck.length];
  const activeForgeDrills = ALL_BOOK_FORGE_DRILLS[forgeDeck];
  const currentStem = activeForgeDrills[stemIndex % activeForgeDrills.length];
  const shuffledStemOptions = useMemo(() => {
    if (!currentStem) return [];
    const seed = hashString(
      `${stemVisitSeed}:${forgeDeck}:${stemIndex}:${currentStem.id}`
    );
    return seededShuffleArray(currentStem.endingOptions, seed);
  }, [currentStem, forgeDeck, stemIndex, stemVisitSeed]);
  const currentBlitzItem = blitzDeck[blitzIdx % blitzDeck.length];

  const handleSwitchSubMode = (nextMode: ArcadeSubMode) => {
    if (blitzPhase === 'playing' && nextMode !== 'particle-rush') {
      clearBlitzAdvanceTimer();
      setBlitzPhase('idle');
      setBlitzFeedback(null);
    }
    if (
      nextMode === 'stem-forge' &&
      subMode !== 'stem-forge' &&
      !stemSolved &&
      stemWrongIds.length === 0
    ) {
      setStemVisitSeed((prev) => prev + 1);
    }
    setSubMode(nextMode);
  };

  const handleSelectCategory = (cat: ArcadeCategory) => {
    setCategory(cat);
    setIndex(0);
  };

  const handleAdvance = () => {
    setIndex((prev) => (prev + 1) % deck.length);
  };

  const handleSwitchForgeDeck = (nextDeck: ForgeDeckKey) => {
    if (nextDeck === forgeDeck) return;
    setForgeDeck(nextDeck);
    setStemIndex(0);
    setStemSolved(false);
    setStemWrongIds([]);
    setStemFinished(false);
    setStemVisitSeed((prev) => prev + 1);
  };

  // Stem Forge handlers
  const handleSelectStemOption = (optionId: string) => {
    if (!currentStem || stemSolved) return;
    if (optionId === currentStem.targetEndingId) {
      setStemSolved(true);
      speakJapanese(currentStem.result, {
        slow: slowAudio,
        enabled: audioEnabled,
      });
      onCompleteStem(currentStem.id);
    } else {
      setStemWrongIds((prev) =>
        prev.includes(optionId) ? prev : [...prev, optionId]
      );
    }
  };

  const handleNextStem = () => {
    if (stemIndex + 1 >= activeForgeDrills.length) {
      setStemFinished(true);
    } else {
      setStemIndex((prev) => prev + 1);
      setStemSolved(false);
      setStemWrongIds([]);
    }
  };

  const handleRestartStemForge = () => {
    setStemIndex(0);
    setStemSolved(false);
    setStemWrongIds([]);
    setStemFinished(false);
    setStemVisitSeed((prev) => prev + 1);
  };

  // Particle Rush handlers
  const handleStartBlitz = () => {
    clearBlitzAdvanceTimer();
    blitzBestBeforeRunRef.current = progress.bestBlitzScore;
    blitzScoreRef.current = 0;
    blitzEndAtRef.current = Date.now() + BLITZ_DURATION_SECONDS * 1000;
    setBlitzDeck(buildShuffledBlitzDeck(activeBlitzPoolRef.current));
    setBlitzIdx(0);
    setTimeLeft(BLITZ_DURATION_SECONDS);
    setBlitzScore(0);
    setBlitzCombo(0);
    setBlitzRunBestCombo(0);
    setBlitzCorrectCount(0);
    setBlitzFeedback(null);
    setIsNewRecord(false);
    setBlitzPhase('playing');
  };

  const handlePickBlitzParticle = (particle: string) => {
    if (blitzPhase !== 'playing' || blitzFeedback !== null || !currentBlitzItem) {
      return;
    }

    const isCorrect = currentBlitzItem.correctParticles.includes(particle);
    setBlitzFeedback({ particle, isCorrect });

    if (isCorrect) {
      const nextCombo = blitzCombo + 1;
      const multiplier = nextCombo >= 8 ? 3 : nextCombo >= 4 ? 2 : 1;
      const nextScore = blitzScoreRef.current + multiplier;
      blitzScoreRef.current = nextScore;

      setBlitzCombo(nextCombo);
      setBlitzRunBestCombo((prev) => Math.max(prev, nextCombo));
      setBlitzScore(nextScore);
      setBlitzCorrectCount((prev) => prev + 1);

      if (audioEnabled) {
        speakJapanese(buildBlitzSpeechPhrase(currentBlitzItem, particle), {
          slow: slowAudio,
          enabled: audioEnabled,
        });
      }
    } else {
      setBlitzCombo(0);
    }

    const delayMs = isCorrect ? 420 : 1050;
    clearBlitzAdvanceTimer();
    blitzAdvanceTimerRef.current = window.setTimeout(() => {
      blitzAdvanceTimerRef.current = null;
      setBlitzFeedback(null);
      if (blitzIdx + 1 >= blitzDeck.length) {
        setBlitzDeck(buildShuffledBlitzDeck(activeBlitzPoolRef.current));
        setBlitzIdx(0);
      } else {
        setBlitzIdx(blitzIdx + 1);
      }
    }, delayMs);
  };

  const handleModeTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    currentMode: ArcadeSubMode
  ) => {
    const idx = ARCADE_SUBMODES.indexOf(currentMode);
    if (idx === -1) return;

    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') {
      nextIdx = (idx + 1) % ARCADE_SUBMODES.length;
    } else if (e.key === 'ArrowLeft') {
      nextIdx = (idx - 1 + ARCADE_SUBMODES.length) % ARCADE_SUBMODES.length;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = ARCADE_SUBMODES.length - 1;
    }

    if (nextIdx !== null) {
      e.preventDefault();
      const nextMode = ARCADE_SUBMODES[nextIdx];
      handleSwitchSubMode(nextMode);
      modeTabRefs.current[nextMode]?.focus();
    }
  };

  const solvedStemEnding = currentStem?.endingOptions.find(
    (opt) => opt.id === currentStem.targetEndingId
  );
  const chPrefix = lang === 'es' ? 'Cap.' : 'Ch.';

  return (
    <section>
      <div className="page-header">
        <div>
          <h2 className="page-title">{t(UI_TEXT.arcadeTitle, lang)}</h2>
          <p className="page-subtitle">{t(UI_TEXT.arcadeSubtitle, lang)}</p>
        </div>

        <div className="arcade-stats">
          <div className="stat-chip">
            <span
              className="stat-chip-val"
              style={{ fontVariantNumeric: 'tabular-nums' }}
            >
              <NumberFlow value={progress.streak} />
            </span>
            <span className="stat-chip-lbl">{t(UI_TEXT.streakLabel, lang)}</span>
          </div>
          <div className="stat-chip">
            <span
              className="stat-chip-val"
              style={{
                color: 'var(--indigo)',
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              <NumberFlow value={progress.bestStreak} />
            </span>
            <span className="stat-chip-lbl">{t(UI_TEXT.bestLabel, lang)}</span>
          </div>
          {(subMode === 'particle-rush' || progress.bestBlitzScore > 0) && (
            <div className="stat-chip">
              <span
                className="stat-chip-val"
                style={{
                  color: '#8f5c10',
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                <NumberFlow value={progress.bestBlitzScore} />
              </span>
              <span className="stat-chip-lbl">
                {t(UI_TEXT.arcadeTabParticleRush, lang)}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* 3 Arcade Sub-Mode Tabs + Current Class Tailoring Pill */}
      <div className="arcade-top-bar">
        <div
          ref={modeTabListRef}
          className="arcade-mode-tabs"
          role="tablist"
          aria-label={t(UI_TEXT.ariaArcadeModes, lang)}
        >
          {modeTabIndicator && (
            <span
              className="arcade-mode-tab-indicator"
              data-animated={modeTabIndicator.animate ? 'true' : 'false'}
              aria-hidden="true"
              style={{
                width: modeTabIndicator.width,
                height: modeTabIndicator.height,
                transform: `translate3d(${modeTabIndicator.left}px, ${modeTabIndicator.top}px, 0)`,
              }}
            />
          )}
          <button
            ref={(el) => {
              modeTabRefs.current.flashback = el;
            }}
            id="arcade-tab-flashback"
            type="button"
            role="tab"
            aria-selected={subMode === 'flashback'}
            className={`arcade-mode-tab ${subMode === 'flashback' ? 'is-active' : ''}`}
            onKeyDown={(e) => handleModeTabKeyDown(e, 'flashback')}
            onClick={() => handleSwitchSubMode('flashback')}
          >
            <Layers size={15} aria-hidden="true" />
            <span className="arcade-tab-label-full">
              {t(UI_TEXT.arcadeTabFlashback, lang)}
            </span>
            <span className="arcade-tab-label-compact" aria-hidden="true">
              {t(UI_TEXT.arcadeTabFlashbackCompact, lang)}
            </span>
          </button>
          <button
            ref={(el) => {
              modeTabRefs.current['stem-forge'] = el;
            }}
            id="arcade-tab-stem-forge"
            type="button"
            role="tab"
            aria-selected={subMode === 'stem-forge'}
            className={`arcade-mode-tab ${subMode === 'stem-forge' ? 'is-active' : ''}`}
            onKeyDown={(e) => handleModeTabKeyDown(e, 'stem-forge')}
            onClick={() => handleSwitchSubMode('stem-forge')}
          >
            <Hammer size={15} aria-hidden="true" />
            <span className="arcade-tab-label-full">
              {t(UI_TEXT.arcadeTabStemForge, lang)}
            </span>
            <span className="arcade-tab-label-compact" aria-hidden="true">
              {t(UI_TEXT.arcadeTabStemForgeCompact, lang)}
            </span>
          </button>
          <button
            ref={(el) => {
              modeTabRefs.current['particle-rush'] = el;
            }}
            id="arcade-tab-particle-rush"
            type="button"
            role="tab"
            aria-selected={subMode === 'particle-rush'}
            className={`arcade-mode-tab ${subMode === 'particle-rush' ? 'is-active' : ''}`}
            onKeyDown={(e) => handleModeTabKeyDown(e, 'particle-rush')}
            onClick={() => handleSwitchSubMode('particle-rush')}
          >
            <Timer size={15} aria-hidden="true" />
            <span className="arcade-tab-label-full">
              {t(UI_TEXT.arcadeTabParticleRush, lang)}
            </span>
            <span className="arcade-tab-label-compact" aria-hidden="true">
              {t(UI_TEXT.arcadeTabParticleRushCompact, lang)}
            </span>
          </button>
          <button
            ref={(el) => {
              modeTabRefs.current['script-practice'] = el;
            }}
            id="arcade-tab-script"
            type="button"
            role="tab"
            aria-selected={subMode === 'script-practice'}
            className={`arcade-mode-tab ${subMode === 'script-practice' ? 'is-active' : ''}`}
            onKeyDown={(e) => handleModeTabKeyDown(e, 'script-practice')}
            onClick={() => handleSwitchSubMode('script-practice')}
          >
            <Languages size={15} aria-hidden="true" />
            <span className="arcade-tab-label-full">
              {t(UI_TEXT.arcadeTabScript, lang)}
            </span>
            <span className="arcade-tab-label-compact" aria-hidden="true">
              {t(UI_TEXT.arcadeTabScriptCompact, lang)}
            </span>
          </button>
        </div>
      </div>

      {/* Sub-Mode 1: Flashback Drills (Tailored Ch. 1–N & Full Book Ch. 1–25) */}
      {subMode === 'flashback' && (
        <>
          <div
            className="filter-pills"
            role="tablist"
            aria-label={t(UI_TEXT.ariaArcadeCategories, lang)}
          >
            {FLASHBACK_FILTERS.map((cat) => {
              const label =
                cat.id === 'tailored'
                  ? `${t(UI_TEXT.tailoredScopeLabel, lang)} ${currentChapter}`
                  : cat.shortLabel
                    ? t(cat.shortLabel, lang)
                    : cat.id;
              return (
                <button
                  key={cat.id}
                  id={`arcade-filter-${cat.id}`}
                  type="button"
                  role="tab"
                  aria-selected={category === cat.id}
                  className={`filter-pill ${category === cat.id ? 'is-active' : ''}`}
                  onClick={() => handleSelectCategory(cat.id)}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {currentDrill && (
            <TileBuilder
              key={currentDrill.id}
              challenge={currentDrill}
              lang={lang}
              scriptLevel={scriptLevel}
              audioEnabled={audioEnabled}
              slowAudio={slowAudio}
              answerMode={answerMode}
              onAnswerModeChange={onAnswerModeChange}
              showTileGlosses={showTileGlosses}
              onToggleTileGlosses={onToggleTileGlosses}
              isSavedInSrs={Boolean(progress.srsItems[currentDrill.id])}
              onToggleSaveSrs={onToggleSaveSrs}
              onResult={onChallengeResult}
              onNext={handleAdvance}
              onSkip={handleAdvance}
              contextBadge={currentDrill.contextBadge}
              stepProgress={{
                current: index % deck.length,
                total: deck.length,
                itemIds: deckItemIds,
                completedIds: progress.completedChallengeIds,
              }}
            />
          )}
        </>
      )}

      {/* Sub-Mode 2: Verb Stem Forge (Ch. 13 Stems, Ch. 14 て-Form, Ch. 17–25 ない/た/たら) */}
      {subMode === 'stem-forge' && (
        <>
          <div
            className="forge-deck-switch"
            role="tablist"
            aria-label={t(UI_TEXT.ariaForgeDeck, lang)}
          >
            <button
              id="forge-deck-ch13"
              type="button"
              role="tab"
              aria-selected={forgeDeck === 'ch13'}
              className={`forge-deck-btn ${forgeDeck === 'ch13' ? 'is-active' : ''}`}
              onClick={() => handleSwitchForgeDeck('ch13')}
            >
              {t(UI_TEXT.forgeDeckCh13, lang)}
            </button>
            <button
              id="forge-deck-ch14"
              type="button"
              role="tab"
              aria-selected={forgeDeck === 'ch14'}
              className={`forge-deck-btn ${forgeDeck === 'ch14' ? 'is-active' : ''}`}
              onClick={() => handleSwitchForgeDeck('ch14')}
            >
              {t(UI_TEXT.forgeDeckCh14, lang)}
            </button>
            <button
              id="forge-deck-advanced"
              type="button"
              role="tab"
              aria-selected={forgeDeck === 'advanced'}
              className={`forge-deck-btn ${forgeDeck === 'advanced' ? 'is-active' : ''}`}
              onClick={() => handleSwitchForgeDeck('advanced')}
            >
              {t(LOCAL_ARCADE_TEXT.forgeDeckAdvanced, lang)}
            </button>
          </div>

          <div className="stem-forge-card">
            {stemFinished ? (
              <div style={{ textAlign: 'center', padding: '14px 8px' }}>
                <Sparkles
                  size={34}
                  color="var(--ochre)"
                  aria-hidden="true"
                  style={{ marginBottom: 8 }}
                />
                <h3 className="complete-title" style={{ marginTop: 4 }}>
                  {t(UI_TEXT.stemForgeCompleted, lang)}
                </h3>
                <p
                  style={{
                    color: 'var(--ink-secondary)',
                    margin: '0 auto 18px',
                    maxWidth: 480,
                  }}
                >
                  {t(
                    forgeDeck === 'ch14'
                      ? UI_TEXT.ch14BridgeSubtitle
                      : forgeDeck === 'advanced'
                        ? LOCAL_ARCADE_TEXT.forgeAdvancedSubtitle
                        : UI_TEXT.stemForgeSubtitle,
                    lang
                  )}
                </p>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleRestartStemForge}
                >
                  <RotateCcw size={15} aria-hidden="true" />
                  {t(UI_TEXT.stemForgeRestart, lang)}
                </button>
              </div>
            ) : (
              currentStem && (
                <>
                  <div className="challenge-top">
                    <div className="action-group" style={{ gap: 8 }}>
                      <span className="grammar-tag">
                        {forgeDeck === 'advanced'
                          ? `${chPrefix} ${currentStem.chapter}`
                          : t(
                              forgeDeck === 'ch14'
                                ? UI_TEXT.forgeDeckCh14
                                : UI_TEXT.stemForgeTitle,
                              lang
                            )}
                      </span>
                      <span
                        className={`bridge-group-badge ${
                          currentStem.verbGroup === 'II'
                            ? 'is-group-2'
                            : currentStem.verbGroup === 'III'
                              ? 'is-group-3'
                              : ''
                        }`}
                      >
                        {t(UI_TEXT.verbGroupLabel, lang)} {currentStem.verbGroup}
                      </span>
                    </div>

                    <div className="action-group" style={{ gap: 10 }}>
                      <button
                        type="button"
                        className="audio-btn"
                        aria-label={t(UI_TEXT.ariaListen, lang)}
                        onClick={() =>
                          speakJapanese(
                            stemSolved ? currentStem.result : currentStem.baseVerb,
                            { slow: slowAudio, enabled: audioEnabled }
                          )
                        }
                      >
                        <Volume2 size={13} aria-hidden="true" />
                        {t(UI_TEXT.listen, lang)}
                      </button>
                      <div
                        className="step-dots"
                        aria-label={t(UI_TEXT.ariaProgress, lang)}
                      >
                        {activeForgeDrills.map((item, idx) => {
                          const isDone = progress.completedStemIds.includes(
                            item.id
                          );
                          const isCurrent = idx === stemIndex;
                          return (
                            <span
                              key={item.id}
                              className={`step-dot ${
                                isCurrent ? 'is-current' : isDone ? 'is-done' : ''
                              }`}
                            />
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <p className="challenge-prompt" style={{ marginBottom: 4 }}>
                    {t(
                      forgeDeck === 'ch14'
                        ? UI_TEXT.teFormPromptLabel
                        : forgeDeck === 'advanced'
                          ? LOCAL_ARCADE_TEXT.forgeAdvancedPrompt
                          : UI_TEXT.stemForgePrompt,
                      lang
                    )}{' '}
                    <span style={{ color: 'var(--vermilion)' }}>
                      “{t(currentStem.targetMeaning, lang)}”
                    </span>
                  </p>
                  <p
                    style={{
                      margin: 0,
                      fontSize: 13.5,
                      color: 'var(--ink-secondary)',
                    }}
                  >
                    {t(
                      forgeDeck === 'ch14'
                        ? UI_TEXT.ch14BridgeSubtitle
                        : forgeDeck === 'advanced'
                          ? LOCAL_ARCADE_TEXT.forgeAdvancedSubtitle
                          : UI_TEXT.stemForgeSubtitle,
                      lang
                    )}
                  </p>

                  <div className="stem-equation">
                    <span className="stem-base-chip">
                      <JpText
                        phrase={currentStem.baseVerb}
                        scriptLevel={scriptLevel}
                      />
                    </span>
                    <span className="stem-operator" aria-hidden="true">
                      →
                    </span>
                    <span className="stem-part-chip">
                      <JpText
                        phrase={currentStem.stem}
                        scriptLevel={scriptLevel}
                      />
                    </span>
                    <span className="stem-operator" aria-hidden="true">
                      +
                    </span>
                    <span
                      className={`stem-slot-chip ${stemSolved ? 'is-correct' : ''}`}
                    >
                      {stemSolved && solvedStemEnding ? (
                        <JpText
                          phrase={solvedStemEnding.jp}
                          scriptLevel={scriptLevel}
                        />
                      ) : (
                        '？'
                      )}
                    </span>
                  </div>

                  <div className="stem-choices-grid">
                    {shuffledStemOptions.map((opt) => {
                      const isCorrectChoice =
                        stemSolved && opt.id === currentStem.targetEndingId;
                      const isWrongChoice = stemWrongIds.includes(opt.id);
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          disabled={stemSolved || isWrongChoice}
                          className={`stem-choice-btn ${
                            isCorrectChoice
                              ? 'is-correct'
                              : isWrongChoice
                                ? 'is-wrong'
                                : ''
                          }`}
                          onClick={() => handleSelectStemOption(opt.id)}
                        >
                          <JpText
                            phrase={opt.jp}
                            scriptLevel={scriptLevel}
                            interactiveKanji={false}
                          />
                          {(stemSolved || isWrongChoice) && (
                            <span
                              style={{
                                fontFamily: 'var(--font-sans)',
                                fontSize: 11.5,
                                fontWeight: 600,
                                opacity: 0.85,
                              }}
                            >
                              {t(opt.label, lang)}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {stemSolved && (
                    <div className="feedback-banner is-correct">
                      <div className="feedback-header">
                        <span className="feedback-title">
                          <CheckCircle2 size={17} aria-hidden="true" />
                          {t(UI_TEXT.correctTitle, lang)}
                        </span>
                        <button
                          type="button"
                          className="audio-btn"
                          aria-label={t(UI_TEXT.ariaListen, lang)}
                          onClick={() =>
                            speakJapanese(currentStem.result, {
                              slow: slowAudio,
                              enabled: audioEnabled,
                            })
                          }
                        >
                          <Volume2 size={13} aria-hidden="true" />
                          {t(UI_TEXT.listen, lang)}
                        </button>
                      </div>
                      <div className="feedback-solution">
                        <JpText
                          phrase={currentStem.result}
                          scriptLevel={scriptLevel}
                        />
                      </div>
                      <p className="feedback-note">{t(currentStem.tip, lang)}</p>
                      <div style={{ marginTop: 12 }}>
                        <button
                          type="button"
                          className="btn btn-success"
                          onClick={handleNextStem}
                        >
                          {stemIndex + 1 >= activeForgeDrills.length
                            ? t(UI_TEXT.nextStep, lang)
                            : t(UI_TEXT.stemForgeNext, lang)}
                          <ArrowRight size={15} aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  )}
                </>
              )
            )}
          </div>
        </>
      )}

      {/* Sub-Mode 3: Particle Rush 60s Blitz */}
      {subMode === 'particle-rush' && (
        <div className="particle-blitz-card">
          {blitzPhase === 'idle' && (
            <div style={{ textAlign: 'center', padding: '16px 8px' }}>
              <span className="context-badge" style={{ marginBottom: 10 }}>
                <Timer size={13} aria-hidden="true" />
                {t(UI_TEXT.blitzTitle, lang)}
              </span>
              <h3 className="complete-title" style={{ marginTop: 6 }}>
                {t(UI_TEXT.blitzTitle, lang)}
              </h3>
              <p
                style={{
                  color: 'var(--ink-secondary)',
                  margin: '0 auto 14px',
                  maxWidth: 520,
                }}
              >
                {t(UI_TEXT.blitzSubtitle, lang)}
              </p>

              <div className="blitz-scope-row">
                <div
                  className="segmented-control"
                  role="tablist"
                  aria-label={t(LOCAL_ARCADE_TEXT.blitzScopeAria, lang)}
                >
                  <button
                    id="blitz-scope-tailored"
                    type="button"
                    role="tab"
                    aria-selected={blitzScope === 'tailored'}
                    className={`segmented-btn ${blitzScope === 'tailored' ? 'is-active' : ''}`}
                    onClick={() => setBlitzScope('tailored')}
                  >
                    {t(UI_TEXT.tailoredScopeLabel, lang)} {currentChapter}
                  </button>
                  <button
                    id="blitz-scope-all"
                    type="button"
                    role="tab"
                    aria-selected={blitzScope === 'all'}
                    className={`segmented-btn ${blitzScope === 'all' ? 'is-active' : ''}`}
                    onClick={() => setBlitzScope('all')}
                  >
                    {t(UI_TEXT.allBookChapters, lang)}
                  </button>
                </div>
                <span className="blitz-pool-meta">
                  {activeBlitzPool.length}{' '}
                  {t(LOCAL_ARCADE_TEXT.blitzItemsCount, lang)}
                </span>
              </div>

              {progress.bestBlitzScore > 0 && (
                <p
                  style={{
                    fontWeight: 700,
                    color: '#8f5c10',
                    marginBottom: 16,
                  }}
                >
                  <Trophy
                    size={15}
                    aria-hidden="true"
                    style={{ verticalAlign: '-2px', marginRight: 6 }}
                  />
                  {t(UI_TEXT.bestLabel, lang)}: {progress.bestBlitzScore}
                </p>
              )}
              <button
                id="blitz-start-btn"
                type="button"
                className="btn btn-primary"
                onClick={handleStartBlitz}
              >
                <Play size={15} aria-hidden="true" />
                {t(UI_TEXT.blitzStart, lang)}
              </button>
            </div>
          )}

          {blitzPhase === 'playing' && currentBlitzItem && (
            <>
              <div className="challenge-top" style={{ marginBottom: 4 }}>
                <div className="action-group" style={{ gap: 8 }}>
                  <span className="context-badge">
                    {lang === 'es' ? 'Cap.' : 'Ch.'} {currentBlitzItem.chapter}
                  </span>
                  <span
                    className="grammar-tag blitz-hud-chip blitz-timer-chip"
                    style={{
                      background:
                        timeLeft <= 10
                          ? 'var(--vermilion-soft)'
                          : 'var(--bg-washi-deep)',
                      color:
                        timeLeft <= 10
                          ? 'var(--vermilion-deep)'
                          : 'var(--ink-primary)',
                    }}
                  >
                    <Timer size={12} aria-hidden="true" />
                    <span>
                      {t(UI_TEXT.blitzTimer, lang)}:{' '}
                      <NumberFlow value={timeLeft} suffix="s" trend={-1} />
                    </span>
                  </span>
                </div>

                <div className="action-group" style={{ gap: 10 }}>
                  <span className="xp-pill blitz-hud-chip blitz-score-chip">
                    <span>
                      {t(UI_TEXT.blitzScore, lang)}:{' '}
                      <NumberFlow value={blitzScore} />
                    </span>
                  </span>
                  <span
                    className="keepsake-pill blitz-hud-chip blitz-combo-chip"
                    style={{
                      opacity: blitzCombo > 0 ? 1 : 0.65,
                    }}
                  >
                    <Flame size={13} aria-hidden="true" />
                    <span>
                      {t(UI_TEXT.blitzCombo, lang)}:{' '}
                      <NumberFlow value={blitzCombo} suffix="×" />
                    </span>
                  </span>
                </div>
              </div>

              <div
                className="blitz-timer-bar"
                role="progressbar"
                aria-label={t(UI_TEXT.blitzTimer, lang)}
                aria-valuenow={timeLeft}
                aria-valuemin={0}
                aria-valuemax={BLITZ_DURATION_SECONDS}
              >
                <div
                  className={`blitz-timer-fill ${timeLeft <= 10 ? 'is-urgent' : ''}`}
                  style={{
                    width: `${(timeLeft / BLITZ_DURATION_SECONDS) * 100}%`,
                  }}
                />
              </div>

              <div className="blitz-sentence">
                <JpText
                  phrase={currentBlitzItem.before}
                  scriptLevel={scriptLevel}
                />
                <span
                  className={`blitz-blank ${
                    blitzFeedback
                      ? blitzFeedback.isCorrect
                        ? 'is-correct'
                        : 'is-wrong'
                      : ''
                  }`}
                >
                  {blitzFeedback ? blitzFeedback.particle : '？'}
                </span>
                <JpText
                  phrase={currentBlitzItem.after}
                  scriptLevel={scriptLevel}
                />
              </div>

              <p
                style={{
                  textAlign: 'center',
                  margin: '6px 0 12px',
                  fontSize: 14.5,
                  color: 'var(--ink-secondary)',
                  fontWeight: 500,
                }}
              >
                {t(currentBlitzItem.translation, lang)}
              </p>

              <div className="blitz-choices">
                {currentBlitzItem.choices.map((particle) => {
                  const isPicked = blitzFeedback?.particle === particle;
                  const isRightAnswer =
                    blitzFeedback !== null &&
                    currentBlitzItem.correctParticles.includes(particle);
                  const stateClass =
                    blitzFeedback === null
                      ? ''
                      : isPicked && blitzFeedback.isCorrect
                        ? 'is-correct'
                        : isPicked && !blitzFeedback.isCorrect
                          ? 'is-wrong'
                          : !blitzFeedback.isCorrect && isRightAnswer
                            ? 'is-correct'
                            : '';

                  return (
                    <button
                      key={particle}
                      type="button"
                      disabled={blitzFeedback !== null}
                      className={`blitz-choice-btn ${stateClass}`}
                      onClick={() => handlePickBlitzParticle(particle)}
                    >
                      {particle}
                    </button>
                  );
                })}
              </div>

              {blitzFeedback && !blitzFeedback.isCorrect && (
                <div className="feedback-banner is-wrong">
                  <div className="feedback-header">
                    <span className="feedback-title">
                      <XCircle size={16} aria-hidden="true" />
                      {currentBlitzItem.correctParticles.join(' / ')}
                    </span>
                  </div>
                  <p className="feedback-note">
                    {t(currentBlitzItem.tip, lang)}
                  </p>
                </div>
              )}
            </>
          )}

          {blitzPhase === 'finished' && (
            <div style={{ textAlign: 'center', padding: '16px 8px' }}>
              <Trophy
                size={36}
                color="var(--ochre)"
                aria-hidden="true"
                style={{ marginBottom: 8 }}
              />
              <h3 className="complete-title" style={{ marginTop: 4 }}>
                {t(UI_TEXT.blitzTimesUp, lang)}
              </h3>
              {isNewRecord && (
                <div style={{ marginBottom: 14 }}>
                  <span className="hanko-stamp is-gold">
                    <Sparkles size={13} aria-hidden="true" />
                    {t(UI_TEXT.blitzNewRecord, lang)}
                  </span>
                </div>
              )}

              <div
                className="arcade-stats"
                style={{ justifyContent: 'center', marginBottom: 20 }}
              >
                <div className="stat-chip">
                  <span className="stat-chip-val">{blitzScore}</span>
                  <span className="stat-chip-lbl">
                    {t(UI_TEXT.blitzScore, lang)}
                  </span>
                </div>
                <div className="stat-chip">
                  <span
                    className="stat-chip-val"
                    style={{ color: 'var(--matcha)' }}
                  >
                    {blitzCorrectCount}
                  </span>
                  <span className="stat-chip-lbl">✓</span>
                </div>
                <div className="stat-chip">
                  <span
                    className="stat-chip-val"
                    style={{ color: 'var(--indigo)' }}
                  >
                    {blitzRunBestCombo}×
                  </span>
                  <span className="stat-chip-lbl">
                    {t(UI_TEXT.blitzCombo, lang)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                className="btn btn-primary"
                onClick={handleStartBlitz}
              >
                <RotateCcw size={15} aria-hidden="true" />
                {t(UI_TEXT.blitzPlayAgain, lang)}
              </button>
            </div>
          )}
        </div>
      )}

      {/* Sub-Mode 4: Hiragana, Katakana & Kanji N5 Practice Studio */}
      {subMode === 'script-practice' && (
        <ScriptPracticeView
          lang={lang}
          scriptLevel={scriptLevel}
          currentChapter={currentChapter}
          audioEnabled={audioEnabled}
          slowAudio={slowAudio}
          onAwardXp={onAwardScriptXp}
          masteredScriptIds={masteredScriptIds}
          onToggleMasteredScript={onToggleMasteredScript}
        />
      )}
    </section>
  );
};
