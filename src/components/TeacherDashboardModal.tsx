import type { FC } from 'react';
import { useCallback, useState } from 'react';
import {
  Award,
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  Copy,
  Flame,
  GraduationCap,
  Image,
  RefreshCw,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { ALL_CHAPTERS_MAP } from '../data/chapters';
import type { LinkedStudentSummary } from '../services/cloudSync';
import type { Lang } from '../types/game';
import { ResponsiveOverlay } from './ResponsiveOverlay';
import '../styles/cloudSync.css';

export interface TeacherDashboardModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  lang: Lang;
  teacherCode: string | null;
  teacherName?: string;
  students: LinkedStudentSummary[];
  loading: boolean;
  error: string | null;
  onRefresh: () => void;
}

const COPY = {
  title: {
    en: 'Teacher dashboard (Sensei)',
    es: 'Panel docente (Sensei)',
  },
  subtitle: {
    en: 'Read-only progress overview for your linked students',
    es: 'Seguimiento de solo lectura de tus alumnos vinculados',
  },
  yourCode: {
    en: 'Your code',
    es: 'Tu código',
  },
  copy: {
    en: 'Copy',
    es: 'Copiar',
  },
  copied: {
    en: 'Copied',
    es: 'Copiado',
  },
  refresh: {
    en: 'Refresh',
    es: 'Actualizar',
  },
  close: {
    en: 'Close',
    es: 'Cerrar',
  },
  loading: {
    en: 'Loading student progress…',
    es: 'Cargando el progreso de tus alumnos…',
  },
  retry: {
    en: 'Try again',
    es: 'Reintentar',
  },
  emptyTitle: {
    en: 'No linked students yet',
    es: 'Todavía no hay alumnos vinculados',
  },
  emptyBody: {
    en: 'Share your invite code with your students so they can connect from Notebook → Account & cloud sync.',
    es: 'Comparte tu código con tus alumnos para que vinculen su cuenta desde Cuaderno → Cuenta y sincronización.',
  },
  studentSingular: {
    en: 'linked student',
    es: 'alumno vinculado',
  },
  studentPlural: {
    en: 'linked students',
    es: 'alumnos vinculados',
  },
  readOnlyTag: {
    en: 'Read-only',
    es: 'Solo lectura',
  },
  chapterShort: {
    en: 'Ch.',
    es: 'Cap.',
  },
  inClassTag: {
    en: 'In class',
    es: 'En clase',
  },
  statXp: {
    en: 'XP',
    es: 'XP',
  },
  statStreak: {
    en: 'Streak',
    es: 'Racha',
  },
  statChallenges: {
    en: 'Story',
    es: 'Retos',
  },
  statVisual: {
    en: 'Visual',
    es: 'Visual',
  },
  statDueSrs: {
    en: 'Due SRS',
    es: 'SRS pend.',
  },
  statStamps: {
    en: 'Stamps',
    es: 'Sellos',
  },
  statBestStreak: {
    en: 'Best streak',
    es: 'Mejor racha',
  },
  overallStory: {
    en: 'Story progress',
    es: 'Avance de historia',
  },
  showBreakdown: {
    en: 'Chapter breakdown',
    es: 'Ver por capítulo',
  },
  hideBreakdown: {
    en: 'Hide chapters',
    es: 'Ocultar capítulos',
  },
  filterActive: {
    en: 'Active',
    es: 'Con avance',
  },
  filterAll: {
    en: 'All (1–25)',
    es: 'Todos (1–25)',
  },
  noActivity: {
    en: 'No activity yet',
    es: 'Sin actividad',
  },
  justNow: {
    en: 'just now',
    es: 'recién',
  },
} as const;

function formatRelativeTime(iso: string | null, lang: Lang): string {
  if (!iso) return COPY.noActivity[lang];
  const ts = Date.parse(iso);
  if (!Number.isFinite(ts)) return COPY.noActivity[lang];

  const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
  if (diffSec < 60) return COPY.justNow[lang];

  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) {
    return lang === 'es' ? `hace ${diffMin} min` : `${diffMin}m ago`;
  }

  const diffHours = Math.floor(diffMin / 60);
  if (diffHours < 24) {
    return lang === 'es' ? `hace ${diffHours} h` : `${diffHours}h ago`;
  }

  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 30) {
    return lang === 'es' ? `hace ${diffDays} d` : `${diffDays}d ago`;
  }

  try {
    return new Intl.DateTimeFormat(lang === 'es' ? 'es' : 'en', {
      month: 'short',
      day: 'numeric',
    }).format(new Date(ts));
  } catch {
    return iso.slice(0, 10);
  }
}

export const TeacherDashboardModal: FC<TeacherDashboardModalProps> = ({
  open,
  onOpenChange,
  lang,
  teacherCode,
  teacherName,
  students,
  loading,
  error,
  onRefresh,
}) => {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [showAllChaptersIds, setShowAllChaptersIds] = useState<
    Record<string, boolean>
  >({});
  const [copiedCode, setCopiedCode] = useState(false);

  const handleCopyCode = useCallback(async () => {
    if (!teacherCode) return;
    try {
      await navigator.clipboard.writeText(teacherCode);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  }, [teacherCode]);

  const toggleExpanded = (studentId: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [studentId]: !prev[studentId],
    }));
  };

  const toggleAllChapters = (studentId: string, showAll: boolean) => {
    setShowAllChaptersIds((prev) => ({
      ...prev,
      [studentId]: showAll,
    }));
  };

  const studentCountLabel =
    students.length === 1
      ? `1 ${COPY.studentSingular[lang]}`
      : `${students.length} ${COPY.studentPlural[lang]}`;

  return (
    <ResponsiveOverlay
      open={open}
      onOpenChange={onOpenChange}
      title={COPY.title[lang]}
      description={COPY.subtitle[lang]}
      panelClassName="teacher-dashboard-panel"
      hideDefaultHeader
      handleOnly
      closeLabel={COPY.close[lang]}
    >
      <div className="td-root">
        {/* Custom Header */}
        <div className="td-header">
          <div className="td-heading">
            <div className="td-title-row">
              <GraduationCap
                size={20}
                className="td-title-icon"
                aria-hidden="true"
              />
              <h3 className="td-title">{COPY.title[lang]}</h3>
              <span className="cs-badge is-indigo">
                {COPY.readOnlyTag[lang]}
              </span>
            </div>
            <p className="td-subtitle">
              {teacherName
                ? `${teacherName} · ${COPY.subtitle[lang]}`
                : COPY.subtitle[lang]}
            </p>
          </div>

          <div className="td-header-actions">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={onRefresh}
              disabled={loading}
              aria-label={COPY.refresh[lang]}
            >
              <RefreshCw
                size={14}
                className={loading ? 'cs-spin' : undefined}
                aria-hidden="true"
              />
              <span>{COPY.refresh[lang]}</span>
            </button>
            <button
              type="button"
              className="responsive-overlay-close"
              onClick={() => onOpenChange(false)}
              aria-label={COPY.close[lang]}
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Shareable Invite Code Strip + Count */}
        <div className="td-toolbar">
          <div className="td-count-pill">
            <Users size={14} aria-hidden="true" />
            <span>{studentCountLabel}</span>
          </div>

          {teacherCode && (
            <div className="td-code-strip">
              <span className="td-code-label">{COPY.yourCode[lang]}:</span>
              <code className="cs-code-stamp">{teacherCode}</code>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={handleCopyCode}
              >
                {copiedCode ? (
                  <>
                    <Check size={13} aria-hidden="true" />
                    <span>{COPY.copied[lang]}</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} aria-hidden="true" />
                    <span>{COPY.copy[lang]}</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        {/* Error Banner */}
        {error && (
          <div className="cs-alert is-error" role="alert">
            <span>{error}</span>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={onRefresh}
            >
              {COPY.retry[lang]}
            </button>
          </div>
        )}

        {/* Loading State (initial load with no students yet) */}
        {loading && students.length === 0 && (
          <div className="td-empty-state" role="status">
            <RefreshCw size={22} className="cs-spin" aria-hidden="true" />
            <p className="td-empty-body">{COPY.loading[lang]}</p>
          </div>
        )}

        {/* Empty Roster */}
        {!loading && !error && students.length === 0 && (
          <div className="td-empty-state">
            <Users size={26} className="td-empty-icon" aria-hidden="true" />
            <h4 className="td-empty-title">{COPY.emptyTitle[lang]}</h4>
            <p className="td-empty-body">{COPY.emptyBody[lang]}</p>
          </div>
        )}

        {/* Student Roster */}
        {students.length > 0 && (
          <div className="td-roster">
            {students.map((student) => {
              const isExpanded = Boolean(expandedIds[student.studentId]);
              const showAllChapters = Boolean(
                showAllChaptersIds[student.studentId]
              );

              const totalStoryChallenges = student.chapterBreakdown.reduce(
                (acc, ch) => acc + ch.totalChallenges,
                0
              );
              const completedStoryChallenges = student.chapterBreakdown.reduce(
                (acc, ch) => acc + ch.completedChallenges,
                0
              );
              const overallPercent =
                totalStoryChallenges > 0
                  ? Math.round(
                      (completedStoryChallenges / totalStoryChallenges) * 100
                    )
                  : 0;

              const activeChapters = student.chapterBreakdown.filter(
                (ch) =>
                  ch.completedChallenges > 0 ||
                  ch.chapterId === student.currentChapter
              );
              const visibleChapters =
                showAllChapters || activeChapters.length === 0
                  ? student.chapterBreakdown
                  : activeChapters;

              const streakDisplay =
                student.dailyStreak > 0
                  ? `${student.dailyStreak} d`
                  : String(student.streak);

              return (
                <article key={student.studentId} className="td-student-card">
                  {/* Top Identity Row */}
                  <div className="td-student-top">
                    <div className="td-student-id">
                      <h4 className="td-student-name">{student.displayName}</h4>
                      <span className="cs-badge is-chapter">
                        {COPY.chapterShort[lang]} {student.currentChapter}
                      </span>
                    </div>
                    <span className="td-last-active">
                      <Clock size={12} aria-hidden="true" />
                      <span>{formatRelativeTime(student.updatedAt, lang)}</span>
                    </span>
                  </div>

                  {/* Key Metrics Grid */}
                  <div className="td-metrics-grid">
                    <div className="td-metric">
                      <span className="td-metric-label">
                        <Sparkles size={12} aria-hidden="true" />
                        {COPY.statXp[lang]}
                      </span>
                      <span className="td-metric-value">
                        {student.xp.toLocaleString()}
                      </span>
                    </div>

                    <div className="td-metric">
                      <span className="td-metric-label">
                        <Flame size={12} aria-hidden="true" />
                        {COPY.statStreak[lang]}
                      </span>
                      <span className="td-metric-value">{streakDisplay}</span>
                    </div>

                    <div className="td-metric">
                      <span className="td-metric-label">
                        <BookOpen size={12} aria-hidden="true" />
                        {COPY.statChallenges[lang]}
                      </span>
                      <span className="td-metric-value">
                        {student.completedCount}
                      </span>
                    </div>

                    <div className="td-metric">
                      <span className="td-metric-label">
                        <Image size={12} aria-hidden="true" />
                        {COPY.statVisual[lang]}
                      </span>
                      <span className="td-metric-value">
                        {student.masteredVisualCount}
                      </span>
                    </div>

                    <div
                      className={`td-metric${
                        student.dueSrsCount > 0 ? ' is-attention' : ''
                      }`}
                    >
                      <span className="td-metric-label">
                        <Clock size={12} aria-hidden="true" />
                        {COPY.statDueSrs[lang]}
                      </span>
                      <span className="td-metric-value">
                        {student.dueSrsCount}
                      </span>
                    </div>
                  </div>

                  {/* Overall Chapter Progress Bar + Expand Toggle */}
                  <div className="td-progress-summary">
                    <div className="td-progress-bar-wrap">
                      <div className="td-progress-meta">
                        <span>{COPY.overallStory[lang]}</span>
                        <span className="td-progress-nums">
                          {completedStoryChallenges} / {totalStoryChallenges} (
                          {overallPercent}%)
                        </span>
                      </div>
                      <div
                        className="td-progress-track"
                        role="progressbar"
                        aria-valuenow={overallPercent}
                        aria-valuemin={0}
                        aria-valuemax={100}
                      >
                        <div
                          className="td-progress-fill"
                          style={{ width: `${overallPercent}%` }}
                        />
                      </div>
                    </div>

                    <button
                      type="button"
                      className="btn btn-secondary btn-sm td-expand-btn"
                      aria-expanded={isExpanded}
                      onClick={() => toggleExpanded(student.studentId)}
                    >
                      <span>
                        {isExpanded
                          ? COPY.hideBreakdown[lang]
                          : COPY.showBreakdown[lang]}
                      </span>
                      {isExpanded ? (
                        <ChevronUp size={14} aria-hidden="true" />
                      ) : (
                        <ChevronDown size={14} aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  {/* Expandable Per-Chapter Breakdown */}
                  {isExpanded && (
                    <div className="td-breakdown">
                      <div className="td-breakdown-top">
                        <div className="td-extra-stats">
                          <span className="td-extra-chip">
                            <Award size={12} aria-hidden="true" />
                            {COPY.statStamps[lang]}: {student.stampsCount}
                          </span>
                          <span className="td-extra-chip">
                            <Flame size={12} aria-hidden="true" />
                            {COPY.statBestStreak[lang]}:{' '}
                            {student.bestDailyStreak > 0
                              ? `${student.bestDailyStreak} d`
                              : student.bestStreak}
                          </span>
                        </div>

                        {activeChapters.length > 0 &&
                          activeChapters.length <
                            student.chapterBreakdown.length && (
                            <div
                              className="td-filter-seg"
                              role="group"
                              aria-label={COPY.showBreakdown[lang]}
                            >
                              <button
                                type="button"
                                className={`td-filter-btn${
                                  !showAllChapters ? ' is-active' : ''
                                }`}
                                onClick={() =>
                                  toggleAllChapters(student.studentId, false)
                                }
                              >
                                {COPY.filterActive[lang]} (
                                {activeChapters.length})
                              </button>
                              <button
                                type="button"
                                className={`td-filter-btn${
                                  showAllChapters ? ' is-active' : ''
                                }`}
                                onClick={() =>
                                  toggleAllChapters(student.studentId, true)
                                }
                              >
                                {COPY.filterAll[lang]}
                              </button>
                            </div>
                          )}
                      </div>

                      <div className="td-chapters-grid">
                        {visibleChapters.map((ch) => {
                          const meta = ALL_CHAPTERS_MAP[ch.chapterId];
                          const isCurrent =
                            ch.chapterId === student.currentChapter;
                          const isDone =
                            ch.totalChallenges > 0 &&
                            ch.completedChallenges >= ch.totalChallenges;

                          return (
                            <div
                              key={ch.chapterId}
                              className={`td-chapter-item${
                                isCurrent ? ' is-current' : ''
                              }${isDone ? ' is-complete' : ''}`}
                            >
                              <div className="td-chapter-head">
                                <span className="td-chapter-label">
                                  <strong>
                                    {COPY.chapterShort[lang]} {ch.chapterId}
                                  </strong>
                                  {meta ? ` · ${meta.title[lang]}` : ''}
                                </span>
                                <span className="td-chapter-count">
                                  {isCurrent && (
                                    <span className="td-current-tag">
                                      {COPY.inClassTag[lang]}
                                    </span>
                                  )}
                                  {ch.completedChallenges}/{ch.totalChallenges}
                                </span>
                              </div>
                              <div className="td-progress-track is-thin">
                                <div
                                  className={`td-progress-fill${
                                    isDone ? ' is-complete' : ''
                                  }`}
                                  style={{ width: `${ch.completedPercent}%` }}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </ResponsiveOverlay>
  );
};
