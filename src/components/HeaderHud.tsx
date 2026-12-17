import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import {
  BookOpen,
  Check,
  ChevronDown,
  Compass,
  Gauge,
  Image as ImageIcon,
  Map as MapIcon,
  Sparkles,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import type { AppMode, ChapterId, Lang, ScriptLevel } from '../types/game';
import { UI_TEXT, t } from '../i18n/ui';
import { getSpeechState, subscribeSpeechState } from '../utils/speech';

interface HeaderHudProps {
  mode: AppMode;
  onModeChange: (mode: AppMode) => void;
  activeChapter: ChapterId;
  currentChapter: ChapterId;
  onOpenChapterMap: () => void;
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  scriptLevel: ScriptLevel;
  onScriptChange: (level: ScriptLevel) => void;
  audioEnabled: boolean;
  onToggleAudio: () => void;
  slowAudio: boolean;
  onToggleSlow: () => void;
  xp: number;
  dueSrsCount: number;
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

export const HeaderHud: React.FC<HeaderHudProps> = ({
  mode,
  onModeChange,
  activeChapter,
  currentChapter,
  onOpenChapterMap,
  lang,
  onLangChange,
  scriptLevel,
  onScriptChange,
  audioEnabled,
  onToggleAudio,
  slowAudio,
  onToggleSlow,
  xp,
  dueSrsCount,
}) => {
  const [scriptMenuOpen, setScriptMenuOpen] = useState(false);
  const popoverWrapRef = useRef<HTMLDivElement | null>(null);
  const triggerBtnRef = useRef<HTMLButtonElement | null>(null);

  const speechState = useSyncExternalStore(
    subscribeSpeechState,
    getSpeechState,
    getSpeechState
  );

  useEffect(() => {
    if (!scriptMenuOpen) return;

    const handlePointerDown = (e: MouseEvent) => {
      if (
        popoverWrapRef.current &&
        !popoverWrapRef.current.contains(e.target as Node)
      ) {
        setScriptMenuOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setScriptMenuOpen(false);
        triggerBtnRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [scriptMenuOpen]);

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
          <button
            id="btn-chapter-map"
            type="button"
            className="hud-chapter-btn"
            aria-label={t(UI_TEXT.ariaChapterMap, lang)}
            title={chapterPillTitle}
            onClick={onOpenChapterMap}
          >
            <MapIcon size={13} aria-hidden="true" className="hud-chapter-icon" />
            <span>
              {chPrefix} {activeChapter}
            </span>
          </button>
        </div>

        <nav className="hud-nav" aria-label={t(UI_TEXT.ariaPrimaryNav, lang)}>
          <button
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
                aria-label={`${dueSrsCount} ${t(UI_TEXT.srsDueNow, lang)}`}
              >
                {dueSrsCount}
              </span>
            )}
          </button>
        </nav>

        <div className="hud-controls hud-controls-row">
          <div className="hud-popover-wrap" ref={popoverWrapRef}>
            <button
              ref={triggerBtnRef}
              id="btn-script-menu"
              type="button"
              className={`hud-script-trigger ${scriptMenuOpen ? 'is-open' : ''}`}
              aria-expanded={scriptMenuOpen}
              aria-haspopup="true"
              aria-controls="hud-script-popover"
              aria-label={t(UI_TEXT.ariaScriptSelector, lang)}
              onClick={() => setScriptMenuOpen((prev) => !prev)}
            >
              <span className="hud-script-glyph" aria-hidden="true">
                あ
              </span>
              <span className="hud-script-current">
                {t(UI_TEXT[activeScriptOption.labelKey], lang)}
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
            </button>

            <div
              id="hud-script-popover"
              className={`hud-popover-panel ${scriptMenuOpen ? 'is-open' : ''}`}
              hidden={!scriptMenuOpen}
            >
              <div className="hud-popover-section">
                <span className="hud-popover-label">
                  {t(UI_TEXT.scriptLabel, lang)}
                </span>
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
                        <span className="hud-script-opt-glyph" aria-hidden="true">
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
                      {t(UI_TEXT.ariaToggleSpeed, lang)}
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
            </div>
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
            <span>{xp} XP</span>
          </div>
        </div>
      </div>
    </header>
  );
};
