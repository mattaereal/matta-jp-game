import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Flame,
  Headphones,
  Image,
  Keyboard,
  Map as MapIcon,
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
import { resolveAssetUrl } from '../utils/assets';
import { speakJapanese, stopJapaneseSpeech } from '../utils/speech';
import '../styles/visual.css';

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
}

type VisualStudioMode = 'learn' | 'img-to-jp' | 'jp-to-img';
type VisualScope = 'tailored' | 'active' | 'all';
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
    es: 'Ocultar Significados',
  },
  showMeanings: {
    en: 'Show Meanings',
    es: 'Mostrar Significados',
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
    es: 'Pista de Audio',
  },
  exampleLabel: {
    en: 'Example Sentence',
    es: 'Oración de Ejemplo',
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
    es: '¡Casi! Mira la asociación correcta:',
  },
  paddedBadge: {
    en: 'Mixed choices from Ch. 1–{n}',
    es: 'Opciones de apoyo Cap. 1–{n}',
  },
  paddedBadgeAll: {
    en: 'Mixed choices from Full Book',
    es: 'Opciones de apoyo de todo el libro',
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
    es: 'Aún no hay tarjetas visuales en este filtro.',
  },
  emptyLearnBody: {
    en: 'Try switching to "All Cards", opening the Full Book (1–25), or updating your class chapter in the Map.',
    es: 'Prueba cambiar a "Todas", abrir Todo el Libro (1–25) o actualizar tu capítulo actual en el Mapa.',
  },
  switchToAllCards: {
    en: 'Show All Cards',
    es: 'Ver Todas las Categorías',
  },
  switchToFullBook: {
    en: 'Full Book (1–25)',
    es: 'Todo el Libro (1–25)',
  },
  changeClassChapter: {
    en: 'Open Chapter Map',
    es: 'Abrir Mapa de Capítulos',
  },
  tapArtToListen: {
    en: 'Tap illustration to listen',
    es: 'Toca la ilustración para escuchar',
  },
  visualQuizOption: {
    en: 'Illustration option {n}',
    es: 'Opción de ilustración {n}',
  },
  mysteryIllustration: {
    en: 'Watercolor illustration to identify',
    es: 'Ilustración en acuarela por identificar',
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
      if (event.metaKey || event.ctrlKey || event.altKey) return;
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
    <div className="visual-quiz-card">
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
                      <JpText phrase={choice.jp} scriptLevel={scriptLevel} />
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
              <JpText phrase={target.jp} scriptLevel={scriptLevel} />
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
            <button
              type="button"
              className="audio-btn"
              style={{ marginLeft: 'auto' }}
              aria-label={t(LOCAL_TEXT.listenWord, lang)}
              onClick={() =>
                speakJapanese(target.jp, { slow: slowAudio, enabled: true })
              }
            >
              <Volume2 size={14} aria-hidden="true" />
              {t(UI_TEXT.listen, lang)}
            </button>
          </div>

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
}) => {
  const [studioMode, setStudioMode] = useState<VisualStudioMode>('learn');
  const [scope, setScope] = useState<VisualScope>('tailored');
  const [category, setCategory] = useState<VisualCategoryFilter>('all');
  const [hideMeanings, setHideMeanings] = useState(false);
  const [spotlightCardId, setSpotlightCardId] = useState<string | null>(null);
  const [sessionStreak, setSessionStreak] = useState(0);

  const spotlightPanelRef = useRef<HTMLDivElement | null>(null);
  const wasSpotlightOpenRef = useRef<boolean>(false);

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

  const spotlightIndex = useMemo(() => {
    if (!spotlightCardId) return -1;
    return filteredCards.findIndex((c) => c.id === spotlightCardId);
  }, [filteredCards, spotlightCardId]);

  const spotlightCard =
    spotlightIndex >= 0 ? filteredCards[spotlightIndex] : null;

  // Move focus into spotlight dialog only when transitioning from closed to open
  useEffect(() => {
    const isOpen = spotlightCard !== null;
    if (isOpen && !wasSpotlightOpenRef.current && spotlightPanelRef.current) {
      spotlightPanelRef.current.focus();
    }
    wasSpotlightOpenRef.current = isOpen;
  }, [spotlightCard]);

  const handleSelectMode = (nextMode: VisualStudioMode) => {
    if (nextMode === studioMode) return;
    stopJapaneseSpeech();
    setSpotlightCardId(null);
    setStudioMode(nextMode);
  };

  const handleSelectScope = (nextScope: VisualScope) => {
    if (nextScope === effectiveScope) return;
    stopJapaneseSpeech();
    setSpotlightCardId(null);
    setScope(nextScope);
  };

  const handleSelectCategory = (nextCategory: VisualCategoryFilter) => {
    if (nextCategory === category) return;
    stopJapaneseSpeech();
    setSpotlightCardId(null);
    setCategory(nextCategory);
  };

  const handleOpenSpotlight = useCallback(
    (card: VisualCard) => {
      setSpotlightCardId(card.id);
      if (audioEnabled) {
        speakJapanese(card.jp, { slow: slowAudio, enabled: true });
      }
    },
    [audioEnabled, slowAudio]
  );

  const handleCloseSpotlight = useCallback(() => {
    stopJapaneseSpeech();
    setSpotlightCardId(null);
  }, []);

  const handleStepSpotlight = useCallback(
    (delta: -1 | 1) => {
      if (filteredCards.length <= 1 || spotlightIndex < 0) return;
      const nextIdx =
        (spotlightIndex + delta + filteredCards.length) % filteredCards.length;
      const nextCard = filteredCards[nextIdx];
      setSpotlightCardId(nextCard.id);
      if (audioEnabled) {
        speakJapanese(nextCard.jp, { slow: slowAudio, enabled: true });
      }
    },
    [filteredCards, spotlightIndex, audioEnabled, slowAudio]
  );

  const handleQuizStageAnswer = useCallback(
    (cardId: string, isCorrect: boolean) => {
      const nextStreak = isCorrect ? sessionStreak + 1 : 0;
      setSessionStreak(nextStreak);
      onQuizAnswer(cardId, isCorrect, nextStreak);
    },
    [sessionStreak, onQuizAnswer]
  );

  // Spotlight keyboard navigation: Escape close, Left/Right browse, R replay audio
  useEffect(() => {
    if (!spotlightCard) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const activeEl = document.activeElement;
      if (
        activeEl instanceof HTMLInputElement ||
        activeEl instanceof HTMLTextAreaElement ||
        activeEl instanceof HTMLSelectElement ||
        (activeEl instanceof HTMLElement && activeEl.isContentEditable)
      ) {
        return;
      }

      if (event.key === 'Escape') {
        event.preventDefault();
        handleCloseSpotlight();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        handleStepSpotlight(-1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        handleStepSpotlight(1);
      } else if (event.key === 'r' || event.key === 'R') {
        event.preventDefault();
        speakJapanese(spotlightCard.jp, { slow: slowAudio, enabled: true });
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [spotlightCard, slowAudio, handleCloseSpotlight, handleStepSpotlight]);

  const displayedBestStreak = Math.max(bestVisualStreak, sessionStreak);
  const countNoun =
    filteredCards.length === 1
      ? t(LOCAL_TEXT.cardSingular, lang)
      : t(LOCAL_TEXT.cardPlural, lang);

  return (
    <section className="visual-studio" aria-labelledby="visual-studio-heading">
      {/* Header & Progress HUD */}
      <div className="visual-header">
        <div className="visual-header-copy">
          <div className="visual-header-title-row">
            <h2 id="visual-studio-heading" className="page-title">
              {t(UI_TEXT.visualTitle, lang)}
            </h2>
            <button
              type="button"
              className="visual-map-btn"
              onClick={onOpenChapterMap}
            >
              <MapIcon size={14} aria-hidden="true" />
              {t(UI_TEXT.openChapterMap, lang).replace(
                '{n}',
                String(currentChapter)
              )}
            </button>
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
              {masteredInScopeCount}/{scopedCards.length}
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
              {sessionStreak}
            </span>
            <span className="visual-stat-lbl">
              {t(UI_TEXT.visualStreak, lang)}
            </span>
          </div>

          <div className="visual-stat-chip">
            <span className="visual-stat-val is-indigo">
              <Trophy size={15} aria-hidden="true" />
              {displayedBestStreak}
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
            <span>{t(UI_TEXT.visualTabLearn, lang)}</span>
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
            <span>{t(UI_TEXT.visualTabImgToJp, lang)}</span>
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
            <span>{t(UI_TEXT.visualTabJpToImg, lang)}</span>
          </button>
        </div>
      </div>

      {/* Tailored Scope & Category Filters */}
      <div className="visual-filters-card">
        <div
          className="visual-filter-group"
          role="group"
          aria-label={t(UI_TEXT.ariaVisualScope, lang)}
        >
          <span className="visual-filter-group-label">
            {t(UI_TEXT.visualChapterScope, lang)}
          </span>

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
            <span>{t(UI_TEXT.allBookChapters, lang)}</span>
            <span className="visual-pill-count">{VISUAL_CARDS.length}</span>
          </button>
        </div>

        <div
          className="visual-filter-group"
          role="group"
          aria-label={t(UI_TEXT.ariaVisualFilters, lang)}
        >
          <span className="visual-filter-group-label">
            {t(LOCAL_TEXT.categoryLabel, lang)}
          </span>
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

      {/* MODE 1: Learn & Associate Watercolor Gallery */}
      {studioMode === 'learn' && (
        <>
          <div className="visual-learn-toolbar">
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

            <button
              type="button"
              className={`visual-meaning-toggle ${
                hideMeanings ? 'is-hidden' : ''
              }`}
              aria-pressed={hideMeanings}
              onClick={() => setHideMeanings((prev) => !prev)}
            >
              {hideMeanings ? (
                <Eye size={14} aria-hidden="true" />
              ) : (
                <EyeOff size={14} aria-hidden="true" />
              )}
              {hideMeanings
                ? t(LOCAL_TEXT.showMeanings, lang)
                : t(LOCAL_TEXT.hideMeanings, lang)}
            </button>
          </div>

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
                          <JpText phrase={card.jp} scriptLevel={scriptLevel} />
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

      {/* Association Spotlight Modal (Learn & Associate) */}
      {spotlightCard && (
        <div
          className="visual-spotlight-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="visual-spotlight-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              handleCloseSpotlight();
            }
          }}
        >
          <div
            ref={spotlightPanelRef}
            className="visual-spotlight-panel"
            tabIndex={-1}
          >
            <div className="visual-spotlight-top">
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
                  <h3 id="visual-spotlight-title" className="visual-spotlight-jp">
                    <JpText
                      phrase={spotlightCard.jp}
                      scriptLevel={scriptLevel}
                    />
                  </h3>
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
                </div>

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
                  disabled={filteredCards.length <= 1}
                  aria-label={t(LOCAL_TEXT.prevCard, lang)}
                  onClick={() => handleStepSpotlight(-1)}
                >
                  <ChevronLeft size={15} aria-hidden="true" />
                  <span>{t(LOCAL_TEXT.prevCard, lang)}</span>
                </button>
                <span className="visual-spotlight-counter">
                  {spotlightIndex + 1} / {filteredCards.length}
                </span>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  disabled={filteredCards.length <= 1}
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
          </div>
        </div>
      )}
    </section>
  );
};
