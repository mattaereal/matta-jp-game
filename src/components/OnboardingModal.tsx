import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Compass,
  Image as ImageIcon,
  Plane,
  X,
} from 'lucide-react';
import type { ChapterId, Lang, ScriptLevel } from '../types/game';
import { ALL_CHAPTERS_LIST, getChapterModule } from '../data/chapters';
import { UI_TEXT, t } from '../i18n/ui';
import { ResponsiveOverlay } from './ResponsiveOverlay';
import { RichTextJp } from './RichTextJp';
import { formatGrammarTag } from '../utils/jpText';

export interface OnboardingModalProps {
  open: boolean;
  lang: Lang;
  scriptLevel: ScriptLevel;
  onLangChange: (lang: Lang) => void;
  onStartChapter: (chapter: ChapterId) => void;
  onGoTravel: () => void;
  onGoVisual: () => void;
  onGoScratch: () => void;
  onDismiss: () => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({
  open,
  lang,
  scriptLevel,
  onLangChange,
  onStartChapter,
  onGoTravel,
  onGoVisual,
  onGoScratch,
  onDismiss,
}) => {
  const [selectedChapter, setSelectedChapter] = useState<ChapterId>(1);
  const selectedModule = getChapterModule(selectedChapter);
  const chPrefix = lang === 'es' ? 'Cap.' : 'Ch.';

  return (
    <ResponsiveOverlay
      open={open}
      onOpenChange={(next) => {
        if (!next) onDismiss();
      }}
      title={t(UI_TEXT.onboardingTitle, lang)}
      description={t(UI_TEXT.onboardingSubtitle, lang)}
      panelClassName="onboarding-panel"
      hideDefaultHeader
      closeLabel={t(UI_TEXT.closeLabel, lang)}
    >
      {/* Top Bar: Matta Hanko + Greeting + ES|EN Toggle + Close */}
      <div className="onboarding-header">
        <div className="onboarding-header-top">
          <div className="onboarding-brand-head">
            <div className="brand-hanko onboarding-hanko" aria-hidden="true">
              待
            </div>
            <h2 className="onboarding-title" aria-hidden="true">
              {t(UI_TEXT.onboardingTitle, lang)}
            </h2>
          </div>

          <div className="onboarding-header-actions">
            <div
              className="segmented-control segmented-compact onboarding-lang-toggle"
              role="group"
              aria-label={t(UI_TEXT.ariaLangSelector, lang)}
            >
              <button
                id="onboarding-lang-es"
                type="button"
                aria-pressed={lang === 'es'}
                className={`segmented-btn is-lang ${lang === 'es' ? 'is-active' : ''}`}
                onClick={() => onLangChange('es')}
              >
                ES
              </button>
              <button
                id="onboarding-lang-en"
                type="button"
                aria-pressed={lang === 'en'}
                className={`segmented-btn is-lang ${lang === 'en' ? 'is-active' : ''}`}
                onClick={() => onLangChange('en')}
              >
                EN
              </button>
            </div>

            <button
              id="btn-onboarding-close"
              type="button"
              className="responsive-overlay-close"
              aria-label={t(UI_TEXT.closeLabel, lang)}
              onClick={onDismiss}
            >
              <X size={17} aria-hidden="true" />
            </button>
          </div>
        </div>

        <p className="onboarding-subtitle" aria-hidden="true">
          {t(UI_TEXT.onboardingSubtitle, lang)}
        </p>
      </div>

      {/* Path 1: Studying Minna no Nihongo I */}
      <section className="onboarding-primary-card">
        <div className="onboarding-section-kicker">
          <BookOpen size={15} aria-hidden="true" />
          <h3 className="onboarding-section-heading">
            {t(UI_TEXT.onboardingChapterHeading, lang)}
          </h3>
        </div>

        <div
          className="onboarding-chapter-grid"
          role="group"
          aria-label={t(UI_TEXT.ariaOnboardingChapters, lang)}
        >
          {ALL_CHAPTERS_LIST.map((ch) => {
            const isSelected = ch.id === selectedChapter;
            return (
              <button
                key={ch.id}
                id={`onboarding-chapter-${ch.id}`}
                type="button"
                aria-pressed={isSelected}
                aria-label={`${chPrefix} ${ch.id} · ${t(ch.title, lang)}`}
                className={`onboarding-chapter-btn ${isSelected ? 'is-selected' : ''}`}
                onClick={() => setSelectedChapter(ch.id)}
              >
                {ch.id}
              </button>
            );
          })}
        </div>

        {/* Live Chapter Preview Strip */}
        <div className="onboarding-chapter-preview" aria-live="polite">
          <div className="onboarding-preview-top">
            <span className="onboarding-preview-badge">
              {chPrefix} {selectedModule.id}
            </span>
            <span className="onboarding-preview-title">
              {t(selectedModule.title, lang)}
            </span>
          </div>
          <div className="onboarding-preview-pattern">
            <RichTextJp
              text={formatGrammarTag(selectedModule.keyPattern, lang)}
              scriptLevel={scriptLevel}
            />
          </div>
          <p className="onboarding-preview-summary">
            {t(selectedModule.grammarSummary, lang)}
          </p>
        </div>

        <button
          id="btn-onboarding-start-chapter"
          type="button"
          className="btn btn-primary onboarding-start-btn"
          onClick={() => onStartChapter(selectedChapter)}
        >
          <span>
            {t(UI_TEXT.onboardingStartChapter, lang).replace(
              '{n}',
              String(selectedChapter)
            )}
          </span>
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      </section>

      <div className="onboarding-divider" aria-hidden="true" />

      {/* Path 2: Not using Minna no Nihongo / Exploring */}
      <section className="onboarding-alt-section">
        <h3 className="onboarding-alt-heading">
          {t(UI_TEXT.onboardingAltHeading, lang)}
        </h3>

        <div className="onboarding-alt-grid">
          <button
            id="btn-onboarding-go-travel"
            type="button"
            className="onboarding-alt-card is-travel"
            onClick={onGoTravel}
          >
            <span className="onboarding-alt-icon" aria-hidden="true">
              <Plane size={17} />
            </span>
            <span className="onboarding-alt-copy">
              <span className="onboarding-alt-title">
                {t(UI_TEXT.onboardingTravelTitle, lang)}
              </span>
              <span className="onboarding-alt-desc">
                {t(UI_TEXT.onboardingTravelDesc, lang)}
              </span>
            </span>
          </button>

          <button
            id="btn-onboarding-go-visual"
            type="button"
            className="onboarding-alt-card is-visual"
            onClick={onGoVisual}
          >
            <span className="onboarding-alt-icon" aria-hidden="true">
              <ImageIcon size={17} />
            </span>
            <span className="onboarding-alt-copy">
              <span className="onboarding-alt-title">
                {t(UI_TEXT.onboardingVisualTitle, lang)}
              </span>
              <span className="onboarding-alt-desc">
                {t(UI_TEXT.onboardingVisualDesc, lang)}
              </span>
            </span>
          </button>

          <button
            id="btn-onboarding-go-scratch"
            type="button"
            className="onboarding-alt-card is-scratch"
            onClick={onGoScratch}
          >
            <span className="onboarding-alt-icon" aria-hidden="true">
              <Compass size={17} />
            </span>
            <span className="onboarding-alt-copy">
              <span className="onboarding-alt-title">
                {t(UI_TEXT.onboardingScratchTitle, lang)}
              </span>
              <span className="onboarding-alt-desc">
                {t(UI_TEXT.onboardingScratchDesc, lang)}
              </span>
            </span>
          </button>
        </div>
      </section>
    </ResponsiveOverlay>
  );
};
