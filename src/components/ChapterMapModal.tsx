import React, { useMemo } from 'react';
import {
  Bookmark,
  Check,
  CheckCircle2,
  Compass,
  Minus,
  Pin,
  Plus,
  Sparkles,
  X,
} from 'lucide-react';
import type {
  BilingualText,
  ChapterId,
  ChapterModule,
  ChapterUnitId,
  Lang,
  ScriptLevel,
  UserProgress,
} from '../types/game';
import {
  ALL_CHAPTERS_LIST,
  getChapterModule,
  getStoryActChallenges,
} from '../data/chapters';
import { UI_TEXT, t } from '../i18n/ui';
import { ResponsiveOverlay } from './ResponsiveOverlay';
import { RichTextJp } from './RichTextJp';
import { formatGrammarTag } from '../utils/jpText';

export interface ChapterMapModalProps {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  scriptLevel: ScriptLevel;
  activeChapter: ChapterId;
  currentChapter: ChapterId;
  progress: UserProgress;
  onSelectChapter: (chapter: ChapterId) => void;
  onSetCurrentChapter: (chapter: ChapterId) => void;
}

const UNIT_ORDER: {
  id: ChapterUnitId;
  labelKey: 'unit1' | 'unit2' | 'unit3' | 'unit4' | 'unit5';
  accent: string;
}[] = [
  { id: 'u1', labelKey: 'unit1', accent: 'var(--sakura)' },
  { id: 'u2', labelKey: 'unit2', accent: 'var(--matcha)' },
  { id: 'u3', labelKey: 'unit3', accent: 'var(--vermilion)' },
  { id: 'u4', labelKey: 'unit4', accent: 'var(--indigo)' },
  { id: 'u5', labelKey: 'unit5', accent: 'var(--ochre)' },
];

const LOCAL_TEXT: Record<string, BilingualText> = {
  whereAreYou: {
    en: 'Where are you in class right now?',
    es: '¿En qué capítulo vas en clase?',
  },
  tailorNotePrefix: {
    en: 'Review Arcade, Visual Match, and Morning Warmup automatically tailor to',
    es: 'El repaso, el vocabulario visual y el repaso rápido del día se adaptan automáticamente a',
  },
  chaptersCleared: {
    en: 'chapters cleared',
    es: 'capítulos completados',
  },
  setCurrentShort: {
    en: 'Set as Current',
    es: 'Marcar actual',
  },
  playingNow: {
    en: 'Viewing',
    es: 'Abierto',
  },
  statusPreview: {
    en: 'Preview',
    es: 'Vista previa',
  },
  prevCurrentAria: {
    en: 'Decrease current class chapter',
    es: 'Capítulo anterior de clase',
  },
  nextCurrentAria: {
    en: 'Increase current class chapter',
    es: 'Capítulo siguiente de clase',
  },
  selectCurrentAria: {
    en: 'Select your current class chapter',
    es: 'Elegir tu capítulo actual de clase',
  },
  playChapterAria: {
    en: 'Open story for chapter',
    es: 'Abrir historia del capítulo',
  },
};

function getChapterStats(
  chapter: ChapterModule,
  progress: UserProgress
): { done: number; total: number; isCompleted: boolean } {
  let done = 0;
  let total = 0;

  for (const act of chapter.acts) {
    const actChallenges = getStoryActChallenges(act, progress.chosenDesires);
    total += actChallenges.length;
    for (const challenge of actChallenges) {
      if (progress.completedChallengeIds.includes(challenge.id)) {
        done += 1;
      }
    }
  }

  const allActsStamped =
    chapter.acts.length > 0 &&
    chapter.acts.every((act) => progress.stamps.includes(act.id));

  return {
    done: allActsStamped ? total : done,
    total,
    isCompleted: (total > 0 && done >= total) || allActsStamped,
  };
}

export const ChapterMapModal: React.FC<ChapterMapModalProps> = ({
  open,
  onClose,
  lang,
  scriptLevel,
  activeChapter,
  currentChapter,
  progress,
  onSelectChapter,
  onSetCurrentChapter,
}) => {
  const chapterStatsMap = useMemo(() => {
    const map = new Map<
      ChapterId,
      { done: number; total: number; isCompleted: boolean }
    >();
    for (const ch of ALL_CHAPTERS_LIST) {
      map.set(ch.id, getChapterStats(ch, progress));
    }
    return map;
  }, [progress]);

  const completedChaptersCount = useMemo(() => {
    let count = 0;
    for (const stats of chapterStatsMap.values()) {
      if (stats.isCompleted) count += 1;
    }
    return count;
  }, [chapterStatsMap]);

  const chPrefix = lang === 'es' ? 'Cap.' : 'Ch.';
  const currentModule = getChapterModule(currentChapter);

  return (
    <ResponsiveOverlay
      open={open}
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
      title={t(UI_TEXT.chapterMapTitle, lang)}
      description={t(UI_TEXT.chapterMapSubtitle, lang)}
      panelClassName="chapter-map-panel"
      hideDefaultHeader
      closeLabel={t(UI_TEXT.closeLabel, lang)}
    >
      <div className="modal-header chapter-map-header">
          <div>
            <h2 id="chapter-map-title" className="modal-title" aria-hidden="true">
              {t(UI_TEXT.chapterMapTitle, lang)}
            </h2>
            <p className="chapter-map-subtitle" aria-hidden="true">
              {t(UI_TEXT.chapterMapSubtitle, lang)}
            </p>
          </div>
          <button
            id="btn-close-chapter-map"
            type="button"
            className="btn btn-ghost btn-sm"
            aria-label={t(UI_TEXT.closeLabel, lang)}
            onClick={onClose}
          >
            <X size={17} aria-hidden="true" />
            {t(UI_TEXT.closeLabel, lang)}
          </button>
        </div>

        {/* Top "Where Are You Right Now?" Tailoring Banner */}
        <div className="tailor-banner">
          <div className="tailor-banner-copy">
            <div className="tailor-banner-kicker">
              <Bookmark size={14} aria-hidden="true" />
              <span>{t(LOCAL_TEXT.whereAreYou, lang)}</span>
            </div>
            <div className="tailor-banner-current">
              <strong>
                {t(UI_TEXT.currentClassBadge, lang)} {currentChapter}
              </strong>
              <span className="tailor-banner-sep" aria-hidden="true">
                ·
              </span>
              <span>{t(currentModule.title, lang)}</span>
            </div>
            <p className="tailor-banner-note">
              {t(LOCAL_TEXT.tailorNotePrefix, lang)}{' '}
              <strong>
                {chPrefix} 1–{currentChapter}
              </strong>
              .
            </p>
          </div>

          <div className="tailor-controls">
            <div className="tailor-stepper">
              <button
                id="tailor-prev-btn"
                type="button"
                className="tailor-step-btn"
                disabled={currentChapter <= 1}
                aria-label={t(LOCAL_TEXT.prevCurrentAria, lang)}
                onClick={() =>
                  onSetCurrentChapter(
                    Math.max(1, currentChapter - 1) as ChapterId
                  )
                }
              >
                <Minus size={14} aria-hidden="true" />
              </button>

              <select
                id="tailor-chapter-select"
                className="tailor-select"
                aria-label={t(LOCAL_TEXT.selectCurrentAria, lang)}
                value={currentChapter}
                onChange={(e) =>
                  onSetCurrentChapter(Number(e.target.value) as ChapterId)
                }
              >
                {ALL_CHAPTERS_LIST.map((ch) => (
                  <option key={ch.id} value={ch.id}>
                    {chPrefix} {ch.id} · {t(ch.title, lang)}
                  </option>
                ))}
              </select>

              <button
                id="tailor-next-btn"
                type="button"
                className="tailor-step-btn"
                disabled={currentChapter >= 25}
                aria-label={t(LOCAL_TEXT.nextCurrentAria, lang)}
                onClick={() =>
                  onSetCurrentChapter(
                    Math.min(25, currentChapter + 1) as ChapterId
                  )
                }
              >
                <Plus size={14} aria-hidden="true" />
              </button>
            </div>

            <div className="tailor-progress-pill">
              <Sparkles size={13} aria-hidden="true" />
              <span>
                {completedChaptersCount}/25 {t(LOCAL_TEXT.chaptersCleared, lang)}
              </span>
            </div>
          </div>
        </div>

        {/* 5 Thematic Units (25 Chapters) */}
        <div className="chapter-units-stack">
          {UNIT_ORDER.map((unitDef) => {
            const unitChapters = ALL_CHAPTERS_LIST.filter(
              (ch) => ch.unit === unitDef.id
            );
            const unitDone = unitChapters.filter(
              (ch) => chapterStatsMap.get(ch.id)?.isCompleted
            ).length;

            return (
              <section
                key={unitDef.id}
                className="unit-section"
                aria-label={t(UI_TEXT[unitDef.labelKey], lang)}
              >
                <div className="unit-header">
                  <div className="unit-title-group">
                    <span
                      className="unit-accent-dot"
                      style={{ background: unitDef.accent }}
                      aria-hidden="true"
                    />
                    <h3 className="unit-title">
                      {t(UI_TEXT[unitDef.labelKey], lang)}
                    </h3>
                  </div>
                  <span className="unit-count-pill">
                    {unitDone}/{unitChapters.length}
                  </span>
                </div>

                <div className="chapter-card-grid">
                  {unitChapters.map((ch) => {
                    const stats = chapterStatsMap.get(ch.id) ?? {
                      done: 0,
                      total: 0,
                      isCompleted: false,
                    };
                    const isCurrent = ch.id === currentChapter;
                    const isActive = ch.id === activeChapter;
                    const pct =
                      stats.total > 0
                        ? Math.round((stats.done / stats.total) * 100)
                        : 0;

                    let statusClass = 'is-preview';
                    let statusLabel = t(LOCAL_TEXT.statusPreview, lang);
                    if (isCurrent) {
                      statusClass = 'is-current';
                      statusLabel = t(UI_TEXT.statusCurrent, lang);
                    } else if (stats.isCompleted) {
                      statusClass = 'is-completed';
                      statusLabel = t(UI_TEXT.statusCompleted, lang);
                    } else if (ch.id < currentChapter) {
                      statusClass = 'is-reviewed';
                      statusLabel = t(UI_TEXT.statusReviewed, lang);
                    }

                    return (
                      <div
                        key={ch.id}
                        className={`chapter-card ${isCurrent ? 'is-current' : ''} ${
                          isActive ? 'is-active' : ''
                        } ${stats.isCompleted ? 'is-completed' : ''}`}
                      >
                        <button
                          id={`chapter-card-${ch.id}`}
                          type="button"
                          className="chapter-card-main"
                          aria-label={`${t(LOCAL_TEXT.playChapterAria, lang)} ${ch.id}: ${t(ch.title, lang)}`}
                          onClick={() => {
                            onSelectChapter(ch.id);
                            onClose();
                          }}
                        >
                          <div className="chapter-card-top">
                            <span className="chapter-card-num">
                              {chPrefix} {ch.id}
                            </span>
                            <span
                              className={`chapter-status-badge ${statusClass}`}
                            >
                              {stats.isCompleted && (
                                <Check size={10} aria-hidden="true" />
                              )}
                              {statusLabel}
                            </span>
                          </div>

                          <div className="chapter-card-title">
                            {t(ch.title, lang)}
                          </div>

                          <div className="chapter-pattern-pill">
                            <RichTextJp
                              text={formatGrammarTag(ch.keyPattern, lang)}
                              scriptLevel={scriptLevel}
                              interactiveKanji={false}
                            />
                          </div>

                          <div className="chapter-progress-row">
                            <div
                              className="chapter-progress-bar"
                              aria-hidden="true"
                            >
                              <div
                                className={`chapter-progress-fill ${
                                  stats.isCompleted ? 'is-done' : ''
                                }`}
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                            <span className="chapter-progress-text">
                              {stats.done}/{stats.total}
                            </span>
                          </div>
                        </button>

                        <div className="chapter-card-footer">
                          {isCurrent ? (
                            <span className="chapter-current-tag">
                              <CheckCircle2 size={12} aria-hidden="true" />
                              {t(UI_TEXT.statusCurrent, lang)}
                            </span>
                          ) : (
                            <button
                              id={`pin-chapter-${ch.id}`}
                              type="button"
                              className="chapter-pin-btn"
                              onClick={() => onSetCurrentChapter(ch.id)}
                            >
                              <Pin size={11} aria-hidden="true" />
                              {t(LOCAL_TEXT.setCurrentShort, lang)}
                            </button>
                          )}

                          {isActive && (
                            <span className="chapter-viewing-tag">
                              <Compass size={11} aria-hidden="true" />
                              {t(LOCAL_TEXT.playingNow, lang)}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
    </ResponsiveOverlay>
  );
};
