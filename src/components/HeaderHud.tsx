import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import { Popover } from '@base-ui/react/popover';
import NumberFlow from '@number-flow/react';
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  Flame,
  Gauge,
  Image as ImageIcon,
  Map as MapIcon,
  Plane,
  Search,
  Settings,
  Sparkles,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import type {
  AppMode,
  ChapterId,
  Lang,
  ScriptLevel,
  UiStyle,
} from '../types/game';
import { UI_TEXT, t } from '../i18n/ui';
import { getSpeechState, subscribeSpeechState } from '../utils/speech';

export interface HeaderHudProps {
  mode: AppMode;
  onModeChange: (mode: AppMode) => void;
  activeChapter: ChapterId;
  currentChapter: ChapterId;
  onSelectChapter: (chapter: ChapterId) => void;
  onOpenChapterMap: () => void;
  onOpenCommandPalette: () => void;
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  scriptLevel: ScriptLevel;
  onScriptChange: (level: ScriptLevel) => void;
  uiStyle: UiStyle;
  onUiStyleChange: (style: UiStyle) => void;
  audioEnabled: boolean;
  onToggleAudio: () => void;
  slowAudio: boolean;
  onToggleSlow: () => void;
  xp: number;
  dueSrsCount: number;
  dailyStreak?: number;
  studiedToday?: boolean;
}

const SCRIPT_OPTIONS: {
  value: ScriptLevel;
  glyph: string;
  labelKey: 'scriptRomaji' | 'scriptKana' | 'scriptFurigana' | 'scriptKanji';
}[] = [
  { value: 'romaji', glyph: 'Aa', labelKey: 'scriptRomaji' },
  { value: 'kana', glyph: 'あ', labelKey: 'scriptKana' },
  { value: 'furigana', glyph: '漢', labelKey: 'scriptFurigana' },
  { value: 'kanji', glyph: '語', labelKey: 'scriptKanji' },
];

const UI_STYLE_OPTIONS: {
  value: UiStyle;
  labelKey: 'uiStyleWoodblock' | 'uiStyleKeycap';
  pxBadge: string;
}[] = [
  { value: 'woodblock', labelKey: 'uiStyleWoodblock', pxBadge: '0px' },
  { value: 'keycap', labelKey: 'uiStyleKeycap', pxBadge: '6px' },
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

export const HeaderHud: React.FC<HeaderHudProps> = ({
  mode,
  onModeChange,
  activeChapter,
  currentChapter,
  onSelectChapter,
  onOpenChapterMap,
  onOpenCommandPalette,
  lang,
  onLangChange,
  scriptLevel,
  onScriptChange,
  uiStyle,
  onUiStyleChange,
  audioEnabled,
  onToggleAudio,
  slowAudio,
  onToggleSlow,
  xp,
  dueSrsCount,
  dailyStreak = 0,
  studiedToday = false,
}) => {
  const [scriptMenuOpen, setScriptMenuOpen] = useState(false);

  const navRef = useRef<HTMLElement | null>(null);
  const navBtnRefs = useRef<Record<AppMode, HTMLButtonElement | null>>({
    story: null,
    visual: null,
    travel: null,
    arcade: null,
    notebook: null,
  });
  const hasMeasuredNavRef = useRef(false);
  const prevModeRef = useRef<AppMode>(mode);

  const [navIndicator, setNavIndicator] = useState<{
    left: number;
    width: number;
    ready: boolean;
    animated: boolean;
  }>({ left: 0, width: 0, ready: false, animated: false });

  const speechState = useSyncExternalStore(
    subscribeSpeechState,
    getSpeechState,
    getSpeechState
  );

  const measureNavIndicator = useCallback(
    (targetMode: AppMode, allowAnimate: boolean) => {
      const navEl = navRef.current;
      const activeBtn = navBtnRefs.current[targetMode];
      if (!navEl || !activeBtn) return;

      const navRect = navEl.getBoundingClientRect();
      const btnRect = activeBtn.getBoundingClientRect();
      if (btnRect.width <= 0) return;

      const scaleX =
        navEl.offsetWidth > 0 && navRect.width > 0
          ? navRect.width / navEl.offsetWidth
          : 1;
      const left = Number(
        ((btnRect.left - navRect.left) / scaleX - navEl.clientLeft).toFixed(2)
      );
      const width = Number((btnRect.width / scaleX).toFixed(2));

      const nextAnimated =
        allowAnimate && hasMeasuredNavRef.current && !prefersReducedMotion();
      hasMeasuredNavRef.current = true;

      setNavIndicator((prev) => {
        if (
          prev.ready &&
          Math.abs(prev.left - left) < 0.25 &&
          Math.abs(prev.width - width) < 0.25
        ) {
          return prev;
        }
        return {
          left,
          width,
          ready: true,
          animated: nextAnimated,
        };
      });
    },
    []
  );

  useLayoutEffect(() => {
    const modeChanged = prevModeRef.current !== mode;
    prevModeRef.current = mode;
    measureNavIndicator(mode, modeChanged);
    const frameId = window.requestAnimationFrame(() => {
      measureNavIndicator(prevModeRef.current, false);
    });
    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, [mode, activeChapter, lang, dueSrsCount, uiStyle, measureNavIndicator]);

  useEffect(() => {
    const navEl = navRef.current;
    if (!navEl) return;

    let cancelled = false;
    const handleRelayout = () => {
      if (!cancelled) {
        measureNavIndicator(prevModeRef.current, false);
      }
    };

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(handleRelayout);
      observer.observe(navEl);
      for (const btn of Object.values(navBtnRefs.current)) {
        if (btn) observer.observe(btn);
      }
    }

    window.addEventListener('resize', handleRelayout);

    const fontSet = document.fonts;
    if (fontSet && typeof fontSet.ready?.then === 'function') {
      void fontSet.ready.then(handleRelayout);
    }

    return () => {
      cancelled = true;
      observer?.disconnect();
      window.removeEventListener('resize', handleRelayout);
    };
  }, [measureNavIndicator]);

  const activeScriptOption =
    SCRIPT_OPTIONS.find((opt) => opt.value === scriptLevel) ??
    SCRIPT_OPTIONS[2];

  const audioEngineBase =
    speechState.audioEngine === 'neural'
      ? t(UI_TEXT.audioEngineNeural, lang)
      : speechState.audioEngine === 'webspeech' &&
          !speechState.hasJapaneseWebSpeechVoice
        ? t(UI_TEXT.audioEngineNoJaVoice, lang)
        : speechState.audioEngine === 'webspeech'
          ? t(UI_TEXT.audioEngineWebSpeech, lang)
          : null;

  const audioEngineHint = audioEngineBase
    ? speechState.isSpeaking
      ? `${audioEngineBase} (${t(UI_TEXT.audioPlaying, lang)})`
      : speechState.audioContextState &&
          speechState.audioContextState !== 'running' &&
          !speechState.lastError &&
          !speechState.autoplayBlocked
        ? `${audioEngineBase} (${speechState.audioContextState})`
        : audioEngineBase
    : null;

  const audioDiagnostic = speechState.lastError
    ? `${t(UI_TEXT.audioErrorPrefix, lang)}: ${speechState.lastError}`
    : speechState.autoplayBlocked
      ? t(UI_TEXT.audioAutoplayBlocked, lang)
      : null;

  const audioTooltip = audioEnabled
    ? [t(UI_TEXT.audioOn, lang), audioEngineHint, audioDiagnostic]
        .filter(Boolean)
        .join(' · ')
    : t(UI_TEXT.audioOff, lang);

  const chPrefix = lang === 'es' ? 'Cap.' : 'Ch.';
  const chapterPillTitle = `${t(UI_TEXT.chapterMapTitle, lang)} · ${t(UI_TEXT.currentClassBadge, lang)} ${currentChapter}`;
  const prevChapterLabel =
    activeChapter > 1
      ? `${t(UI_TEXT.prevChapter, lang)} (${chPrefix} ${activeChapter - 1})`
      : t(UI_TEXT.prevChapter, lang);
  const nextChapterLabel =
    activeChapter < 25
      ? `${t(UI_TEXT.nextChapter, lang)} (${chPrefix} ${activeChapter + 1})`
      : t(UI_TEXT.nextChapter, lang);

  const indicatorStyle: React.CSSProperties = navIndicator.ready
    ? {
        transform: `translateX(${navIndicator.left}px)`,
        width: `${navIndicator.width}px`,
        opacity: 1,
        ...(navIndicator.animated ? {} : { transition: 'none' }),
      }
    : { opacity: 0, transition: 'none' };

  return (
    <header className="hud-header">
      <div className="hud-inner">
        <div className="brand-group">
          <div className="brand-hanko" aria-hidden="true">
            待
          </div>
          <h1 className="brand-title">
            <span>まった</span>
            <span className="brand-romaji">Matta</span>
          </h1>
          {mode !== 'travel' && (
            <div
              className="hud-chapter-group"
              role="group"
              aria-label={t(UI_TEXT.ariaChapterSwitch, lang)}
            >
              <button
                id="btn-chapter-prev"
                type="button"
                className="hud-chapter-arrow"
                disabled={activeChapter <= 1}
                aria-label={prevChapterLabel}
                title={prevChapterLabel}
                onClick={() =>
                  onSelectChapter(Math.max(1, activeChapter - 1) as ChapterId)
                }
              >
                <ChevronLeft size={13} aria-hidden="true" />
              </button>
              <button
                id="btn-chapter-map"
                type="button"
                className="hud-chapter-btn"
                aria-label={t(UI_TEXT.ariaChapterMap, lang)}
                title={chapterPillTitle}
                onClick={onOpenChapterMap}
              >
                <MapIcon
                  size={13}
                  aria-hidden="true"
                  className="hud-chapter-icon"
                />
                <span>
                  {chPrefix} {activeChapter}
                </span>
                <ChevronDown
                  size={12}
                  aria-hidden="true"
                  className="hud-chapter-chevron"
                />
              </button>
              <button
                id="btn-chapter-next"
                type="button"
                className="hud-chapter-arrow"
                disabled={activeChapter >= 25}
                aria-label={nextChapterLabel}
                title={nextChapterLabel}
                onClick={() =>
                  onSelectChapter(Math.min(25, activeChapter + 1) as ChapterId)
                }
              >
                <ChevronRight size={13} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        <nav
          ref={navRef}
          className="hud-nav"
          aria-label={t(UI_TEXT.ariaPrimaryNav, lang)}
        >
          <span
            className="hud-nav-indicator"
            aria-hidden="true"
            data-ready={navIndicator.ready ? 'true' : undefined}
            style={indicatorStyle}
          />
          <button
            ref={(el) => {
              navBtnRefs.current.story = el;
            }}
            id="nav-story"
            type="button"
            className={`hud-nav-btn ${mode === 'story' ? 'is-active' : ''}`}
            aria-current={mode === 'story' ? 'page' : undefined}
            onClick={() => onModeChange('story')}
          >
            <Compass size={14} aria-hidden="true" />
            <span>{t(UI_TEXT.navStory, lang)}</span>
          </button>
          <button
            ref={(el) => {
              navBtnRefs.current.visual = el;
            }}
            id="nav-visual"
            type="button"
            className={`hud-nav-btn ${mode === 'visual' ? 'is-active' : ''}`}
            aria-current={mode === 'visual' ? 'page' : undefined}
            onClick={() => onModeChange('visual')}
          >
            <ImageIcon size={14} aria-hidden="true" />
            <span className="hud-nav-label-full">
              {t(UI_TEXT.navVisual, lang)}
            </span>
            <span className="hud-nav-label-compact" aria-hidden="true">
              Visual
            </span>
          </button>
          <button
            ref={(el) => {
              navBtnRefs.current.travel = el;
            }}
            id="nav-travel"
            type="button"
            className={`hud-nav-btn ${mode === 'travel' ? 'is-active' : ''}`}
            aria-current={mode === 'travel' ? 'page' : undefined}
            onClick={() => onModeChange('travel')}
          >
            <Plane size={14} aria-hidden="true" />
            <span>{t(UI_TEXT.navTravel, lang)}</span>
          </button>
          <button
            ref={(el) => {
              navBtnRefs.current.arcade = el;
            }}
            id="nav-arcade"
            type="button"
            className={`hud-nav-btn ${mode === 'arcade' ? 'is-active' : ''}`}
            aria-current={mode === 'arcade' ? 'page' : undefined}
            onClick={() => onModeChange('arcade')}
          >
            <Zap size={14} aria-hidden="true" />
            <span>{lang === 'es' ? 'Repaso' : 'Review'}</span>
          </button>
          <button
            ref={(el) => {
              navBtnRefs.current.notebook = el;
            }}
            id="nav-notebook"
            type="button"
            className={`hud-nav-btn ${mode === 'notebook' ? 'is-active' : ''}`}
            aria-current={mode === 'notebook' ? 'page' : undefined}
            onClick={() => onModeChange('notebook')}
          >
            <BookOpen size={14} aria-hidden="true" />
            <span>{lang === 'es' ? 'Cuaderno' : 'Notebook'}</span>
            {dueSrsCount > 0 && (
              <span
                className="hud-badge-count"
                aria-label={
                  lang === 'es'
                    ? `${dueSrsCount} ${dueSrsCount === 1 ? 'tarjeta pendiente' : 'tarjetas pendientes'}`
                    : `${dueSrsCount} ${t(UI_TEXT.srsDueNow, lang)}`
                }
              >
                {dueSrsCount}
              </span>
            )}
          </button>
        </nav>

        <div className="hud-controls hud-controls-row">
          <button
            id="btn-open-cmdk"
            type="button"
            className="cmdk-trigger-btn"
            aria-label={t(UI_TEXT.ariaSearchOpen, lang)}
            aria-keyshortcuts="Meta+K Control+K"
            title={`${t(UI_TEXT.cmdkTitle, lang)} (⌘K / Ctrl+K)`}
            onClick={onOpenCommandPalette}
          >
            <Search size={13} aria-hidden="true" className="cmdk-trigger-icon" />
            <span className="cmdk-trigger-label">
              {t(UI_TEXT.searchButton, lang)}
            </span>
            <kbd className="cmdk-kbd" aria-hidden="true">
              ⌘K
            </kbd>
          </button>

          <div className="hud-popover-wrap">
            <Popover.Root
              open={scriptMenuOpen}
              onOpenChange={(nextOpen) => setScriptMenuOpen(nextOpen)}
            >
              <Popover.Trigger
                id="btn-script-menu"
                type="button"
                className={`hud-script-trigger ${scriptMenuOpen ? 'is-open' : ''}`}
                aria-label={t(UI_TEXT.ariaScriptSelector, lang)}
              >
                <span className="hud-script-glyph" aria-hidden="true">
                  あ
                </span>
                <span className="hud-script-current">
                  {t(UI_TEXT[activeScriptOption.labelKey], lang)}
                </span>
                <Settings
                  size={15}
                  aria-hidden="true"
                  className="hud-mobile-settings-icon"
                />
                <span className="hud-mobile-lang-tag" aria-hidden="true">
                  {lang.toUpperCase()}
                </span>
                {audioEnabled && slowAudio && (
                  <span className="hud-speed-dot" aria-hidden="true">
                    0.75×
                  </span>
                )}
                <ChevronDown
                  size={13}
                  aria-hidden="true"
                  className={`hud-popover-chevron ${scriptMenuOpen ? 'is-open' : ''}`}
                />
              </Popover.Trigger>

              <Popover.Portal>
                <Popover.Positioner
                  side="bottom"
                  sideOffset={8}
                  align="end"
                  collisionPadding={12}
                  className="base-popover-positioner"
                  style={{ zIndex: 55 }}
                >
                  <Popover.Popup
                    id="hud-script-popover"
                    className="script-popover base-popover-popup"
                  >
                    <div className="hud-popover-section hud-popover-mobile-only">
                      <div className="hud-popover-speed-row">
                        <span className="hud-popover-label">
                          {t(UI_TEXT.langLabel, lang)}
                        </span>
                        <div
                          className="segmented-control hud-popover-lang-pill"
                          role="group"
                          aria-label={t(UI_TEXT.ariaLangSelector, lang)}
                        >
                          <button
                            id="popover-lang-en"
                            type="button"
                            aria-pressed={lang === 'en'}
                            className={`segmented-btn is-lang ${lang === 'en' ? 'is-active' : ''}`}
                            onClick={() => onLangChange('en')}
                          >
                            EN
                          </button>
                          <button
                            id="popover-lang-es"
                            type="button"
                            aria-pressed={lang === 'es'}
                            className={`segmented-btn is-lang ${lang === 'es' ? 'is-active' : ''}`}
                            onClick={() => onLangChange('es')}
                          >
                            ES
                          </button>
                        </div>
                      </div>
                      <div className="hud-popover-speed-row">
                        <span className="hud-popover-label">
                          {t(UI_TEXT.ariaProgress, lang)}
                        </span>
                        <span className="xp-pill hud-popover-xp-pill">
                          <Sparkles size={12} aria-hidden="true" />
                          <span className="xp-pill-value">
                            <NumberFlow value={xp} suffix=" XP" />
                          </span>
                        </span>
                      </div>
                    </div>

                    <div className="hud-popover-section hud-popover-script-section">
                      <Popover.Title
                        className="hud-popover-label"
                        style={{ margin: 0 }}
                      >
                        {t(UI_TEXT.scriptLabel, lang)}
                      </Popover.Title>
                      <div
                        className="hud-script-grid"
                        role="group"
                        aria-label={t(UI_TEXT.ariaScriptSelector, lang)}
                      >
                        {SCRIPT_OPTIONS.map((opt) => {
                          const active = scriptLevel === opt.value;
                          return (
                            <button
                              key={opt.value}
                              id={`script-${opt.value}`}
                              type="button"
                              aria-pressed={active}
                              className={`hud-script-option ${active ? 'is-active' : ''}`}
                              onClick={() => {
                                onScriptChange(opt.value);
                                setScriptMenuOpen(false);
                              }}
                            >
                              <span
                                className="hud-script-opt-glyph"
                                aria-hidden="true"
                              >
                                {opt.glyph}
                              </span>
                              <span className="hud-script-opt-label">
                                {t(UI_TEXT[opt.labelKey], lang)}
                              </span>
                              {active && (
                                <Check
                                  size={12}
                                  aria-hidden="true"
                                  className="hud-script-opt-check"
                                />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {audioEnabled && (
                      <div className="hud-popover-section hud-popover-divider">
                        <div className="hud-popover-speed-row">
                          <span className="hud-popover-speed-title">
                            <Gauge size={13} aria-hidden="true" />
                            {t(UI_TEXT.voiceSpeedLabel, lang)}
                          </span>
                          <button
                            id="toggle-speed"
                            type="button"
                            aria-pressed={slowAudio}
                            aria-label={t(UI_TEXT.ariaToggleSpeed, lang)}
                            className={`hud-speed-toggle ${slowAudio ? 'is-slow' : ''}`}
                            onClick={onToggleSlow}
                          >
                            {slowAudio
                              ? t(UI_TEXT.speedSlow, lang)
                              : t(UI_TEXT.speedNormal, lang)}
                          </button>
                        </div>
                      </div>
                    )}

                    <div className="hud-popover-section hud-popover-divider">
                      <span className="hud-popover-label">
                        {t(UI_TEXT.uiStyleLabel, lang)}
                      </span>
                      <div
                        className="hud-style-grid"
                        role="group"
                        aria-label={t(UI_TEXT.ariaUiStyleSelector, lang)}
                      >
                        {UI_STYLE_OPTIONS.map((opt) => {
                          const active = uiStyle === opt.value;
                          return (
                            <button
                              key={opt.value}
                              id={`ui-style-${opt.value}`}
                              type="button"
                              aria-pressed={active}
                              className={`hud-style-option ${active ? 'is-active' : ''}`}
                              onClick={() => onUiStyleChange(opt.value)}
                            >
                              <span
                                className={`hud-style-swatch is-${opt.value}`}
                                aria-hidden="true"
                              />
                              <span className="hud-style-opt-copy">
                                <span className="hud-style-opt-label">
                                  {t(UI_TEXT[opt.labelKey], lang)}
                                </span>
                                <span className="hud-style-opt-px">
                                  {opt.pxBadge}
                                </span>
                              </span>
                              {active && (
                                <Check
                                  size={12}
                                  aria-hidden="true"
                                  className="hud-script-opt-check"
                                />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="hud-popover-section hud-popover-divider">
                      <div
                        id="hud-popover-daily-streak"
                        className="hud-popover-streak-row"
                      >
                        <span className="hud-popover-streak-title">
                          <Flame
                            size={13}
                            aria-hidden="true"
                            className={`hud-popover-streak-icon ${studiedToday ? 'is-active' : ''}`}
                          />
                          <span>
                            {t(UI_TEXT.dailyStreakHudLabel, lang)}:{' '}
                            <strong className="hud-popover-streak-value">
                              {dailyStreak}{' '}
                              {dailyStreak === 1
                                ? t(UI_TEXT.dailyStreakDaySingular, lang)
                                : t(UI_TEXT.dailyStreakDayPlural, lang)}
                            </strong>
                          </span>
                        </span>
                      </div>
                    </div>
                  </Popover.Popup>
                </Popover.Positioner>
              </Popover.Portal>
            </Popover.Root>
          </div>

          <div
            className="segmented-control hud-lang-pill"
            role="group"
            aria-label={t(UI_TEXT.ariaLangSelector, lang)}
          >
            <button
              id="lang-en"
              type="button"
              aria-pressed={lang === 'en'}
              className={`segmented-btn is-lang ${lang === 'en' ? 'is-active' : ''}`}
              onClick={() => onLangChange('en')}
            >
              EN
            </button>
            <button
              id="lang-es"
              type="button"
              aria-pressed={lang === 'es'}
              className={`segmented-btn is-lang ${lang === 'es' ? 'is-active' : ''}`}
              onClick={() => onLangChange('es')}
            >
              ES
            </button>
          </div>

          <button
            id="toggle-audio"
            type="button"
            aria-pressed={audioEnabled}
            aria-label={t(UI_TEXT.ariaToggleAudio, lang)}
            title={audioTooltip}
            data-audio-engine={speechState.audioEngine}
            data-audio-context-state={speechState.audioContextState ?? 'idle'}
            data-audio-error={speechState.lastError ?? undefined}
            className={`icon-pill-btn hud-audio-btn ${audioEnabled ? 'is-on' : ''} ${
              audioEnabled && speechState.isSpeaking ? 'is-speaking' : ''
            }`}
            onClick={onToggleAudio}
          >
            {audioEnabled ? (
              <Volume2 size={14} aria-hidden="true" />
            ) : (
              <VolumeX size={14} aria-hidden="true" />
            )}
          </button>

          <div
            className="xp-pill"
            aria-label={`${xp} XP`}
            title={t(UI_TEXT.ariaProgress, lang)}
          >
            <Sparkles size={12} aria-hidden="true" />
            <span className="xp-pill-value">
              <NumberFlow value={xp} suffix=" XP" />
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

