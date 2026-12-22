import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import NumberFlow, { NumberFlowGroup } from '@number-flow/react';
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Flame,
  Headphones,
  Image,
  Keyboard,
  Map as MapIcon,
  Maximize2,
  RotateCw,
  SlidersHorizontal,
  Sparkles,
  Trophy,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import type {
  BilingualText,
  ChapterId,
  Lang,
  ScriptLevel,
  VerbGroup,
  VisualCard,
  VisualCardCategory,
} from '../types/game';
import { VISUAL_CARDS } from '../data/visualCards';
import { UI_TEXT, t } from '../i18n/ui';
import { JpText } from './JpText';
import { ResponsiveOverlay } from './ResponsiveOverlay';
import { VoicePracticeButton } from './VoicePracticeButton';
import { resolveAssetUrl } from '../utils/assets';
import { speakJapanese, stopJapaneseSpeech } from '../utils/speech';
import '../styles/visual.css';

export type VisualScope = 'tailored' | 'active' | 'all';

export interface VisualCardsViewProps {
  lang: Lang;
  scriptLevel: ScriptLevel;
  audioEnabled: boolean;
  slowAudio: boolean;
  currentChapter: ChapterId;
  activeChapter: ChapterId;
  masteredVisualIds: string[];
  bestVisualStreak: number;
  onToggleMastered: (cardId: string) => void;
  onQuizAnswer: (cardId: string, isCorrect: boolean, nextStreak: number) => void;
  onOpenChapterMap: () => void;
  spotlightCardId?: string | null;
  onConsumeSpotlightCard?: () => void;
  initialScopeOverride?: VisualScope | null;
  onConsumeInitialScope?: () => void;
}

type VisualStudioMode = 'learn' | 'img-to-jp' | 'jp-to-img';
type VisualCategoryFilter = 'all' | VisualCardCategory;

interface QuizQuestion {
  target: VisualCard;
  choices: VisualCard[];
  paddedFromMaxChapter: number | null;
  paddedFromFullBook: boolean;
}

interface QuizSessionState {
  queue: VisualCard[];
  pos: number;
  round: number;
  question: QuizQuestion | null;
  selectedChoiceId: string | null;
}

const LOCAL_TEXT: Record<string, BilingualText> = {
  hideMeanings: {
    en: 'Hide Meanings',
    es: 'Ocultar significados',
  },
  showMeanings: {
    en: 'Show Meanings',
    es: 'Mostrar significados',
  },
  meaningHiddenHint: {
    en: 'Tap card to reveal',
    es: 'Toca para ver',
  },
  cardSingular: {
    en: 'card',
    es: 'tarjeta',
  },
  cardPlural: {
    en: 'cards',
    es: 'tarjetas',
  },
  learnedCount: {
    en: 'learned',
    es: 'aprendidas',
  },
  audioHint: {
    en: 'Audio Hint',
    es: 'Pista de audio',
  },
  exampleLabel: {
    en: 'Example Sentence',
    es: 'Oración de ejemplo',
  },
  readingLabel: {
    en: 'Reading',
    es: 'Lectura',
  },
  prevCard: {
    en: 'Previous',
    es: 'Anterior',
  },
  nextCardShort: {
    en: 'Next',
    es: 'Siguiente',
  },
  quizWrongTitle: {
    en: 'Not quite — check the match!',
    es: '¡Casi! Esta es la respuesta correcta:',
  },
  paddedBadge: {
    en: 'Mixed choices from Ch. 1–{n}',
    es: 'Opciones mezcladas (Cap. 1–{n})',
  },
  paddedBadgeAll: {
    en: 'Mixed choices from Full Book',
    es: 'Opciones mezcladas de todo el libro',
  },
  shortcutsQuiz: {
    en: 'Keys: 1–4 choose · R audio · Enter next',
    es: 'Teclas: 1–4 elegir · R audio · Enter siguiente',
  },
  shortcutsSpotlight: {
    en: 'Keys: ← → browse · R audio · Esc close',
    es: 'Teclas: ← → navegar · R audio · Esc cerrar',
  },
  emptyLearnTitle: {
    en: 'No visual cards in this filter yet.',
    es: 'Todavía no hay tarjetas en este filtro.',
  },
  emptyLearnBody: {
    en: 'Try switching to "All Cards", opening the Full Book (1–25), or updating your class chapter in the Map.',
    es: 'Prueba cambiar a "Todas", abrir Libro (1–25) o actualizar tu capítulo actual en el mapa.',
  },
  switchToAllCards: {
    en: 'Show All Cards',
    es: 'Ver todas las categorías',
  },
  switchToFullBook: {
    en: 'Full Book (1–25)',
    es: 'Todo el libro (1–25)',
  },
  changeClassChapter: {
    en: 'Open Chapter Map',
    es: 'Abrir mapa de capítulos',
  },
  tapArtToListen: {
    en: 'Tap illustration to listen',
    es: 'Toca la ilustración para escuchar',
  },
  visualQuizOption: {
    en: 'Illustration option {n}',
    es: 'Ilustración {n}',
  },
  mysteryIllustration: {
    en: 'Watercolor illustration to identify',
    es: 'Ilustración en acuarela para identificar',
  },
  listenExample: {
    en: 'Listen to example sentence',
    es: 'Escuchar oración de ejemplo',
  },
  listenWord: {
    en: 'Listen to Japanese word',
    es: 'Escuchar palabra en japonés',
  },
  categoryLabel: {
    en: 'Category',
    es: 'Categoría',
  },
  correctHanko: {
    en: '正解',
    es: '正解',
  },
  openDetails: {
    en: 'Open Details',
    es: 'Ver detalles',
  },
};

const CATEGORY_OPTIONS: {
  id: VisualCategoryFilter;
  labelKey:
    | 'visualFilterAll'
    | 'visualFilterObject'
    | 'visualFilterAction'
    | 'visualFilterPlace';
  dotClass?: string;
}[] = [
  { id: 'all', labelKey: 'visualFilterAll' },
  { id: 'object', labelKey: 'visualFilterObject', dotClass: 'is-object' },
  { id: 'action', labelKey: 'visualFilterAction', dotClass: 'is-action' },
  { id: 'place', labelKey: 'visualFilterPlace', dotClass: 'is-place' },
];

function shuffleArray<T>(items: readonly T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function formatChapterPill(chapter: number, lang: Lang): string {
  return `${lang === 'es' ? 'Cap.' : 'Ch.'} ${chapter}`;
}

function formatVerbGroup(group: VerbGroup, lang: Lang): string {
  return `${t(UI_TEXT.verbGroupLabel, lang)} ${group}`;
}

function getCategoryLabel(category: VisualCardCategory, lang: Lang): string {
  if (category === 'object') return t(UI_TEXT.visualFilterObject, lang);
  if (category === 'action') return t(UI_TEXT.visualFilterAction, lang);
  return t(UI_TEXT.visualFilterPlace, lang);
}

function getScopedCards(
  scope: VisualScope,
  currentChapter: ChapterId,
  activeChapter: ChapterId
): VisualCard[] {
  if (scope === 'all') return VISUAL_CARDS;
  if (scope === 'active') {
    return VISUAL_CARDS.filter((card) => card.chapter === activeChapter);
  }
  return VISUAL_CARDS.filter((card) => card.chapter <= currentChapter);
}

function filterCardsByCategory(
  cards: readonly VisualCard[],
  category: VisualCategoryFilter
): VisualCard[] {
  if (category === 'all') return [...cards];
  return cards.filter((card) => card.category === category);
}

function buildQuizQuestion(
  target: VisualCard,
  primaryPool: readonly VisualCard[],
  effectiveScope: VisualScope,
  currentChapter: ChapterId
): QuizQuestion | null {
  const chosenIds = new Set<string>([target.id]);
  const distractors: VisualCard[] = [];

  const appendCandidates = (candidates: readonly VisualCard[]) => {
    const shuffled = shuffleArray(candidates);
    for (const card of shuffled) {
      if (distractors.length >= 3) break;
      if (!chosenIds.has(card.id)) {
        chosenIds.add(card.id);
        distractors.push(card);
      }
    }
  };

  // 1. Prioritize same-category distractors from the active filtered pool
  appendCandidates(
    primaryPool.filter((c) => c.category === target.category)
  );
  // 2. Fallback to other categories within the same pool
  appendCandidates(
    primaryPool.filter((c) => c.category !== target.category)
  );

  let paddedFromMaxChapter: number | null = null;
  let paddedFromFullBook = false;

  // 3. In "Only Ch. X" scope, gracefully pad distractors from <= currentChapter
  if (distractors.length < 3) {
    if (effectiveScope !== 'active') {
      return null;
    }

    const tailoredPool = VISUAL_CARDS.filter(
      (c) => c.chapter <= currentChapter
    );
    appendCandidates(
      tailoredPool.filter((c) => c.category === target.category)
    );
    appendCandidates(
      tailoredPool.filter((c) => c.category !== target.category)
    );

    if (distractors.length < 3) {
      appendCandidates(
        VISUAL_CARDS.filter((c) => c.category === target.category)
      );
      appendCandidates(
        VISUAL_CARDS.filter((c) => c.category !== target.category)
      );
      paddedFromFullBook = true;
    } else {
      paddedFromMaxChapter = currentChapter;
    }
  }

  if (distractors.length < 3) {
    return null;
  }

  return {
    target,
    choices: shuffleArray([target, ...distractors]),
    paddedFromMaxChapter,
    paddedFromFullBook,
  };
}

function createQuizSession(
  targets: readonly VisualCard[],
  effectiveScope: VisualScope,
  currentChapter: ChapterId,
  masteredSet: ReadonlySet<string>
): QuizSessionState {
  if (targets.length === 0) {
    return {
      queue: [],
      pos: 0,
      round: 1,
      question: null,
      selectedChoiceId: null,
    };
  }

  const unmastered = targets.filter((c) => !masteredSet.has(c.id));
  const mastered = targets.filter((c) => masteredSet.has(c.id));
  const queue = [...shuffleArray(unmastered), ...shuffleArray(mastered)];
  const question = buildQuizQuestion(
    queue[0],
    targets,
    effectiveScope,
    currentChapter
  );

  return {
    queue,
    pos: 0,
    round: 1,
    question,
    selectedChoiceId: null,
  };
}

function advanceQuizSession(
  prev: QuizSessionState,
  targets: readonly VisualCard[],
  effectiveScope: VisualScope,
  currentChapter: ChapterId
): QuizSessionState {
  if (targets.length === 0) {
    return { ...prev, queue: [], pos: 0, question: null, selectedChoiceId: null };
  }

  let nextQueue = prev.queue;
  let nextPos = prev.pos + 1;
  let nextRound = prev.round;

  if (nextPos >= nextQueue.length) {
    nextQueue = shuffleArray(targets);
    if (
      nextQueue.length > 1 &&
      prev.question &&
      nextQueue[0].id === prev.question.target.id
    ) {
      [nextQueue[0], nextQueue[1]] = [nextQueue[1], nextQueue[0]];
    }
    nextPos = 0;
    nextRound = prev.round + 1;
  }

  const nextTarget = nextQueue[nextPos];
  const nextQuestion = buildQuizQuestion(
    nextTarget,
    targets,
    effectiveScope,
    currentChapter
  );

  return {
    queue: nextQueue,
    pos: nextPos,
    round: nextRound,
    question: nextQuestion,
    selectedChoiceId: null,
  };
}

interface VisualQuizStageProps {
  mode: 'img-to-jp' | 'jp-to-img';
  lang: Lang;
  scriptLevel: ScriptLevel;
  audioEnabled: boolean;
  slowAudio: boolean;
  currentChapter: ChapterId;
  effectiveScope: VisualScope;
  category: VisualCategoryFilter;
  filteredCards: readonly VisualCard[];
  masteredSet: ReadonlySet<string>;
  onAnswer: (cardId: string, isCorrect: boolean) => void;
  onToggleMastered: (cardId: string) => void;
  onSelectCategoryAll: () => void;
  onSelectScopeAll: () => void;
  onOpenChapterMap: () => void;
}

function hasBlockingOverlay(container: HTMLElement | null): boolean {
  const overlays = document.querySelectorAll<HTMLElement>(
    '[role="dialog"][data-open], [data-vaul-drawer][data-state="open"], .cmdk-dialog'
  );
  for (const overlay of overlays) {
    if (!container || !overlay.contains(container)) {
      return true;
    }
  }
  return false;
}

const VisualQuizStage: React.FC<VisualQuizStageProps> = ({
  mode,
  lang,
  scriptLevel,
  audioEnabled,
  slowAudio,
  currentChapter,
  effectiveScope,
  category,
  filteredCards,
  masteredSet,
  onAnswer,
  onToggleMastered,
  onSelectCategoryAll,
  onSelectScopeAll,
  onOpenChapterMap,
}) => {
  const [quizState, setQuizState] = useState<QuizSessionState>(() =>
    createQuizSession(filteredCards, effectiveScope, currentChapter, masteredSet)
  );
  const [quizVoiceSlot, setQuizVoiceSlot] = useState<HTMLDivElement | null>(
    null
  );
  const stageRef = useRef<HTMLDivElement | null>(null);
  const lastAutoSpokenRef = useRef<string>('');

  const currentQuestion = quizState.question;
  const selectedChoiceId = quizState.selectedChoiceId;
  const isQuizAnswered = selectedChoiceId !== null;
  const isCorrectSelection =
    currentQuestion !== null &&
    selectedChoiceId !== null &&
    selectedChoiceId === currentQuestion.target.id;

  // Auto-play Japanese word in Japanese -> Image mode when audio is enabled
  const questionSpeakKey =
    mode === 'jp-to-img' && currentQuestion
      ? `${quizState.round}:${quizState.pos}:${currentQuestion.target.id}`
      : '';

  useEffect(() => {
    if (mode !== 'jp-to-img' || !audioEnabled || !currentQuestion || !questionSpeakKey) {
      return;
    }
    if (lastAutoSpokenRef.current === questionSpeakKey) return;
    lastAutoSpokenRef.current = questionSpeakKey;
    speakJapanese(currentQuestion.target.jp, {
      slow: slowAudio,
      enabled: true,
      delayMs: 360,
    });
  }, [mode, audioEnabled, currentQuestion, questionSpeakKey, slowAudio]);

  const handlePickChoice = useCallback(
    (choice: VisualCard) => {
      if (!currentQuestion || selectedChoiceId !== null) return;
      const isCorrect = choice.id === currentQuestion.target.id;
      setQuizState((prev) => ({
        ...prev,
        selectedChoiceId: choice.id,
      }));
      onAnswer(currentQuestion.target.id, isCorrect);
      speakJapanese(currentQuestion.target.jp, {
        slow: slowAudio,
        enabled: audioEnabled,
      });
    },
    [currentQuestion, selectedChoiceId, onAnswer, slowAudio, audioEnabled]
  );

  const handleNextQuestion = useCallback(() => {
    if (!currentQuestion) return;
    stopJapaneseSpeech();
    setQuizState((prev) =>
      advanceQuizSession(prev, filteredCards, effectiveScope, currentChapter)
    );
  }, [currentQuestion, filteredCards, effectiveScope, currentChapter]);

  // Quiz keyboard shortcuts: 1-4 pick choice, R replay audio, Enter next card
  useEffect(() => {
    if (!currentQuestion) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.defaultPrevented ||
        event.isComposing ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey
      ) {
        return;
      }
      if (hasBlockingOverlay(stageRef.current)) return;

      const activeEl = document.activeElement;
      if (
        activeEl instanceof HTMLInputElement ||
        activeEl instanceof HTMLTextAreaElement ||
        activeEl instanceof HTMLSelectElement ||
        (activeEl instanceof HTMLElement && activeEl.isContentEditable)
      ) {
        return;
      }

      if (
        !isQuizAnswered &&
        (event.key === '1' ||
          event.key === '2' ||
          event.key === '3' ||
          event.key === '4')
      ) {
        const idx = Number(event.key) - 1;
        const picked = currentQuestion.choices[idx];
        if (picked) {
          event.preventDefault();
          handlePickChoice(picked);
        }
        return;
      }

      if (event.key === 'r' || event.key === 'R') {
        event.preventDefault();
        speakJapanese(currentQuestion.target.jp, {
          slow: slowAudio,
          enabled: true,
        });
        return;
      }

      if (event.key === 'Enter' && isQuizAnswered) {
        const targetEl = event.target;
        if (
          targetEl instanceof HTMLElement &&
          targetEl.closest('button:not(:disabled)')
        ) {
          return;
        }
        event.preventDefault();
        handleNextQuestion();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [
    currentQuestion,
    isQuizAnswered,
    slowAudio,
    handlePickChoice,
    handleNextQuestion,
  ]);

  if (!currentQuestion) {
    return (
      <div className="visual-empty-card">
        <div className="visual-empty-icon" aria-hidden="true">
          <Image size={24} />
        </div>
        <h3 className="visual-empty-title">{t(UI_TEXT.visualTitle, lang)}</h3>
        <p className="visual-empty-body">
          {t(UI_TEXT.visualNeedMoreCards, lang)}
        </p>
        <div className="visual-empty-actions">
          {category !== 'all' && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={onSelectCategoryAll}
            >
              {t(LOCAL_TEXT.switchToAllCards, lang)}
            </button>
          )}
          {effectiveScope !== 'all' && (
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={onSelectScopeAll}
            >
              {t(LOCAL_TEXT.switchToFullBook, lang)}
            </button>
          )}
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={onOpenChapterMap}
          >
            <MapIcon size={14} aria-hidden="true" />
            {t(LOCAL_TEXT.changeClassChapter, lang)}
          </button>
        </div>
      </div>
    );
  }

  const target = currentQuestion.target;
  const targetMastered = masteredSet.has(target.id);

  const paddedBadge = currentQuestion.paddedFromFullBook ? (
    <span className="visual-padded-badge">
      {t(LOCAL_TEXT.paddedBadgeAll, lang)}
    </span>
  ) : currentQuestion.paddedFromMaxChapter !== null ? (
    <span className="visual-padded-badge">
      {t(LOCAL_TEXT.paddedBadge, lang).replace(
        '{n}',
        String(currentQuestion.paddedFromMaxChapter)
      )}
    </span>
  ) : null;

  return (
    <div ref={stageRef} className="visual-quiz-card">
      <div className="visual-quiz-top">
        <h3 className="visual-quiz-prompt-title">
          {mode === 'img-to-jp'
            ? t(UI_TEXT.visualPromptImgToJp, lang)
            : t(UI_TEXT.visualPromptJpToImg, lang)}
        </h3>
        <div className="visual-quiz-meta-row">
          {paddedBadge}
          <span className="visual-progress-pill">
            {quizState.pos + 1} / {quizState.queue.length}
          </span>
        </div>
      </div>

      {mode === 'img-to-jp' ? (
        <div className="visual-img-to-jp-grid">
          <div className="visual-quiz-art-col">
            <div className="visual-quiz-art-mat">
              <div className="visual-art-frame-inner">
                <img
                  src={resolveAssetUrl(target.imageUrl)}
                  alt={
                    isQuizAnswered
                      ? t(target.meaning, lang)
                      : t(LOCAL_TEXT.mysteryIllustration, lang)
                  }
                />
              </div>
            </div>

            <button
              type="button"
              className="visual-audio-hint-btn"
              aria-label={t(LOCAL_TEXT.listenWord, lang)}
              onClick={() =>
                speakJapanese(target.jp, { slow: slowAudio, enabled: true })
              }
            >
              <Volume2 size={15} aria-hidden="true" />
              <span>{t(LOCAL_TEXT.audioHint, lang)}</span>
              <span className="visual-kbd-light" aria-hidden="true">
                R
              </span>
            </button>
          </div>

          <div className="visual-text-choices">
            {currentQuestion.choices.map((choice, idx) => {
              const isTarget = choice.id === target.id;
              const isPicked = choice.id === selectedChoiceId;
              let stateClass = '';
              if (isQuizAnswered) {
                if (isTarget) stateClass = 'is-correct';
                else if (isPicked) stateClass = 'is-wrong';
                else stateClass = 'is-dimmed';
              }

              return (
                <button
                  key={choice.id}
                  type="button"
                  className={`visual-text-choice ${stateClass}`}
                  disabled={isQuizAnswered}
                  onClick={() => handlePickChoice(choice)}
                >
                  <span className="visual-keycap" aria-hidden="true">
                    {idx + 1}
                  </span>
                  <span className="visual-choice-content">
                    <span className="visual-choice-jp">
                      <JpText
                        phrase={choice.jp}
                        scriptLevel={scriptLevel}
                        interactiveKanji={false}
                      />
                    </span>
                    {isQuizAnswered && (
                      <span className="visual-choice-sub">
                        {t(choice.meaning, lang)}
                      </span>
                    )}
                  </span>
                  {isQuizAnswered && isTarget && (
                    <CheckCircle2
                      size={20}
                      className="visual-choice-status-icon"
                      aria-hidden="true"
                    />
                  )}
                  {isQuizAnswered && isPicked && !isTarget && (
                    <XCircle
                      size={20}
                      className="visual-choice-status-icon"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <>
          <div className="visual-jp-prompt-stage">
            <div className="visual-jp-prompt-word">
              <JpText
                phrase={target.jp}
                scriptLevel={scriptLevel}
                interactiveKanji={isQuizAnswered}
              />
            </div>
            <button
              type="button"
              className="visual-listen-hero-btn"
              aria-label={t(UI_TEXT.ariaListen, lang)}
              onClick={() =>
                speakJapanese(target.jp, { slow: slowAudio, enabled: true })
              }
            >
              <Volume2 size={16} aria-hidden="true" />
              <span>{t(UI_TEXT.listen, lang)}</span>
              <span className="visual-kbd-inline" aria-hidden="true">
                R
              </span>
            </button>
          </div>

          <div className="visual-img-grid">
            {currentQuestion.choices.map((choice, idx) => {
              const isTarget = choice.id === target.id;
              const isPicked = choice.id === selectedChoiceId;
              let stateClass = '';
              if (isQuizAnswered) {
                if (isTarget) stateClass = 'is-correct';
                else if (isPicked) stateClass = 'is-wrong';
                else stateClass = 'is-dimmed';
              }

              const optionAlt = isQuizAnswered
                ? t(choice.meaning, lang)
                : t(LOCAL_TEXT.visualQuizOption, lang).replace(
                    '{n}',
                    String(idx + 1)
                  );

              return (
                <button
                  key={choice.id}
                  type="button"
                  className={`visual-img-choice ${stateClass}`}
                  disabled={isQuizAnswered}
                  aria-label={optionAlt}
                  onClick={() => handlePickChoice(choice)}
                >
                  <div className="visual-img-choice-frame">
                    <img
                      src={resolveAssetUrl(choice.imageUrl)}
                      alt={optionAlt}
                    />
                    <span className="visual-img-keycap" aria-hidden="true">
                      {idx + 1}
                    </span>

                    {isQuizAnswered && isTarget && (
                      <span
                        className="visual-img-status-badge is-correct"
                        aria-hidden="true"
                      >
                        <Check size={16} />
                      </span>
                    )}
                    {isQuizAnswered && isPicked && !isTarget && (
                      <span
                        className="visual-img-status-badge is-wrong"
                        aria-hidden="true"
                      >
                        <X size={16} />
                      </span>
                    )}

                    {isQuizAnswered && (
                      <span className="visual-img-reveal-caption">
                        <span className="visual-img-reveal-jp">
                          <JpText
                            phrase={choice.jp}
                            scriptLevel={scriptLevel}
                            interactiveKanji={false}
                          />
                        </span>
                        <span className="visual-img-reveal-meaning">
                          {t(choice.meaning, lang)}
                        </span>
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </>
      )}

      {isQuizAnswered && (
        <div
          className={`visual-quiz-feedback ${
            isCorrectSelection ? 'is-correct' : 'is-wrong'
          }`}
          role="status"
          aria-live="polite"
        >
          <div className="visual-feedback-head">
            <div className="visual-feedback-title-group">
              <span className="visual-feedback-title">
                {isCorrectSelection ? (
                  <CheckCircle2 size={18} aria-hidden="true" />
                ) : (
                  <XCircle size={18} aria-hidden="true" />
                )}
                {isCorrectSelection
                  ? t(UI_TEXT.correctTitle, lang)
                  : t(LOCAL_TEXT.quizWrongTitle, lang)}
              </span>
              {isCorrectSelection && (
                <span className="hanko-stamp" aria-hidden="true">
                  {t(LOCAL_TEXT.correctHanko, lang)}
                </span>
              )}
            </div>

            <div className="visual-spotlight-badges">
              <span className="visual-ch-badge">
                <span
                  className={`visual-cat-dot is-${target.category}`}
                  aria-hidden="true"
                />
                {formatChapterPill(target.chapter, lang)}
              </span>
              {target.verbGroup && (
                <span
                  className={`visual-verb-pill is-group-${target.verbGroup}`}
                >
                  {formatVerbGroup(target.verbGroup, lang)}
                </span>
              )}
            </div>
          </div>

          <div className="visual-feedback-answer-line">
            <span className="visual-feedback-word">
              <JpText phrase={target.jp} scriptLevel={scriptLevel} />
            </span>
            <span className="visual-feedback-meaning">
              {t(target.meaning, lang)}
            </span>
            <div className="visual-feedback-audio-actions">
              <button
                type="button"
                className="audio-btn"
                aria-label={t(LOCAL_TEXT.listenWord, lang)}
                onClick={() =>
                  speakJapanese(target.jp, { slow: slowAudio, enabled: true })
                }
              >
                <Volume2 size={14} aria-hidden="true" />
                {t(UI_TEXT.listen, lang)}
              </button>
              <VoicePracticeButton
                target={target.jp}
                lang={lang}
                scriptLevel={scriptLevel}
                slowAudio={slowAudio}
                compact={true}
                resultContainer={quizVoiceSlot}
              />
            </div>
          </div>
          <div ref={setQuizVoiceSlot} className="visual-voice-slot" />

          <div className="visual-feedback-example">
            <div className="visual-example-header">
              <span className="visual-example-label">
                {t(LOCAL_TEXT.exampleLabel, lang)}
              </span>
              <button
                type="button"
                className="audio-btn"
                aria-label={t(LOCAL_TEXT.listenExample, lang)}
                onClick={() =>
                  speakJapanese(target.example, {
                    slow: slowAudio,
                    enabled: true,
                  })
                }
              >
                <Volume2 size={14} aria-hidden="true" />
                {t(UI_TEXT.listen, lang)}
              </button>
            </div>
            <p className="visual-example-jp">
              <JpText phrase={target.example} scriptLevel={scriptLevel} />
            </p>
            <p className="visual-example-tr">
              {t(target.exampleTranslation, lang)}
            </p>
          </div>

          {target.note && (
            <p className="visual-feedback-note">{t(target.note, lang)}</p>
          )}

          <div className="visual-feedback-actions">
            <button
              type="button"
              className={`btn btn-sm ${
                targetMastered ? 'btn-success' : 'btn-secondary'
              }`}
              aria-pressed={targetMastered}
              onClick={() => onToggleMastered(target.id)}
            >
              {targetMastered ? (
                <CheckCircle2 size={15} aria-hidden="true" />
              ) : (
                <Check size={15} aria-hidden="true" />
              )}
              {targetMastered
                ? t(UI_TEXT.visualMastered, lang)
                : t(UI_TEXT.visualMarkLearned, lang)}
            </button>

            <button
              type="button"
              className="btn btn-primary"
              onClick={handleNextQuestion}
            >
              {t(UI_TEXT.visualNextCard, lang)}
              <ArrowRight size={16} aria-hidden="true" />
              <span className="visual-kbd-inline" aria-hidden="true">
                ↵
              </span>
            </button>
          </div>
        </div>
      )}

      <div className="visual-shortcuts-hint" aria-hidden="true">
        <Keyboard size={13} />
        <span>{t(LOCAL_TEXT.shortcutsQuiz, lang)}</span>
      </div>
    </div>
  );
};

export const VisualCardsView: React.FC<VisualCardsViewProps> = ({
  lang,
  scriptLevel,
  audioEnabled,
  slowAudio,
  currentChapter,
  activeChapter,
  masteredVisualIds,
  bestVisualStreak,
  onToggleMastered,
  onQuizAnswer,
  onOpenChapterMap,
  spotlightCardId: externalSpotlightCardId,
  onConsumeSpotlightCard,
  initialScopeOverride,
  onConsumeInitialScope,
}) => {
  const [studioMode, setStudioMode] = useState<VisualStudioMode>('learn');
  const [scope, setScope] = useState<VisualScope>(
    () => initialScopeOverride ?? 'tailored'
  );
  const [category, setCategory] = useState<VisualCategoryFilter>('all');
  const [hideMeanings, setHideMeanings] = useState(false);
  const [flipMode, setFlipMode] = useState(false);
  const [flippedCardIds, setFlippedCardIds] = useState<Record<string, boolean>>(
    {}
  );
  const [spotlightId, setSpotlightId] = useState<string | null>(() =>
    externalSpotlightCardId &&
    VISUAL_CARDS.some((c) => c.id === externalSpotlightCardId)
      ? externalSpotlightCardId
      : null
  );
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [sessionStreak, setSessionStreak] = useState(0);
  const [spotlightWordVoiceSlot, setSpotlightWordVoiceSlot] =
    useState<HTMLDivElement | null>(null);
  const [spotlightExampleVoiceSlot, setSpotlightExampleVoiceSlot] =
    useState<HTMLDivElement | null>(null);

  const masteredSet = useMemo(
    () => new Set(masteredVisualIds),
    [masteredVisualIds]
  );

  const tailoredCards = useMemo(
    () => VISUAL_CARDS.filter((card) => card.chapter <= currentChapter),
    [currentChapter]
  );

  const activeChapterCards = useMemo(
    () => VISUAL_CARDS.filter((card) => card.chapter === activeChapter),
    [activeChapter]
  );

  const hasActiveChapterCards = activeChapterCards.length > 0;
  const effectiveScope: VisualScope =
    scope === 'active' && !hasActiveChapterCards ? 'tailored' : scope;

  const scopedCards = useMemo(
    () => getScopedCards(effectiveScope, currentChapter, activeChapter),
    [effectiveScope, currentChapter, activeChapter]
  );

  const categoryCounts = useMemo(() => {
    let object = 0;
    let action = 0;
    let place = 0;
    for (const card of scopedCards) {
      if (card.category === 'object') object++;
      else if (card.category === 'action') action++;
      else place++;
    }
    return { all: scopedCards.length, object, action, place };
  }, [scopedCards]);

  const filteredCards = useMemo(
    () => filterCardsByCategory(scopedCards, category),
    [scopedCards, category]
  );

  const masteredInScopeCount = useMemo(
    () => scopedCards.filter((card) => masteredSet.has(card.id)).length,
    [scopedCards, masteredSet]
  );

  const masteredInFilteredCount = useMemo(
    () => filteredCards.filter((card) => masteredSet.has(card.id)).length,
    [filteredCards, masteredSet]
  );

  const masteryPct =
    scopedCards.length > 0
      ? Math.round((masteredInScopeCount / scopedCards.length) * 100)
      : 0;

  const quizStageKey = `${studioMode}:${effectiveScope}:${category}:${currentChapter}:${activeChapter}`;

  // Clean up speech playback when unmounting the studio
  useEffect(() => {
    return () => {
      stopJapaneseSpeech();
    };
  }, []);

  const [prevExternalSpotlightId, setPrevExternalSpotlightId] = useState<
    string | null
  >(externalSpotlightCardId ?? null);

  if ((externalSpotlightCardId ?? null) !== prevExternalSpotlightId) {
    setPrevExternalSpotlightId(externalSpotlightCardId ?? null);
    if (
      externalSpotlightCardId &&
      VISUAL_CARDS.some((c) => c.id === externalSpotlightCardId)
    ) {
      setStudioMode('learn');
      setSpotlightId(externalSpotlightCardId);
    }
  }

  // Speak card & consume Spotlight jump triggered from the ⌘K Command Palette
  useEffect(() => {
    if (!externalSpotlightCardId) return;
    const match = VISUAL_CARDS.find((c) => c.id === externalSpotlightCardId);
    if (match && audioEnabled) {
      speakJapanese(match.jp, { slow: slowAudio, enabled: true });
    }
    onConsumeSpotlightCard?.();
  }, [
    externalSpotlightCardId,
    onConsumeSpotlightCard,
    audioEnabled,
    slowAudio,
  ]);

  const [prevScopeOverride, setPrevScopeOverride] =
    useState<VisualScope | null>(initialScopeOverride ?? null);

  if ((initialScopeOverride ?? null) !== prevScopeOverride) {
    setPrevScopeOverride(initialScopeOverride ?? null);
    if (initialScopeOverride) {
      setScope(initialScopeOverride);
    }
  }

  useEffect(() => {
    if (!initialScopeOverride) return;
    onConsumeInitialScope?.();
  }, [initialScopeOverride, onConsumeInitialScope]);

  // Ensure Spotlight renders cleanly even if opened card is outside active filter
  const spotlightPool = useMemo(() => {
    if (!spotlightId) return filteredCards;
    const inFiltered = filteredCards.some((c) => c.id === spotlightId);
    return inFiltered ? filteredCards : VISUAL_CARDS;
  }, [filteredCards, spotlightId]);

  const spotlightIndex = useMemo(() => {
    if (!spotlightId) return -1;
    return spotlightPool.findIndex((c) => c.id === spotlightId);
  }, [spotlightPool, spotlightId]);

  const activeSpotlightCard =
    spotlightIndex >= 0 ? spotlightPool[spotlightIndex] : null;

  // Retain last rendered spotlight card while closing so Base UI Dialog & Vaul Drawer exit transitions never collapse
  const [retainedSpotlight, setRetainedSpotlight] = useState<{
    card: VisualCard;
    index: number;
    poolLength: number;
  } | null>(() =>
    activeSpotlightCard
      ? {
          card: activeSpotlightCard,
          index: spotlightIndex,
          poolLength: spotlightPool.length,
        }
      : null
  );

  if (
    activeSpotlightCard &&
    (retainedSpotlight?.card.id !== activeSpotlightCard.id ||
      retainedSpotlight.index !== spotlightIndex ||
      retainedSpotlight.poolLength !== spotlightPool.length)
  ) {
    setRetainedSpotlight({
      card: activeSpotlightCard,
      index: spotlightIndex,
      poolLength: spotlightPool.length,
    });
  }

  const displaySpotlight = activeSpotlightCard
    ? {
        card: activeSpotlightCard,
        index: spotlightIndex,
        poolLength: spotlightPool.length,
      }
    : retainedSpotlight;

  const spotlightRootRef = useRef<HTMLDivElement | null>(null);
  const flipFrontBtnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const flipBackBtnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const pendingFlipFocusRef = useRef<{
    cardId: string;
    face: 'front' | 'back';
  } | null>(null);

  useLayoutEffect(() => {
    const pending = pendingFlipFocusRef.current;
    if (!pending) return;
    pendingFlipFocusRef.current = null;
    const targetBtn =
      pending.face === 'back'
        ? flipBackBtnRefs.current[pending.cardId]
        : flipFrontBtnRefs.current[pending.cardId];
    targetBtn?.focus({ preventScroll: true });
  }, [flippedCardIds]);

  const handleSelectMode = (nextMode: VisualStudioMode) => {
    if (nextMode === studioMode) return;
    stopJapaneseSpeech();
    setSpotlightId(null);
    setStudioMode(nextMode);
  };

  const handleSelectScope = (nextScope: VisualScope) => {
    if (nextScope === effectiveScope) return;
    stopJapaneseSpeech();
    setSpotlightId(null);
    setFlippedCardIds({});
    setScope(nextScope);
  };

  const handleSelectCategory = (nextCategory: VisualCategoryFilter) => {
    if (nextCategory === category) return;
    stopJapaneseSpeech();
    setSpotlightId(null);
    setFlippedCardIds({});
    setCategory(nextCategory);
  };

  const handleToggleFlipCard = useCallback(
    (card: VisualCard) => {
      const nextFlipped = !flippedCardIds[card.id];
      pendingFlipFocusRef.current = {
        cardId: card.id,
        face: nextFlipped ? 'back' : 'front',
      };
      setFlippedCardIds((prev) => ({ ...prev, [card.id]: nextFlipped }));
      if (nextFlipped && audioEnabled) {
        speakJapanese(card.jp, { slow: slowAudio, enabled: true });
      }
    },
    [flippedCardIds, audioEnabled, slowAudio]
  );

  const handleOpenSpotlight = useCallback(
    (card: VisualCard) => {
      setSpotlightId(card.id);
      if (audioEnabled) {
        speakJapanese(card.jp, { slow: slowAudio, enabled: true });
      }
    },
    [audioEnabled, slowAudio]
  );

  const handleCloseSpotlight = useCallback(() => {
    stopJapaneseSpeech();
    setSpotlightId(null);
  }, []);

  const handleStepSpotlight = useCallback(
    (delta: -1 | 1) => {
      if (spotlightPool.length <= 1 || spotlightIndex < 0) return;
      const nextIdx =
        (spotlightIndex + delta + spotlightPool.length) % spotlightPool.length;
      const nextCard = spotlightPool[nextIdx];
      setSpotlightId(nextCard.id);
      if (audioEnabled) {
        speakJapanese(nextCard.jp, { slow: slowAudio, enabled: true });
      }
    },
    [spotlightPool, spotlightIndex, audioEnabled, slowAudio]
  );

  const handleQuizStageAnswer = useCallback(
    (cardId: string, isCorrect: boolean) => {
      const nextStreak = isCorrect ? sessionStreak + 1 : 0;
      setSessionStreak(nextStreak);
      onQuizAnswer(cardId, isCorrect, nextStreak);
    },
    [sessionStreak, onQuizAnswer]
  );

  // Spotlight keyboard navigation: Left/Right browse, R replay audio (Esc handled by ResponsiveOverlay)
  useEffect(() => {
    if (!activeSpotlightCard) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.defaultPrevented ||
        event.isComposing ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey
      ) {
        return;
      }
      if (hasBlockingOverlay(spotlightRootRef.current)) return;

      const activeEl = document.activeElement;
      if (
        activeEl instanceof HTMLInputElement ||
        activeEl instanceof HTMLTextAreaElement ||
        activeEl instanceof HTMLSelectElement ||
        (activeEl instanceof HTMLElement && activeEl.isContentEditable)
      ) {
        return;
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        handleStepSpotlight(-1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        handleStepSpotlight(1);
      } else if (event.key === 'r' || event.key === 'R') {
        event.preventDefault();
        speakJapanese(activeSpotlightCard.jp, {
          slow: slowAudio,
          enabled: true,
        });
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeSpotlightCard, slowAudio, handleStepSpotlight]);

  const displayedBestStreak = Math.max(bestVisualStreak, sessionStreak);
  const countNoun =
    filteredCards.length === 1
      ? t(LOCAL_TEXT.cardSingular, lang)
      : t(LOCAL_TEXT.cardPlural, lang);

  const activeScopeSummary =
    effectiveScope === 'tailored'
      ? `${t(UI_TEXT.tailoredScopeLabel, lang)} ${currentChapter}`
      : effectiveScope === 'active'
        ? `${t(UI_TEXT.onlyCurrentChapter, lang)} ${activeChapter}`
        : t(UI_TEXT.visualAllBook, lang);

  const activeCategoryOpt =
    CATEGORY_OPTIONS.find((opt) => opt.id === category) ?? CATEGORY_OPTIONS[0];
  const activeCategorySummary = t(UI_TEXT[activeCategoryOpt.labelKey], lang);

  const renderFilterGroups = () => (
    <>
      <div
        className="visual-filter-group"
        role="group"
        aria-label={t(UI_TEXT.ariaVisualScope, lang)}
      >
        <span className="visual-filter-group-label">
          {t(UI_TEXT.visualChapterScope, lang)}
        </span>

        <div className="visual-filter-pills">
          <button
            type="button"
            className={`visual-pill is-scope ${
              effectiveScope === 'tailored' ? 'is-active' : ''
            }`}
            aria-pressed={effectiveScope === 'tailored'}
            onClick={() => handleSelectScope('tailored')}
          >
            <span>
              {t(UI_TEXT.tailoredScopeLabel, lang)} {currentChapter}
            </span>
            <span className="visual-pill-count">{tailoredCards.length}</span>
          </button>

          {hasActiveChapterCards && (
            <button
              type="button"
              className={`visual-pill is-scope ${
                effectiveScope === 'active' ? 'is-active' : ''
              }`}
              aria-pressed={effectiveScope === 'active'}
              onClick={() => handleSelectScope('active')}
            >
              <span>
                {t(UI_TEXT.onlyCurrentChapter, lang)} {activeChapter}
              </span>
              <span className="visual-pill-count">
                {activeChapterCards.length}
              </span>
            </button>
          )}

          <button
            type="button"
            className={`visual-pill is-scope ${
              effectiveScope === 'all' ? 'is-active' : ''
            }`}
            aria-pressed={effectiveScope === 'all'}
            onClick={() => handleSelectScope('all')}
          >
            <span>{t(UI_TEXT.visualAllBook, lang)}</span>
            <span className="visual-pill-count">{VISUAL_CARDS.length}</span>
          </button>
        </div>
      </div>

      <div
        className="visual-filter-group"
        role="group"
        aria-label={t(UI_TEXT.ariaVisualFilters, lang)}
      >
        <span className="visual-filter-group-label">
          {t(LOCAL_TEXT.categoryLabel, lang)}
        </span>
        <div className="visual-filter-pills">
          {CATEGORY_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              className={`visual-pill ${
                category === opt.id ? 'is-active' : ''
              }`}
              aria-pressed={category === opt.id}
              onClick={() => handleSelectCategory(opt.id)}
            >
              {opt.dotClass && (
                <span
                  className={`visual-cat-dot ${opt.dotClass}`}
                  aria-hidden="true"
                />
              )}
              <span>{t(UI_TEXT[opt.labelKey], lang)}</span>
              <span className="visual-pill-count">
                {categoryCounts[opt.id]}
              </span>
            </button>
          ))}
        </div>
      </div>
    </>
  );

  return (
    <section className="visual-studio" aria-labelledby="visual-studio-heading">
      {/* Header & Progress HUD */}
      <div className="visual-header">
        <div className="visual-header-copy">
          <div className="visual-header-title-row">
            <h2 id="visual-studio-heading" className="page-title">
              {t(UI_TEXT.visualTitle, lang)}
            </h2>

            <div
              className="visual-mobile-stats-strip"
              aria-label={t(UI_TEXT.ariaProgress, lang)}
            >
              <span className="visual-mobile-stat is-matcha">
                <Check size={12} aria-hidden="true" />
                <span>
                  {masteredInScopeCount}/{scopedCards.length}
                </span>
              </span>
              <span className="visual-mobile-stat-dot" aria-hidden="true">
                ·
              </span>
              <span className="visual-mobile-stat is-vermilion">
                <Flame size={12} aria-hidden="true" />
                <span>{sessionStreak}</span>
              </span>
              <span className="visual-mobile-stat-dot" aria-hidden="true">
                ·
              </span>
              <span className="visual-mobile-stat is-indigo">
                {masteryPct}%
              </span>
            </div>
          </div>
          <p className="page-subtitle">{t(UI_TEXT.visualSubtitle, lang)}</p>
        </div>

        <div
          className="visual-stats-row"
          aria-label={t(UI_TEXT.ariaProgress, lang)}
        >
          <div className="visual-stat-chip is-mastery">
            <span className="visual-stat-val is-matcha">
              <CheckCircle2 size={15} aria-hidden="true" />
              <NumberFlowGroup>
                <span className="visual-stat-fraction">
                  <NumberFlow value={masteredInScopeCount} />
                  <span aria-hidden="true">/</span>
                  <NumberFlow value={scopedCards.length} />
                </span>
              </NumberFlowGroup>
            </span>
            <span className="visual-stat-lbl">
              {t(UI_TEXT.visualMastered, lang)}
            </span>
            <div className="visual-mastery-bar" aria-hidden="true">
              <div
                className="visual-mastery-fill"
                style={{ width: `${masteryPct}%` }}
              />
            </div>
          </div>

          <div className="visual-stat-chip">
            <span className="visual-stat-val is-vermilion">
              <Flame size={15} aria-hidden="true" />
              <NumberFlow value={sessionStreak} />
            </span>
            <span className="visual-stat-lbl">
              {t(UI_TEXT.visualStreak, lang)}
            </span>
          </div>

          <div className="visual-stat-chip">
            <span className="visual-stat-val is-indigo">
              <Trophy size={15} aria-hidden="true" />
              <NumberFlow value={displayedBestStreak} />
            </span>
            <span className="visual-stat-lbl">
              {t(UI_TEXT.visualBestStreak, lang)}
            </span>
          </div>
        </div>
      </div>

      {/* 3 Mode Tabs */}
      <div className="visual-mode-bar">
        <div
          className="visual-mode-tabs"
          role="tablist"
          aria-label={t(UI_TEXT.ariaVisualTabs, lang)}
        >
          <button
            id="visual-tab-learn"
            type="button"
            role="tab"
            aria-selected={studioMode === 'learn'}
            className={`visual-mode-tab ${
              studioMode === 'learn' ? 'is-active' : ''
            }`}
            onClick={() => handleSelectMode('learn')}
          >
            <BookOpen size={15} aria-hidden="true" />
            <span className="visual-tab-label-full">
              {t(UI_TEXT.visualTabLearn, lang)}
            </span>
            <span className="visual-tab-label-compact" aria-hidden="true">
              {t(UI_TEXT.visualTabLearnCompact, lang)}
            </span>
          </button>

          <button
            id="visual-tab-img-to-jp"
            type="button"
            role="tab"
            aria-selected={studioMode === 'img-to-jp'}
            className={`visual-mode-tab ${
              studioMode === 'img-to-jp' ? 'is-active' : ''
            }`}
            onClick={() => handleSelectMode('img-to-jp')}
          >
            <Image size={15} aria-hidden="true" />
            <span className="visual-tab-label-full">
              {t(UI_TEXT.visualTabImgToJp, lang)}
            </span>
            <span className="visual-tab-label-compact" aria-hidden="true">
              {t(UI_TEXT.visualTabImgToJpCompact, lang)}
            </span>
          </button>

          <button
            id="visual-tab-jp-to-img"
            type="button"
            role="tab"
            aria-selected={studioMode === 'jp-to-img'}
            className={`visual-mode-tab ${
              studioMode === 'jp-to-img' ? 'is-active' : ''
            }`}
            onClick={() => handleSelectMode('jp-to-img')}
          >
            <Headphones size={15} aria-hidden="true" />
            <span className="visual-tab-label-full">
              {t(UI_TEXT.visualTabJpToImg, lang)}
            </span>
            <span className="visual-tab-label-compact" aria-hidden="true">
              {t(UI_TEXT.visualTabJpToImgCompact, lang)}
            </span>
          </button>
        </div>
      </div>

      {/* Tailored Scope & Category Filters (Inline on Desktop > 640px) */}
      <div className="visual-filters-card">{renderFilterGroups()}</div>

      {/* Unified Toolbar: Mobile Filter Sheet Trigger + Learn Controls */}
      <div
        className={`visual-learn-toolbar ${
          studioMode !== 'learn' ? 'is-quiz-mode' : ''
        }`}
      >
        <button
          id="btn-visual-mobile-filters"
          type="button"
          className="visual-mobile-filter-trigger"
          aria-haspopup="dialog"
          aria-expanded={mobileFiltersOpen}
          onClick={() => setMobileFiltersOpen(true)}
        >
          <SlidersHorizontal
            size={13}
            aria-hidden="true"
            className="visual-mobile-filter-icon"
          />
          <span className="visual-mobile-filter-summary">
            {activeScopeSummary} · {activeCategorySummary}
          </span>
          <span className="visual-mobile-filter-badge">
            <span>{t(UI_TEXT.visualFiltersBtn, lang)}</span>
            <ChevronDown size={12} aria-hidden="true" />
          </span>
        </button>

        {studioMode === 'learn' && (
          <>
            <div className="visual-learn-meta">
              <span>
                {filteredCards.length} {countNoun}
              </span>
              <span className="visual-learn-meta-dot" aria-hidden="true">
                ·
              </span>
              <span>
                {masteredInFilteredCount} {t(LOCAL_TEXT.learnedCount, lang)}
              </span>
            </div>

            <div className="visual-learn-controls">
              <button
                id="btn-visual-flip-mode"
                type="button"
                className={`visual-flip-mode-toggle ${
                  flipMode ? 'is-active' : ''
                }`}
                aria-pressed={flipMode}
                onClick={() => {
                  setFlipMode((prev) => {
                    const next = !prev;
                    if (!next) setFlippedCardIds({});
                    return next;
                  });
                }}
              >
                <RotateCw size={14} aria-hidden="true" />
                <span className="visual-ctrl-label-full">
                  {t(UI_TEXT.visualFlipMode, lang)}
                </span>
                <span className="visual-ctrl-label-compact" aria-hidden="true">
                  {t(UI_TEXT.visualFlipModeCompact, lang)}
                </span>
              </button>

              {!flipMode && (
                <button
                  type="button"
                  className={`visual-meaning-toggle ${
                    hideMeanings ? 'is-hidden' : ''
                  }`}
                  aria-pressed={hideMeanings}
                  aria-label={
                    hideMeanings
                      ? t(LOCAL_TEXT.showMeanings, lang)
                      : t(LOCAL_TEXT.hideMeanings, lang)
                  }
                  title={
                    hideMeanings
                      ? t(LOCAL_TEXT.showMeanings, lang)
                      : t(LOCAL_TEXT.hideMeanings, lang)
                  }
                  onClick={() => setHideMeanings((prev) => !prev)}
                >
                  {hideMeanings ? (
                    <Eye size={14} aria-hidden="true" />
                  ) : (
                    <EyeOff size={14} aria-hidden="true" />
                  )}
                  <span className="visual-ctrl-label-full">
                    {hideMeanings
                      ? t(LOCAL_TEXT.showMeanings, lang)
                      : t(LOCAL_TEXT.hideMeanings, lang)}
                  </span>
                </button>
              )}
            </div>
          </>
        )}
      </div>

      {/* MODE 1: Learn & Associate Watercolor Gallery */}
      {studioMode === 'learn' && (
        <>

          {filteredCards.length === 0 ? (
            <div className="visual-empty-card">
              <div className="visual-empty-icon" aria-hidden="true">
                <Image size={24} />
              </div>
              <h3 className="visual-empty-title">
                {t(LOCAL_TEXT.emptyLearnTitle, lang)}
              </h3>
              <p className="visual-empty-body">
                {t(LOCAL_TEXT.emptyLearnBody, lang)}
              </p>
              <div className="visual-empty-actions">
                {category !== 'all' && (
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => handleSelectCategory('all')}
                  >
                    {t(LOCAL_TEXT.switchToAllCards, lang)}
                  </button>
                )}
                {effectiveScope !== 'all' && (
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => handleSelectScope('all')}
                  >
                    {t(LOCAL_TEXT.switchToFullBook, lang)}
                  </button>
                )}
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={onOpenChapterMap}
                >
                  <MapIcon size={14} aria-hidden="true" />
                  {t(LOCAL_TEXT.changeClassChapter, lang)}
                </button>
              </div>
            </div>
          ) : (
            <div className="visual-gallery-grid">
              {filteredCards.map((card) => {
                const isMastered = masteredSet.has(card.id);
                if (flipMode) {
                  const isFlipped = Boolean(flippedCardIds[card.id]);
                  return (
                    <article
                      key={card.id}
                      className={`visual-card-flip-scene ${
                        isMastered ? 'is-mastered' : ''
                      }`}
                      data-flipped={isFlipped ? 'true' : 'false'}
                    >
                      <div className="visual-card-flip-inner">
                        {/* FRONT FACE */}
                        <div
                          className="visual-card-flip-face visual-card-flip-front"
                          aria-hidden={isFlipped}
                        >
                          <button
                            ref={(el) => {
                              flipFrontBtnRefs.current[card.id] = el;
                            }}
                            type="button"
                            className="visual-card-trigger visual-flip-trigger"
                            tabIndex={isFlipped ? -1 : 0}
                            aria-pressed={isFlipped}
                            aria-label={`${card.jp.kana} — ${t(UI_TEXT.visualFlipFrontHint, lang)}`}
                            onClick={() => handleToggleFlipCard(card)}
                          >
                            <div className="visual-card-media">
                              <img
                                src={resolveAssetUrl(card.imageUrl)}
                                alt={t(card.meaning, lang)}
                                className="visual-card-img"
                                loading="lazy"
                              />
                              <span className="visual-card-ch-pill">
                                <span
                                  className={`visual-cat-dot is-${card.category}`}
                                  aria-hidden="true"
                                />
                                {formatChapterPill(card.chapter, lang)}
                              </span>
                              {isMastered && (
                                <span
                                  className="visual-card-mastered-mark"
                                  aria-label={t(UI_TEXT.visualMastered, lang)}
                                >
                                  <Check size={14} aria-hidden="true" />
                                </span>
                              )}
                            </div>

                            <div className="visual-card-body">
                              <div className="visual-card-jp">
                                <JpText
                                  phrase={card.jp}
                                  scriptLevel={scriptLevel}
                                  interactiveKanji={false}
                                />
                              </div>
                              <span className="visual-flip-cue">
                                <RotateCw size={11} aria-hidden="true" />
                                {t(UI_TEXT.visualFlipFrontHint, lang)}
                              </span>
                            </div>
                          </button>

                          <button
                            type="button"
                            className="visual-card-quick-audio"
                            tabIndex={isFlipped ? -1 : 0}
                            aria-label={`${t(LOCAL_TEXT.listenWord, lang)}: ${card.jp.kana}`}
                            onClick={() =>
                              speakJapanese(card.jp, {
                                slow: slowAudio,
                                enabled: true,
                              })
                            }
                          >
                            <Volume2 size={14} aria-hidden="true" />
                          </button>
                        </div>

                        {/* BACK FACE */}
                        <div
                          className="visual-card-flip-face visual-card-flip-back"
                          aria-hidden={!isFlipped}
                        >
                          <button
                            ref={(el) => {
                              flipBackBtnRefs.current[card.id] = el;
                            }}
                            type="button"
                            className="visual-flip-back-top"
                            tabIndex={isFlipped ? 0 : -1}
                            onClick={() => handleToggleFlipCard(card)}
                          >
                            <div className="visual-flip-back-head">
                              <span className="visual-flip-ch-tag">
                                <span
                                  className={`visual-cat-dot is-${card.category}`}
                                  aria-hidden="true"
                                />
                                {formatChapterPill(card.chapter, lang)}
                              </span>
                              {card.verbGroup && (
                                <span
                                  className={`visual-verb-pill is-group-${card.verbGroup}`}
                                >
                                  {formatVerbGroup(card.verbGroup, lang)}
                                </span>
                              )}
                            </div>

                            <div className="visual-flip-back-meaning">
                              {t(card.meaning, lang)}
                            </div>

                            <div className="visual-flip-back-reading">
                              <span>{card.jp.kana}</span>
                              <span aria-hidden="true">·</span>
                              <span>{card.jp.romaji}</span>
                            </div>

                            <span className="visual-flip-cue is-back">
                              <RotateCw size={11} aria-hidden="true" />
                              {t(UI_TEXT.visualFlipBackHint, lang)}
                            </span>
                          </button>

                          <div className="visual-flip-back-example">
                            <div className="visual-flip-example-head">
                              <span className="visual-flip-example-lbl">
                                {t(LOCAL_TEXT.exampleLabel, lang)}
                              </span>
                              <button
                                type="button"
                                className="visual-flip-audio-btn"
                                tabIndex={isFlipped ? 0 : -1}
                                aria-label={t(LOCAL_TEXT.listenExample, lang)}
                                onClick={() =>
                                  speakJapanese(card.example, {
                                    slow: slowAudio,
                                    enabled: true,
                                  })
                                }
                              >
                                <Volume2 size={12} aria-hidden="true" />
                                <span>{t(UI_TEXT.listen, lang)}</span>
                              </button>
                            </div>
                            <p className="visual-flip-example-jp">
                              <JpText
                                phrase={card.example}
                                scriptLevel={scriptLevel}
                                interactiveKanji={isFlipped}
                              />
                            </p>
                            <p className="visual-flip-example-tr">
                              {t(card.exampleTranslation, lang)}
                            </p>
                          </div>

                          <div className="visual-flip-back-actions">
                            <button
                              type="button"
                              className="visual-flip-action-btn"
                              tabIndex={isFlipped ? 0 : -1}
                              onClick={() => handleOpenSpotlight(card)}
                            >
                              <Maximize2 size={12} aria-hidden="true" />
                              <span>{t(LOCAL_TEXT.openDetails, lang)}</span>
                            </button>
                            <button
                              type="button"
                              className={`visual-flip-action-btn ${
                                isMastered ? 'is-mastered' : ''
                              }`}
                              tabIndex={isFlipped ? 0 : -1}
                              aria-pressed={isMastered}
                              onClick={() => onToggleMastered(card.id)}
                            >
                              {isMastered ? (
                                <CheckCircle2 size={12} aria-hidden="true" />
                              ) : (
                                <Check size={12} aria-hidden="true" />
                              )}
                              <span>
                                {isMastered
                                  ? t(UI_TEXT.visualMastered, lang)
                                  : t(UI_TEXT.visualMarkLearned, lang)}
                              </span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                }

                return (
                  <article
                    key={card.id}
                    className={`visual-card ${isMastered ? 'is-mastered' : ''}`}
                  >
                    <button
                      type="button"
                      className="visual-card-trigger"
                      onClick={() => handleOpenSpotlight(card)}
                    >
                      <div className="visual-card-media">
                        <img
                          src={resolveAssetUrl(card.imageUrl)}
                          alt={t(card.meaning, lang)}
                          className="visual-card-img"
                          loading="lazy"
                        />
                        <span className="visual-card-ch-pill">
                          <span
                            className={`visual-cat-dot is-${card.category}`}
                            aria-hidden="true"
                          />
                          {formatChapterPill(card.chapter, lang)}
                        </span>
                        {isMastered && (
                          <span
                            className="visual-card-mastered-mark"
                            aria-label={t(UI_TEXT.visualMastered, lang)}
                          >
                            <Check size={14} aria-hidden="true" />
                          </span>
                        )}
                      </div>

                      <div className="visual-card-body">
                        <div className="visual-card-jp">
                          <JpText
                            phrase={card.jp}
                            scriptLevel={scriptLevel}
                            interactiveKanji={false}
                          />
                        </div>
                        {hideMeanings ? (
                          <span className="visual-card-meaning-hidden">
                            {t(LOCAL_TEXT.meaningHiddenHint, lang)}
                          </span>
                        ) : (
                          <div className="visual-card-meaning">
                            {t(card.meaning, lang)}
                          </div>
                        )}
                        {card.verbGroup && (
                          <div className="visual-card-footer">
                            <span
                              className={`visual-verb-pill is-group-${card.verbGroup}`}
                            >
                              {formatVerbGroup(card.verbGroup, lang)}
                            </span>
                          </div>
                        )}
                      </div>
                    </button>

                    <button
                      type="button"
                      className="visual-card-quick-audio"
                      aria-label={`${t(LOCAL_TEXT.listenWord, lang)}: ${card.jp.kana}`}
                      onClick={() =>
                        speakJapanese(card.jp, {
                          slow: slowAudio,
                          enabled: true,
                        })
                      }
                    >
                      <Volume2 size={14} aria-hidden="true" />
                    </button>
                  </article>
                );
              })}
            </div>
          )}
        </>
      )}

      {/* MODE 2 & MODE 3: Multiple-Choice Quizzes (keyed by scope/category/chapter/mode) */}
      {(studioMode === 'img-to-jp' || studioMode === 'jp-to-img') && (
        <VisualQuizStage
          key={quizStageKey}
          mode={studioMode}
          lang={lang}
          scriptLevel={scriptLevel}
          audioEnabled={audioEnabled}
          slowAudio={slowAudio}
          currentChapter={currentChapter}
          effectiveScope={effectiveScope}
          category={category}
          filteredCards={filteredCards}
          masteredSet={masteredSet}
          onAnswer={handleQuizStageAnswer}
          onToggleMastered={onToggleMastered}
          onSelectCategoryAll={() => handleSelectCategory('all')}
          onSelectScopeAll={() => handleSelectScope('all')}
          onOpenChapterMap={onOpenChapterMap}
        />
      )}

      {/* Association Spotlight Overlay (Desktop Base UI Dialog + Mobile Vaul Sheet) */}
      <ResponsiveOverlay
        open={Boolean(activeSpotlightCard)}
        onOpenChange={(next) => {
          if (!next) {
            handleCloseSpotlight();
          }
        }}
        title={
          displaySpotlight
            ? `${displaySpotlight.card.jp.kana} — ${t(displaySpotlight.card.meaning, lang)}`
            : t(UI_TEXT.visualTitle, lang)
        }
        panelClassName="visual-spotlight-panel"
        hideDefaultHeader
        closeLabel={t(UI_TEXT.closeLabel, lang)}
      >
        {displaySpotlight && (() => {
          const spotlightCard = displaySpotlight.card;
          return (
            <>
              <div ref={spotlightRootRef} className="visual-spotlight-top">
                <div className="visual-spotlight-badges">
                  <span className="visual-ch-badge">
                    {formatChapterPill(spotlightCard.chapter, lang)}
                  </span>
                  <span className="visual-cat-badge">
                    <span
                      className={`visual-cat-dot is-${spotlightCard.category}`}
                      aria-hidden="true"
                    />
                    {getCategoryLabel(spotlightCard.category, lang)}
                  </span>
                  {spotlightCard.verbGroup && (
                    <span
                      className={`visual-verb-pill is-group-${spotlightCard.verbGroup}`}
                    >
                      {formatVerbGroup(spotlightCard.verbGroup, lang)}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  className="visual-close-btn"
                  aria-label={t(UI_TEXT.closeLabel, lang)}
                  onClick={handleCloseSpotlight}
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>

              <div className="visual-spotlight-grid">
                <button
                  type="button"
                  className="visual-art-frame"
                  aria-label={t(LOCAL_TEXT.listenWord, lang)}
                  onClick={() =>
                    speakJapanese(spotlightCard.jp, {
                      slow: slowAudio,
                      enabled: true,
                    })
                  }
                >
                  <div className="visual-art-frame-inner">
                    <img
                      src={resolveAssetUrl(spotlightCard.imageUrl)}
                      alt={t(spotlightCard.meaning, lang)}
                    />
                  </div>
                  <span className="visual-art-caption">
                    <Volume2 size={14} aria-hidden="true" />
                    {t(LOCAL_TEXT.tapArtToListen, lang)}
                  </span>
                </button>

                <div className="visual-spotlight-details">
                  <div className="visual-spotlight-word-row">
                    <h3
                      id="visual-spotlight-title"
                      className="visual-spotlight-jp"
                    >
                      <JpText
                        phrase={spotlightCard.jp}
                        scriptLevel={scriptLevel}
                      />
                    </h3>
                    <div className="visual-spotlight-word-actions">
                      <button
                        type="button"
                        className="audio-btn"
                        aria-label={t(LOCAL_TEXT.listenWord, lang)}
                        onClick={() =>
                          speakJapanese(spotlightCard.jp, {
                            slow: slowAudio,
                            enabled: true,
                          })
                        }
                      >
                        <Volume2 size={15} aria-hidden="true" />
                        {t(UI_TEXT.listen, lang)}
                      </button>
                      <VoicePracticeButton
                        target={spotlightCard.jp}
                        lang={lang}
                        scriptLevel={scriptLevel}
                        slowAudio={slowAudio}
                        resultContainer={spotlightWordVoiceSlot}
                      />
                    </div>
                  </div>
                  <div
                    ref={setSpotlightWordVoiceSlot}
                    className="visual-voice-slot"
                  />

                  <div className="visual-spotlight-reading">
                    <span>{t(LOCAL_TEXT.readingLabel, lang)}:</span>
                    {scriptLevel !== 'kana' && (
                      <span className="visual-reading-chip">
                        {spotlightCard.jp.kana}
                      </span>
                    )}
                    {scriptLevel !== 'romaji' && (
                      <span className="visual-reading-chip">
                        {spotlightCard.jp.romaji}
                      </span>
                    )}
                  </div>

                  <p className="visual-spotlight-meaning">
                    {t(spotlightCard.meaning, lang)}
                  </p>

                  <div className="visual-example-box">
                    <div className="visual-example-header">
                      <span className="visual-example-label">
                        {t(LOCAL_TEXT.exampleLabel, lang)}
                      </span>
                      <div className="visual-example-actions">
                        <button
                          type="button"
                          className="audio-btn"
                          aria-label={t(LOCAL_TEXT.listenExample, lang)}
                          onClick={() =>
                            speakJapanese(spotlightCard.example, {
                              slow: slowAudio,
                              enabled: true,
                            })
                          }
                        >
                          <Volume2 size={14} aria-hidden="true" />
                          {t(UI_TEXT.listen, lang)}
                        </button>
                        <VoicePracticeButton
                          target={spotlightCard.example}
                          lang={lang}
                          scriptLevel={scriptLevel}
                          slowAudio={slowAudio}
                          compact={true}
                          resultContainer={spotlightExampleVoiceSlot}
                        />
                      </div>
                    </div>
                    <p className="visual-example-jp">
                      <JpText
                        phrase={spotlightCard.example}
                        scriptLevel={scriptLevel}
                      />
                    </p>
                    <p className="visual-example-tr">
                      {t(spotlightCard.exampleTranslation, lang)}
                    </p>
                    <div
                      ref={setSpotlightExampleVoiceSlot}
                      className="visual-voice-slot"
                    />
                  </div>

                  {spotlightCard.note && (
                    <div className="visual-note-box">
                      <Sparkles
                        size={16}
                        className="visual-note-icon"
                        aria-hidden="true"
                      />
                      <span>{t(spotlightCard.note, lang)}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="visual-spotlight-footer">
                <button
                  type="button"
                  className={`btn ${
                    masteredSet.has(spotlightCard.id)
                      ? 'btn-success'
                      : 'btn-secondary'
                  }`}
                  aria-pressed={masteredSet.has(spotlightCard.id)}
                  onClick={() => onToggleMastered(spotlightCard.id)}
                >
                  {masteredSet.has(spotlightCard.id) ? (
                    <CheckCircle2 size={16} aria-hidden="true" />
                  ) : (
                    <Check size={16} aria-hidden="true" />
                  )}
                  {masteredSet.has(spotlightCard.id)
                    ? t(UI_TEXT.visualMastered, lang)
                    : t(UI_TEXT.visualMarkLearned, lang)}
                </button>

                <div className="visual-spotlight-nav">
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    disabled={displaySpotlight.poolLength <= 1}
                    aria-label={t(LOCAL_TEXT.prevCard, lang)}
                    onClick={() => handleStepSpotlight(-1)}
                  >
                    <ChevronLeft size={15} aria-hidden="true" />
                    <span>{t(LOCAL_TEXT.prevCard, lang)}</span>
                  </button>
                  <span className="visual-spotlight-counter">
                    {displaySpotlight.index + 1} / {displaySpotlight.poolLength}
                  </span>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    disabled={displaySpotlight.poolLength <= 1}
                    aria-label={t(LOCAL_TEXT.nextCardShort, lang)}
                    onClick={() => handleStepSpotlight(1)}
                  >
                    <span>{t(LOCAL_TEXT.nextCardShort, lang)}</span>
                    <ChevronRight size={15} aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="visual-shortcuts-hint" aria-hidden="true">
                <Keyboard size={13} />
                <span>{t(LOCAL_TEXT.shortcutsSpotlight, lang)}</span>
              </div>
            </>
          );
        })()}
      </ResponsiveOverlay>

      {/* Mobile Filter Drawer (Vaul Bottom Sheet on <= 640px) */}
      <ResponsiveOverlay
        open={mobileFiltersOpen}
        onOpenChange={setMobileFiltersOpen}
        title={t(UI_TEXT.visualFiltersSheetTitle, lang)}
        panelClassName="visual-filters-sheet"
        closeLabel={t(UI_TEXT.closeLabel, lang)}
      >
        <div className="visual-filters-sheet-body">
          <div className="visual-filters-sheet-groups">
            {renderFilterGroups()}
          </div>
          <div className="visual-filters-sheet-footer">
            <button
              id="btn-visual-filters-apply"
              type="button"
              className="btn btn-primary visual-filters-sheet-done"
              onClick={() => setMobileFiltersOpen(false)}
            >
              {t(UI_TEXT.visualShowCards, lang)} {filteredCards.length}{' '}
              {countNoun}
            </button>
          </div>
        </div>
      </ResponsiveOverlay>
    </section>
  );
};
