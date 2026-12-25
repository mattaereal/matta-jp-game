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
  BookOpen,
  CheckCircle2,
  Flame,
  GraduationCap,
  MapPin,
  MessageCircle,
  RotateCcw,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import type {
  BilingualText,
  GrammarChallenge,
  Lang,
  ScriptLevel,
  SrsItem,
  WordTile,
} from '../types/game';
import {
  REAL_JP_DRILLS,
  REAL_JP_EXPRESSIONS,
  REAL_JP_EXPRESSIONS_BY_ID,
  type RealJpCategory,
  type RealJpDrill,
  type RealJpExpression,
  type RealJpRegister,
} from '../data/realJapanese';
import { UI_TEXT, t } from '../i18n/ui';
import { triggerCelebrationBurst } from '../utils/celebration';
import { speakJapanese, stopJapaneseSpeech } from '../utils/speech';
import { JpText } from './JpText';
import { RichTextJp } from './RichTextJp';
import { VoicePracticeButton } from './VoicePracticeButton';
import '../styles/realJapanese.css';

export interface RealJapaneseViewProps {
  lang: Lang;
  scriptLevel: ScriptLevel;
  audioEnabled: boolean;
  slowAudio: boolean;
  srsItems?: Record<string, SrsItem>;
  onSavePhraseToSrs: (challenge: GrammarChallenge, wasMistake: boolean) => void;
  onAwardXp: (amount: number) => void;
}

type ViewMode = 'browse' | 'quiz';
type CategoryFilter = 'all' | RealJpCategory;
type RegisterFilter = 'all' | RealJpRegister;

interface QuizDeckItem {
  drill: RealJpDrill;
  shuffledOptionIds: string[];
}

const COPY = {
  title: {
    en: 'Real Japanese',
    es: 'Japonés real',
  },
  subtitle: {
    en: 'Everyday reactions (aizuchi), conversational connectors, and seasonal rituals—with formal vs. casual nuance.',
    es: 'Reacciones cotidianas (aizuchi), conectores de charla y expresiones tradicionales, con sus matices de registro.',
  },
  modeBrowse: {
    en: 'Browse & Listen',
    es: 'Explorar y escuchar',
  },
  modeQuiz: {
    en: 'Complete the Chat',
    es: 'Completa la charla',
  },
  catAll: {
    en: 'All',
    es: 'Todas',
  },
  catReactions: {
    en: 'Reactions',
    es: 'Reacciones',
  },
  catConnectors: {
    en: 'Connectors',
    es: 'Conectores',
  },
  catTraditions: {
    en: 'Traditions & Holidays',
    es: 'Tradiciones y fiestas',
  },
  regLabel: {
    en: 'Register',
    es: 'Registro',
  },
  regAll: {
    en: 'All',
    es: 'Todos',
  },
  regFormal: {
    en: 'Formal',
    es: 'Formal',
  },
  regEveryday: {
    en: 'Everyday',
    es: 'Cotidiano',
  },
  regCasual: {
    en: 'With Friends',
    es: 'Con amigos',
  },
  saveSrs: {
    en: '+ Save to SRS',
    es: '+ Guardar en SRS',
  },
  savedSrs: {
    en: 'Saved in SRS',
    es: 'Guardado en SRS',
  },
  exampleHeading: {
    en: 'In real conversation',
    es: 'En una charla real',
  },
  speakerALabel: {
    en: 'A',
    es: 'A',
  },
  speakerBLabel: {
    en: 'You',
    es: 'Tú',
  },
  emptyFilterTitle: {
    en: 'No expressions match this filter combination.',
    es: 'No hay expresiones con esta combinación de filtros.',
  },
  emptyFilterNote: {
    en: 'Traditional and holiday greetings in Japanese are naturally formal or everyday polite.',
    es: 'Las expresiones tradicionales y de fiestas en japonés suelen usarse en registro formal o cotidiano.',
  },
  resetFilters: {
    en: 'Show all registers',
    es: 'Ver todos los registros',
  },
  quizProgressLabel: {
    en: 'Chat',
    es: 'Charla',
  },
  quizStreakLabel: {
    en: 'Streak',
    es: 'Racha',
  },
  quizScoreLabel: {
    en: 'Correct',
    es: 'Aciertos',
  },
  quizSpeakerA: {
    en: 'They say',
    es: 'Te dicen',
  },
  quizYourReply: {
    en: 'Your reply',
    es: 'Tu respuesta',
  },
  quizPickPrompt: {
    en: 'Pick the expression that fits both the meaning and the social register:',
    es: 'Elige la expresión que encaja en significado y nivel de cortesía:',
  },
  quizCorrectBanner: {
    en: 'Spot on! +15 XP',
    es: '¡Exacto! +15 XP',
  },
  quizWrongBanner: {
    en: 'Not quite — check the meaning & register',
    es: '¡Casi! Revisa el matiz y el registro',
  },
  quizWhyHeading: {
    en: 'Why this fits',
    es: 'Por qué encaja aquí',
  },
  quizNext: {
    en: 'Next Chat',
    es: 'Siguiente charla',
  },
  quizFinish: {
    en: 'See Summary',
    es: 'Ver resumen',
  },
  quizShortcuts: {
    en: 'Shortcuts: 1–4 pick · R replay audio · Enter next',
    es: 'Atajos: 1–4 elegir · R repetir audio · Enter siguiente',
  },
  summaryTitle: {
    en: 'Round complete!',
    es: '¡Ronda completada!',
  },
  summarySubtitle: {
    en: 'Every reaction and connector gets faster once you hear it in real dialogues.',
    es: 'Cada reacción y conector sale más natural cuanto más lo escuchas en diálogo real.',
  },
  summaryAccuracy: {
    en: 'Accuracy',
    es: 'Precisión',
  },
  summaryBestStreak: {
    en: 'Best streak',
    es: 'Mejor racha',
  },
  summaryXpEarned: {
    en: 'XP earned',
    es: 'XP ganados',
  },
  summaryPlayAgain: {
    en: 'Play New Shuffled Round',
    es: 'Nueva ronda al azar',
  },
  summaryBackBrowse: {
    en: 'Browse All Expressions',
    es: 'Explorar expresiones',
  },
  ariaModeSwitch: {
    en: 'Real Japanese view mode',
    es: 'Modo de japonés real',
  },
  ariaCategoryFilter: {
    en: 'Filter by category',
    es: 'Filtrar por categoría',
  },
  ariaRegisterFilter: {
    en: 'Filter by register',
    es: 'Filtrar por registro',
  },
  ariaListenExample: {
    en: 'Listen to example conversation',
    es: 'Escuchar ejemplo en japonés',
  },
  ariaListenLine: {
    en: 'Listen to Japanese line',
    es: 'Escuchar frase en japonés',
  },
  srsTagPrefix: {
    en: 'Real Japanese',
    es: 'Japonés real',
  },
} as const;

const CATEGORY_META: Array<{
  id: RealJpCategory;
  label: BilingualText;
}> = [
  { id: 'reactions', label: COPY.catReactions },
  { id: 'connectors', label: COPY.catConnectors },
  { id: 'traditions', label: COPY.catTraditions },
];

const REGISTER_META: Array<{
  id: RealJpRegister;
  label: BilingualText;
}> = [
  { id: 'formal', label: COPY.regFormal },
  { id: 'everyday', label: COPY.regEveryday },
  { id: 'casual', label: COPY.regCasual },
];

function getCategoryLabel(category: RealJpCategory, lang: Lang): string {
  switch (category) {
    case 'reactions':
      return t(COPY.catReactions, lang);
    case 'connectors':
      return t(COPY.catConnectors, lang);
    case 'traditions':
      return t(COPY.catTraditions, lang);
  }
}

function getRegisterLabel(register: RealJpRegister, lang: Lang): string {
  switch (register) {
    case 'formal':
      return t(COPY.regFormal, lang);
    case 'everyday':
      return t(COPY.regEveryday, lang);
    case 'casual':
      return t(COPY.regCasual, lang);
  }
}

function shuffleArray<T>(items: readonly T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildQuizDeck(category: CategoryFilter): QuizDeckItem[] {
  const source =
    category === 'all'
      ? REAL_JP_DRILLS
      : REAL_JP_DRILLS.filter((d) => d.category === category);
  return shuffleArray(source).map((drill) => ({
    drill,
    shuffledOptionIds: shuffleArray(drill.optionIds),
  }));
}

function getRealJpSrsId(exprId: string): string {
  return `realjp:${exprId}`;
}

function expressionToGrammarChallenge(
  expr: RealJpExpression
): GrammarChallenge {
  const catEn = getCategoryLabel(expr.category, 'en');
  const catEs = getCategoryLabel(expr.category, 'es');

  const seenKana = new Set<string>([expr.jp.kana.trim()]);
  const distractors: RealJpExpression[] = [];
  const tryPick = (pool: readonly RealJpExpression[]) => {
    for (const cand of shuffleArray(pool)) {
      if (distractors.length >= 3) break;
      if (cand.id === expr.id) continue;
      const kanaKey = cand.jp.kana.trim();
      if (seenKana.has(kanaKey)) continue;
      seenKana.add(kanaKey);
      distractors.push(cand);
    }
  };

  tryPick(REAL_JP_EXPRESSIONS.filter((e) => e.category === expr.category));
  if (distractors.length < 3) {
    tryPick(REAL_JP_EXPRESSIONS);
  }

  const tiles: WordTile[] = [
    { id: 'rj-target', jp: expr.jp, role: 'expr' },
    ...distractors.map((dist, idx) => ({
      id: `rj-dist-${idx}`,
      jp: dist.jp,
      role: 'expr' as const,
    })),
  ];

  return {
    id: getRealJpSrsId(expr.id),
    chapter: 0,
    grammarTag: {
      en: `${COPY.srsTagPrefix.en} · ${catEn}`,
      es: `${COPY.srsTagPrefix.es} · ${catEs}`,
    },
    prompt: expr.meaning,
    tiles,
    acceptedTileSequences: [['rj-target']],
    solution: expr.jp,
    grammarNote: expr.usageNote,
  };
}

interface ExpressionCardProps {
  expr: RealJpExpression;
  lang: Lang;
  scriptLevel: ScriptLevel;
  slowAudio: boolean;
  isSaved: boolean;
  onToggleSrs: (expr: RealJpExpression) => void;
}

const RealJpExpressionCard: React.FC<ExpressionCardProps> = ({
  expr,
  lang,
  scriptLevel,
  slowAudio,
  isSaved,
  onToggleSrs,
}) => {
  const [voiceSlot, setVoiceSlot] = useState<HTMLDivElement | null>(null);

  return (
    <article className="rj-card">
      <div className="rj-card-top">
        <div className="rj-card-badges">
          <span className={`rj-reg-badge is-${expr.register}`}>
            {getRegisterLabel(expr.register, lang)}
          </span>
          <span className="rj-cat-tag">
            {getCategoryLabel(expr.category, lang)}
          </span>
        </div>

        <button
          type="button"
          className={`rj-srs-btn ${isSaved ? 'is-saved' : ''}`}
          aria-pressed={isSaved}
          onClick={() => onToggleSrs(expr)}
        >
          {isSaved ? (
            <>
              <BookmarkCheck size={13} aria-hidden="true" />
              <span>{t(COPY.savedSrs, lang)}</span>
            </>
          ) : (
            <>
              <Bookmark size={13} aria-hidden="true" />
              <span>{t(COPY.saveSrs, lang)}</span>
            </>
          )}
        </button>
      </div>

      <div className="rj-card-hero">
        <div className="rj-card-phrase-block">
          <div className="rj-card-jp">
            <JpText phrase={expr.jp} scriptLevel={scriptLevel} />
          </div>
          <div className="rj-card-meaning">{t(expr.meaning, lang)}</div>
        </div>

        <div className="rj-card-audio-actions">
          <button
            type="button"
            className="audio-btn"
            aria-label={t(UI_TEXT.ariaListen, lang)}
            onClick={() =>
              speakJapanese(expr.jp, { slow: slowAudio, enabled: true })
            }
          >
            <Volume2 size={14} aria-hidden="true" />
            <span>{t(UI_TEXT.listen, lang)}</span>
          </button>
          <VoicePracticeButton
            target={expr.jp}
            lang={lang}
            scriptLevel={scriptLevel}
            slowAudio={slowAudio}
            compact={true}
            resultContainer={voiceSlot}
          />
        </div>
      </div>

      <div ref={setVoiceSlot} className="rj-voice-slot" />

      <p className="rj-card-note">
        <RichTextJp text={t(expr.usageNote, lang)} scriptLevel={scriptLevel} />
      </p>

      <div className="rj-example-box">
        <div className="rj-example-head">
          <span className="rj-example-kicker">
            <MessageCircle size={12} aria-hidden="true" />
            <span>{t(COPY.exampleHeading, lang)}</span>
          </span>
          <button
            type="button"
            className="audio-btn rj-example-listen-btn"
            aria-label={t(COPY.ariaListenExample, lang)}
            onClick={() =>
              speakJapanese(expr.example.jp, { slow: slowAudio, enabled: true })
            }
          >
            <Volume2 size={13} aria-hidden="true" />
            <span>{t(UI_TEXT.listen, lang)}</span>
          </button>
        </div>

        {expr.example.speakerA && (
          <div className="rj-example-turn is-other">
            <span className="rj-turn-tag">{t(COPY.speakerALabel, lang)}</span>
            <div className="rj-turn-body">
              <div className="rj-turn-jp">
                <JpText
                  phrase={expr.example.speakerA}
                  scriptLevel={scriptLevel}
                />
              </div>
              {expr.example.speakerATr && (
                <div className="rj-turn-tr">
                  {t(expr.example.speakerATr, lang)}
                </div>
              )}
            </div>
          </div>
        )}

        <div className="rj-example-turn is-reply">
          <span className="rj-turn-tag is-you">
            {t(COPY.speakerBLabel, lang)}
          </span>
          <div className="rj-turn-body">
            <div className="rj-turn-jp">
              <JpText phrase={expr.example.jp} scriptLevel={scriptLevel} />
            </div>
            <div className="rj-turn-tr">
              {t(expr.example.translation, lang)}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

export const RealJapaneseView: React.FC<RealJapaneseViewProps> = ({
  lang,
  scriptLevel,
  audioEnabled,
  slowAudio,
  srsItems = {},
  onSavePhraseToSrs,
  onAwardXp,
}) => {
  const [viewMode, setViewMode] = useState<ViewMode>('browse');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [registerFilter, setRegisterFilter] = useState<RegisterFilter>('all');

  // Quiz state
  const [quizCategory, setQuizCategory] = useState<CategoryFilter>('all');
  const [quizDeck, setQuizDeck] = useState<QuizDeckItem[]>(() =>
    buildQuizDeck('all')
  );
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizSessionId, setQuizSessionId] = useState(1);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizStreak, setQuizStreak] = useState(0);
  const [quizBestStreak, setQuizBestStreak] = useState(0);
  const [quizXpEarned, setQuizXpEarned] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [quizVoiceSlot, setQuizVoiceSlot] = useState<HTMLDivElement | null>(
    null
  );

  const slowAudioRef = useRef(slowAudio);
  useEffect(() => {
    slowAudioRef.current = slowAudio;
  }, [slowAudio]);

  // Stop speech cleanly on unmount
  useEffect(() => {
    return () => {
      stopJapaneseSpeech();
    };
  }, []);

  // Category counts for Browse & Quiz
  const browseCatCounts = useMemo(() => {
    return {
      all: REAL_JP_EXPRESSIONS.length,
      reactions: REAL_JP_EXPRESSIONS.filter((e) => e.category === 'reactions')
        .length,
      connectors: REAL_JP_EXPRESSIONS.filter((e) => e.category === 'connectors')
        .length,
      traditions: REAL_JP_EXPRESSIONS.filter((e) => e.category === 'traditions')
        .length,
    };
  }, []);

  const quizCatCounts = useMemo(() => {
    return {
      all: REAL_JP_DRILLS.length,
      reactions: REAL_JP_DRILLS.filter((d) => d.category === 'reactions')
        .length,
      connectors: REAL_JP_DRILLS.filter((d) => d.category === 'connectors')
        .length,
      traditions: REAL_JP_DRILLS.filter((d) => d.category === 'traditions')
        .length,
    };
  }, []);

  const categoryScopedExpressions = useMemo(() => {
    if (categoryFilter === 'all') return REAL_JP_EXPRESSIONS;
    return REAL_JP_EXPRESSIONS.filter((e) => e.category === categoryFilter);
  }, [categoryFilter]);

  const registerCounts = useMemo(() => {
    return {
      all: categoryScopedExpressions.length,
      formal: categoryScopedExpressions.filter((e) => e.register === 'formal')
        .length,
      everyday: categoryScopedExpressions.filter(
        (e) => e.register === 'everyday'
      ).length,
      casual: categoryScopedExpressions.filter((e) => e.register === 'casual')
        .length,
    };
  }, [categoryScopedExpressions]);

  const filteredExpressions = useMemo(() => {
    if (registerFilter === 'all') return categoryScopedExpressions;
    return categoryScopedExpressions.filter(
      (e) => e.register === registerFilter
    );
  }, [categoryScopedExpressions, registerFilter]);

  const activeDeckItem =
    !quizFinished && quizIndex < quizDeck.length ? quizDeck[quizIndex] : null;
  const activeDrill = activeDeckItem?.drill ?? null;
  const activeCorrectExpr = activeDrill
    ? REAL_JP_EXPRESSIONS_BY_ID[activeDrill.correctExpressionId]
    : null;

  const isAnswered = selectedOptionId !== null;
  const isCorrectAnswer =
    isAnswered &&
    activeDrill !== null &&
    selectedOptionId === activeDrill.correctExpressionId;

  // Auto-play Character A's lead line whenever a new quiz drill appears
  useEffect(() => {
    if (viewMode !== 'quiz' || !activeDrill || !audioEnabled) return;
    speakJapanese(activeDrill.leadLine, {
      slow: slowAudioRef.current,
      enabled: true,
      delayMs: 320,
    });
  }, [viewMode, quizSessionId, activeDrill, audioEnabled]);

  const startFreshQuiz = useCallback((nextCategory: CategoryFilter) => {
    stopJapaneseSpeech();
    setQuizCategory(nextCategory);
    setQuizDeck(buildQuizDeck(nextCategory));
    setQuizIndex(0);
    setSelectedOptionId(null);
    setQuizScore(0);
    setQuizStreak(0);
    setQuizBestStreak(0);
    setQuizXpEarned(0);
    setQuizFinished(false);
    setQuizSessionId((prev) => prev + 1);
  }, []);

  const handleModeSwitch = useCallback(
    (nextMode: ViewMode) => {
      if (nextMode === viewMode) return;
      stopJapaneseSpeech();
      setViewMode(nextMode);
      if (nextMode === 'quiz' && quizFinished) {
        startFreshQuiz(quizCategory);
      }
    },
    [viewMode, quizFinished, quizCategory, startFreshQuiz]
  );

  const handleToggleSrs = useCallback(
    (expr: RealJpExpression) => {
      onSavePhraseToSrs(expressionToGrammarChallenge(expr), false);
    },
    [onSavePhraseToSrs]
  );

  const handlePickOption = useCallback(
    (optionId: string, originEl?: HTMLElement | null) => {
      if (!activeDrill || selectedOptionId !== null) return;
      setSelectedOptionId(optionId);
      const hit = optionId === activeDrill.correctExpressionId;

      if (hit) {
        const nextStreak = quizStreak + 1;
        setQuizScore((prev) => prev + 1);
        setQuizStreak(nextStreak);
        setQuizBestStreak((prev) => Math.max(prev, nextStreak));
        setQuizXpEarned((prev) => prev + 15);
        onAwardXp(15);

        if (nextStreak > 0 && nextStreak % 3 === 0) {
          triggerCelebrationBurst('gold', originEl);
        }
        if (audioEnabled) {
          speakJapanese(activeDrill.fullReply, {
            slow: slowAudio,
            enabled: true,
            delayMs: 220,
          });
        }
      } else {
        setQuizStreak(0);
      }
    },
    [activeDrill, selectedOptionId, quizStreak, onAwardXp, audioEnabled, slowAudio]
  );

  const handleNextDrill = useCallback(() => {
    if (!activeDrill || selectedOptionId === null) return;
    stopJapaneseSpeech();

    if (quizIndex + 1 >= quizDeck.length) {
      setQuizFinished(true);
      const accuracy =
        quizDeck.length > 0 ? Math.round((quizScore / quizDeck.length) * 100) : 0;
      if (accuracy >= 70) {
        triggerCelebrationBurst('sakura');
      }
    } else {
      setQuizIndex((prev) => prev + 1);
      setSelectedOptionId(null);
    }
  }, [activeDrill, selectedOptionId, quizIndex, quizDeck.length, quizScore]);

  // Desktop keyboard shortcuts in quiz mode (1-4 pick, R replay, Enter next)
  useEffect(() => {
    if (viewMode !== 'quiz') return;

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
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (document.querySelector('[role="dialog"], [role="alertdialog"]')) {
        return;
      }

      const isInteractiveFocus = Boolean(
        target?.closest('button, a, [role="button"], [role="tab"]')
      );

      if (quizFinished) {
        if (event.key === 'Enter' && !isInteractiveFocus) {
          event.preventDefault();
          startFreshQuiz(quizCategory);
        }
        return;
      }

      if (!activeDeckItem || !activeDrill) return;

      if (!isAnswered && ['1', '2', '3', '4'].includes(event.key)) {
        const idx = Number(event.key) - 1;
        const optId = activeDeckItem.shuffledOptionIds[idx];
        if (optId) {
          event.preventDefault();
          handlePickOption(optId);
        }
        return;
      }

      if (event.key === 'r' || event.key === 'R') {
        event.preventDefault();
        speakJapanese(isAnswered ? activeDrill.fullReply : activeDrill.leadLine, {
          slow: slowAudio,
          enabled: true,
        });
        return;
      }

      if (isAnswered && event.key === 'Enter' && !isInteractiveFocus) {
        event.preventDefault();
        handleNextDrill();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    viewMode,
    quizFinished,
    quizCategory,
    startFreshQuiz,
    activeDeckItem,
    activeDrill,
    isAnswered,
    handlePickOption,
    handleNextDrill,
    slowAudio,
  ]);

  const progressPct =
    quizDeck.length > 0
      ? Math.round(
          ((quizIndex + (isAnswered ? 1 : 0)) / quizDeck.length) * 100
        )
      : 0;

  const accuracyPct =
    quizDeck.length > 0 ? Math.round((quizScore / quizDeck.length) * 100) : 0;

  return (
    <section className="rj-view" aria-label={t(COPY.title, lang)}>
      {/* Top Header + Mode Switcher */}
      <header className="rj-header">
        <div className="rj-header-copy">
          <div className="rj-title-row">
            <h2 className="rj-title">{t(COPY.title, lang)}</h2>
            <span className="rj-count-pill">
              <strong>{REAL_JP_EXPRESSIONS.length}</strong>
              <span>·</span>
              <span>
                {REAL_JP_DRILLS.length}{' '}
                {lang === 'es' ? 'charlas' : 'dialogues'}
              </span>
            </span>
          </div>
          <p className="rj-subtitle">{t(COPY.subtitle, lang)}</p>
        </div>

        <div
          className="rj-mode-seg"
          role="tablist"
          aria-label={t(COPY.ariaModeSwitch, lang)}
        >
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'browse'}
            className={`rj-mode-btn ${viewMode === 'browse' ? 'is-active' : ''}`}
            onClick={() => handleModeSwitch('browse')}
          >
            <BookOpen size={14} aria-hidden="true" />
            <span>{t(COPY.modeBrowse, lang)}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'quiz'}
            className={`rj-mode-btn ${viewMode === 'quiz' ? 'is-active' : ''}`}
            onClick={() => handleModeSwitch('quiz')}
          >
            <GraduationCap size={14} aria-hidden="true" />
            <span>{t(COPY.modeQuiz, lang)}</span>
          </button>
        </div>
      </header>

      {/* ================================================================
          MODE 1: BROWSE & LISTEN
         ================================================================ */}
      {viewMode === 'browse' ? (
        <div className="rj-browse-wrap">
          <div className="rj-filters-panel">
            {/* Primary Category Filter Strip */}
            <div
              className="rj-filter-strip"
              role="group"
              aria-label={t(COPY.ariaCategoryFilter, lang)}
            >
              <button
                type="button"
                aria-pressed={categoryFilter === 'all'}
                className={`rj-cat-chip ${categoryFilter === 'all' ? 'is-active' : ''}`}
                onClick={() => setCategoryFilter('all')}
              >
                <span>{t(COPY.catAll, lang)}</span>
                <span className="rj-chip-count">{browseCatCounts.all}</span>
              </button>

              {CATEGORY_META.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={categoryFilter === cat.id}
                  className={`rj-cat-chip ${categoryFilter === cat.id ? 'is-active' : ''}`}
                  onClick={() => setCategoryFilter(cat.id)}
                >
                  <span>{t(cat.label, lang)}</span>
                  <span className="rj-chip-count">
                    {browseCatCounts[cat.id]}
                  </span>
                </button>
              ))}
            </div>

            {/* Secondary Register Filter Row */}
            <div
              className="rj-register-strip"
              role="group"
              aria-label={t(COPY.ariaRegisterFilter, lang)}
            >
              <span className="rj-register-label">
                {t(COPY.regLabel, lang)}:
              </span>
              <button
                type="button"
                aria-pressed={registerFilter === 'all'}
                className={`rj-reg-chip ${registerFilter === 'all' ? 'is-active' : ''}`}
                onClick={() => setRegisterFilter('all')}
              >
                <span>{t(COPY.regAll, lang)}</span>
                <span className="rj-reg-chip-count">{registerCounts.all}</span>
              </button>
              {REGISTER_META.map((reg) => (
                <button
                  key={reg.id}
                  type="button"
                  aria-pressed={registerFilter === reg.id}
                  className={`rj-reg-chip is-${reg.id} ${registerFilter === reg.id ? 'is-active' : ''}`}
                  onClick={() => setRegisterFilter(reg.id)}
                >
                  <span className={`rj-reg-dot is-${reg.id}`} aria-hidden="true" />
                  <span>{t(reg.label, lang)}</span>
                  <span className="rj-reg-chip-count">
                    {registerCounts[reg.id]}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {filteredExpressions.length === 0 ? (
            <div className="rj-empty-card">
              <p className="rj-empty-title">
                {t(COPY.emptyFilterTitle, lang)}
              </p>
              <p className="rj-empty-note">{t(COPY.emptyFilterNote, lang)}</p>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setRegisterFilter('all')}
              >
                <RotateCcw size={14} aria-hidden="true" />
                <span>{t(COPY.resetFilters, lang)}</span>
              </button>
            </div>
          ) : (
            <div className="rj-grid">
              {filteredExpressions.map((expr) => (
                <RealJpExpressionCard
                  key={expr.id}
                  expr={expr}
                  lang={lang}
                  scriptLevel={scriptLevel}
                  slowAudio={slowAudio}
                  isSaved={Boolean(srsItems[getRealJpSrsId(expr.id)])}
                  onToggleSrs={handleToggleSrs}
                />
              ))}
            </div>
          )}
        </div>
      ) : (
        /* ================================================================
           MODE 2: COMPLETE THE CHAT (MICRO-DIALOGUE QUIZ)
           ================================================================ */
        <div className="rj-quiz-wrap">
          {/* Quiz Category Selector + Live Stats Bar */}
          <div className="rj-quiz-toolbar">
            <div
              className="rj-filter-strip"
              role="group"
              aria-label={t(COPY.ariaCategoryFilter, lang)}
            >
              <button
                type="button"
                aria-pressed={quizCategory === 'all'}
                className={`rj-cat-chip ${quizCategory === 'all' ? 'is-active' : ''}`}
                onClick={() => startFreshQuiz('all')}
              >
                <span>{t(COPY.catAll, lang)}</span>
                <span className="rj-chip-count">{quizCatCounts.all}</span>
              </button>
              {CATEGORY_META.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={quizCategory === cat.id}
                  className={`rj-cat-chip ${quizCategory === cat.id ? 'is-active' : ''}`}
                  onClick={() => startFreshQuiz(cat.id)}
                >
                  <span>{t(cat.label, lang)}</span>
                  <span className="rj-chip-count">{quizCatCounts[cat.id]}</span>
                </button>
              ))}
            </div>

            <div className="rj-quiz-stats" aria-live="polite">
              <div className="rj-stat-chip">
                <span className="rj-stat-lbl">
                  {t(COPY.quizProgressLabel, lang)}
                </span>
                <span className="rj-stat-val">
                  {Math.min(quizIndex + 1, quizDeck.length)}/{quizDeck.length}
                </span>
              </div>
              <div
                className="rj-stat-chip is-streak"
                title={t(COPY.quizStreakLabel, lang)}
                aria-label={`${t(COPY.quizStreakLabel, lang)}: ${quizStreak}`}
              >
                <Flame size={13} aria-hidden="true" />
                <span className="rj-stat-val">
                  <NumberFlow value={quizStreak} />
                </span>
              </div>
              <div
                className="rj-stat-chip is-score"
                title={t(COPY.quizScoreLabel, lang)}
                aria-label={`${t(COPY.quizScoreLabel, lang)}: ${quizScore}`}
              >
                <CheckCircle2 size={13} aria-hidden="true" />
                <span className="rj-stat-val">
                  <NumberFlow value={quizScore} />
                </span>
              </div>
            </div>
          </div>

          {/* Progress Rail */}
          <div className="rj-progress-track" aria-hidden="true">
            <div
              className="rj-progress-fill"
              style={{ width: `${quizFinished ? 100 : progressPct}%` }}
            />
          </div>

          {quizFinished ? (
            /* Round Complete Summary Card */
            <div className="rj-summary-card">
              <div className="rj-summary-badge">
                <Sparkles size={16} aria-hidden="true" />
                <span>{t(COPY.summaryTitle, lang)}</span>
              </div>

              <div className="rj-summary-score-hero">
                <span className="rj-summary-score-big">
                  {quizScore} / {quizDeck.length}
                </span>
                <p className="rj-summary-sub">
                  {t(COPY.summarySubtitle, lang)}
                </p>
              </div>

              <div className="rj-summary-metrics">
                <div className="rj-summary-metric">
                  <span className="rj-summary-metric-val">{accuracyPct}%</span>
                  <span className="rj-summary-metric-lbl">
                    {t(COPY.summaryAccuracy, lang)}
                  </span>
                </div>
                <div className="rj-summary-metric">
                  <span className="rj-summary-metric-val">
                    {quizBestStreak}
                  </span>
                  <span className="rj-summary-metric-lbl">
                    {t(COPY.summaryBestStreak, lang)}
                  </span>
                </div>
                <div className="rj-summary-metric is-xp">
                  <span className="rj-summary-metric-val">
                    +{quizXpEarned} XP
                  </span>
                  <span className="rj-summary-metric-lbl">
                    {t(COPY.summaryXpEarned, lang)}
                  </span>
                </div>
              </div>

              <div className="rj-summary-actions">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => startFreshQuiz(quizCategory)}
                >
                  <RotateCcw size={15} aria-hidden="true" />
                  <span>{t(COPY.summaryPlayAgain, lang)}</span>
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => handleModeSwitch('browse')}
                >
                  <BookOpen size={15} aria-hidden="true" />
                  <span>{t(COPY.summaryBackBrowse, lang)}</span>
                </button>
              </div>
            </div>
          ) : activeDrill && activeDeckItem && activeCorrectExpr ? (
            /* Active Micro-Dialogue Quiz Card */
            <article className="rj-quiz-card">
              {/* Context Setting + Register Clue */}
              <div className="rj-quiz-meta-row">
                <div className="rj-quiz-setting">
                  <MapPin size={14} aria-hidden="true" />
                  <span>{t(activeDrill.setting, lang)}</span>
                </div>
                <span className={`rj-reg-badge is-${activeDrill.register}`}>
                  {getRegisterLabel(activeDrill.register, lang)}
                </span>
              </div>

              {/* Dialogue Bubbles */}
              <div className="rj-dialogue-stage">
                {/* Character A's line */}
                <div className="rj-bubble is-lead">
                  <div className="rj-bubble-top">
                    <span className="rj-bubble-speaker">
                      {t(COPY.quizSpeakerA, lang)}
                    </span>
                    <button
                      type="button"
                      className="audio-btn"
                      aria-label={t(COPY.ariaListenLine, lang)}
                      onClick={() =>
                        speakJapanese(activeDrill.leadLine, {
                          slow: slowAudio,
                          enabled: true,
                        })
                      }
                    >
                      <Volume2 size={14} aria-hidden="true" />
                      <span>{t(UI_TEXT.listen, lang)}</span>
                    </button>
                  </div>

                  <div className="rj-bubble-jp">
                    <JpText
                      phrase={activeDrill.leadLine}
                      scriptLevel={scriptLevel}
                    />
                  </div>
                  <div className="rj-bubble-tr">
                    {t(activeDrill.leadTranslation, lang)}
                  </div>
                </div>

                {/* User Reply Slot */}
                <div
                  className={`rj-bubble is-reply ${
                    isAnswered
                      ? isCorrectAnswer
                        ? 'is-correct'
                        : 'is-wrong'
                      : ''
                  }`}
                >
                  <div className="rj-bubble-top">
                    <span className="rj-bubble-speaker is-you">
                      {t(COPY.quizYourReply, lang)}
                    </span>
                    {isAnswered && (
                      <button
                        type="button"
                        className="audio-btn"
                        aria-label={t(COPY.ariaListenLine, lang)}
                        onClick={() =>
                          speakJapanese(activeDrill.fullReply, {
                            slow: slowAudio,
                            enabled: true,
                          })
                        }
                      >
                        <Volume2 size={14} aria-hidden="true" />
                        <span>{t(UI_TEXT.listen, lang)}</span>
                      </button>
                    )}
                  </div>

                  {isAnswered ? (
                    <>
                      <div className="rj-bubble-jp">
                        <JpText
                          phrase={activeDrill.fullReply}
                          scriptLevel={scriptLevel}
                        />
                      </div>
                      <div className="rj-bubble-tr">
                        {t(activeDrill.fullReplyTranslation, lang)}
                      </div>
                    </>
                  ) : (
                    <div className="rj-reply-slot-line">
                      {activeDrill.beforeBlank && (
                        <JpText
                          phrase={activeDrill.beforeBlank}
                          scriptLevel={scriptLevel}
                        />
                      )}
                      <span
                        className="rj-blank-pill"
                        aria-label={
                          lang === 'es' ? 'espacio en blanco' : 'blank'
                        }
                      >
                        [ ___ ]
                      </span>
                      {activeDrill.afterBlank && (
                        <JpText
                          phrase={activeDrill.afterBlank}
                          scriptLevel={scriptLevel}
                        />
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* 4 Clickable Japanese Options */}
              {!isAnswered && (
                <p className="rj-pick-prompt">
                  {t(COPY.quizPickPrompt, lang)}
                </p>
              )}

              <div className="rj-options-grid">
                {activeDeckItem.shuffledOptionIds.map((optId, idx) => {
                  const optExpr = REAL_JP_EXPRESSIONS_BY_ID[optId];
                  if (!optExpr) return null;

                  const isPicked = selectedOptionId === optId;
                  const isRightOpt = optId === activeDrill.correctExpressionId;

                  const btnStateClass = isAnswered
                    ? isRightOpt
                      ? 'is-correct'
                      : isPicked
                        ? 'is-wrong'
                        : 'is-muted'
                    : '';

                  return (
                    <button
                      key={optId}
                      type="button"
                      disabled={isAnswered}
                      className={`rj-option-btn ${btnStateClass}`}
                      onClick={(e) =>
                        handlePickOption(optId, e.currentTarget)
                      }
                    >
                      <span className="rj-option-kbd" aria-hidden="true">
                        {idx + 1}
                      </span>
                      <span className="rj-option-content">
                        <span className="rj-option-jp">
                          <JpText
                            phrase={optExpr.jp}
                            scriptLevel={scriptLevel}
                            interactiveKanji={false}
                          />
                        </span>
                        {isAnswered && (
                          <span className="rj-option-reveal-meta">
                            <span className="rj-option-meaning">
                              {t(optExpr.meaning, lang)}
                            </span>
                            <span
                              className={`rj-reg-badge is-mini is-${optExpr.register}`}
                            >
                              {getRegisterLabel(optExpr.register, lang)}
                            </span>
                          </span>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Post-Answer Feedback Reveal */}
              {isAnswered && (
                <div
                  className={`rj-feedback-panel ${
                    isCorrectAnswer ? 'is-correct' : 'is-wrong'
                  }`}
                  role="status"
                  aria-live="polite"
                >
                  <div className="rj-feedback-head">
                    <span className="rj-feedback-verdict">
                      {isCorrectAnswer ? (
                        <CheckCircle2 size={16} aria-hidden="true" />
                      ) : (
                        <XCircle size={16} aria-hidden="true" />
                      )}
                      <span>
                        {isCorrectAnswer
                          ? t(COPY.quizCorrectBanner, lang)
                          : t(COPY.quizWrongBanner, lang)}
                      </span>
                    </span>

                    <div className="rj-feedback-tools">
                      <button
                        type="button"
                        className="audio-btn"
                        aria-label={t(UI_TEXT.ariaListen, lang)}
                        onClick={() =>
                          speakJapanese(activeDrill.fullReply, {
                            slow: slowAudio,
                            enabled: true,
                          })
                        }
                      >
                        <Volume2 size={14} aria-hidden="true" />
                        <span>{t(UI_TEXT.listen, lang)}</span>
                      </button>

                      <VoicePracticeButton
                        target={activeDrill.fullReply}
                        lang={lang}
                        scriptLevel={scriptLevel}
                        slowAudio={slowAudio}
                        resultContainer={quizVoiceSlot}
                      />

                      <button
                        type="button"
                        className={`rj-srs-btn ${
                          srsItems[getRealJpSrsId(activeCorrectExpr.id)]
                            ? 'is-saved'
                            : ''
                        }`}
                        aria-pressed={Boolean(
                          srsItems[getRealJpSrsId(activeCorrectExpr.id)]
                        )}
                        onClick={() => handleToggleSrs(activeCorrectExpr)}
                      >
                        {srsItems[getRealJpSrsId(activeCorrectExpr.id)] ? (
                          <>
                            <BookmarkCheck size={13} aria-hidden="true" />
                            <span>{t(COPY.savedSrs, lang)}</span>
                          </>
                        ) : (
                          <>
                            <Bookmark size={13} aria-hidden="true" />
                            <span>{t(COPY.saveSrs, lang)}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div ref={setQuizVoiceSlot} className="rj-voice-slot" />

                  <div className="rj-feedback-explanation">
                    <span className="rj-feedback-why-label">
                      <Sparkles size={12} aria-hidden="true" />
                      <span>{t(COPY.quizWhyHeading, lang)}</span>
                    </span>
                    <p className="rj-feedback-why-text">
                      <RichTextJp
                        text={t(activeDrill.explanation, lang)}
                        scriptLevel={scriptLevel}
                      />
                    </p>
                  </div>

                  <div className="rj-feedback-next-row">
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={handleNextDrill}
                    >
                      <span>
                        {quizIndex + 1 >= quizDeck.length
                          ? t(COPY.quizFinish, lang)
                          : t(COPY.quizNext, lang)}
                      </span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}

              <div className="rj-shortcuts-footer" aria-hidden="true">
                {t(COPY.quizShortcuts, lang)}
              </div>
            </article>
          ) : null}
        </div>
      )}
    </section>
  );
};
