import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Eye,
  EyeOff,
  HelpCircle,
  RotateCcw,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import type {
  AnswerMode,
  BilingualText,
  CharacterProfile,
  GrammarChallenge,
  Lang,
  ScriptLevel,
  WordTile,
} from '../types/game';
import { UI_TEXT, t } from '../i18n/ui';
import { JpText } from './JpText';
import {
  matchesTypedAnswer,
  normalizeJapaneseInput,
  toPlainKanji,
} from '../utils/jpText';
import { resolveAssetUrl } from '../utils/assets';
import { speakJapanese } from '../utils/speech';

export interface TileBuilderProps {
  challenge: GrammarChallenge;
  lang: Lang;
  scriptLevel: ScriptLevel;
  audioEnabled: boolean;
  slowAudio: boolean;
  answerMode: AnswerMode;
  onAnswerModeChange: (mode: AnswerMode) => void;
  showTileGlosses: boolean;
  onToggleTileGlosses: () => void;
  isSavedInSrs: boolean;
  onToggleSaveSrs: (challenge: GrammarChallenge, wasMistake: boolean) => void;
  onResult: (
    challenge: GrammarChallenge,
    isCorrect: boolean,
    meta?: { goldHanko?: boolean }
  ) => void;
  onNext: () => void;
  nextLabel?: string;
  speaker?: CharacterProfile;
  hideInlineReaction?: boolean;
  usedTranslationPeek?: boolean;
  stepProgress?: {
    current: number;
    total: number;
    itemIds: string[];
    completedIds: string[];
  };
  contextBadge?: BilingualText;
  onSkip?: () => void;
}

/** Random Fisher-Yates shuffle once per mount so replays do not train spatial muscle memory */
function shuffleTiles<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function isOrderedSubsequence(pattern: string[], target: string[]): boolean {
  let pIdx = 0;
  for (let i = 0; i < target.length && pIdx < pattern.length; i++) {
    if (target[i] === pattern[pIdx]) {
      pIdx++;
    }
  }
  return pIdx === pattern.length;
}

function findTileMistakeHint(
  selectedIds: string[],
  challenge: GrammarChallenge,
  lang: Lang
): string | null {
  const hints = challenge.mistakeHints;
  if (!hints || hints.length === 0) return null;

  // Pass 1: exact pattern match
  for (const mh of hints) {
    if (
      mh.pattern &&
      mh.pattern.length === selectedIds.length &&
      mh.pattern.every((id, idx) => selectedIds[idx] === id)
    ) {
      return t(mh.message, lang);
    }
  }

  // Pass 2: ordered subsequence OR all-tiles pattern match
  for (const mh of hints) {
    if (
      mh.pattern &&
      mh.pattern.length > 0 &&
      (isOrderedSubsequence(mh.pattern, selectedIds) ||
        mh.pattern.every((id) => selectedIds.includes(id)))
    ) {
      return t(mh.message, lang);
    }
  }

  // Pass 3: triggerTileId match
  for (const mh of hints) {
    if (mh.triggerTileId && selectedIds.includes(mh.triggerTileId)) {
      return t(mh.message, lang);
    }
  }

  return null;
}

function findTypedMistakeHint(
  typedInput: string,
  challenge: GrammarChallenge,
  lang: Lang
): string | null {
  const hints = challenge.mistakeHints;
  if (!hints || hints.length === 0) return null;

  const normTyped = normalizeJapaneseInput(typedInput);
  if (!normTyped) return null;

  const isJpInput = /[\u3040-\u30ff\u4e00-\u9faf々]/.test(typedInput);
  const rawLower = typedInput.toLowerCase();
  const tileMap = new Map(challenge.tiles.map((tile) => [tile.id, tile]));

  const getPatternStrings = (pattern: string[]): string[] => {
    const tiles = pattern
      .map((id) => tileMap.get(id))
      .filter((tile): tile is WordTile => Boolean(tile));
    if (tiles.length !== pattern.length || tiles.length === 0) return [];
    const candidates = new Set<string>();
    if (isJpInput) {
      const kanji = normalizeJapaneseInput(
        tiles.map((tile) => toPlainKanji(tile.jp.ruby)).join('')
      );
      const kana = normalizeJapaneseInput(
        tiles.map((tile) => tile.jp.kana).join('')
      );
      if (kanji) candidates.add(kanji);
      if (kana) candidates.add(kana);
    } else {
      const romaji = normalizeJapaneseInput(
        tiles.map((tile) => tile.jp.romaji).join(' ')
      );
      if (romaji) candidates.add(romaji);
    }
    return Array.from(candidates);
  };

  // Pass 1: exact pattern match
  for (const mh of hints) {
    if (!mh.pattern?.length) continue;
    const candidates = getPatternStrings(mh.pattern);
    if (candidates.some((c) => normTyped === c)) {
      return t(mh.message, lang);
    }
  }

  // Pass 2: pattern substring match
  for (const mh of hints) {
    if (!mh.pattern?.length) continue;
    const candidates = getPatternStrings(mh.pattern);
    if (candidates.some((c) => c.length >= 2 && normTyped.includes(c))) {
      return t(mh.message, lang);
    }
  }

  // Pass 3: triggerTileId trap token match
  for (const mh of hints) {
    if (!mh.triggerTileId) continue;
    const trapTile = tileMap.get(mh.triggerTileId);
    if (!trapTile) continue;

    if (isJpInput) {
      const kToken = normalizeJapaneseInput(toPlainKanji(trapTile.jp.ruby));
      const hToken = normalizeJapaneseInput(trapTile.jp.kana);
      if (
        (kToken && normTyped.includes(kToken)) ||
        (hToken && normTyped.includes(hToken))
      ) {
        return t(mh.message, lang);
      }
    } else {
      const rawRomaji = trapTile.jp.romaji.toLowerCase().trim();
      const normRomaji = normalizeJapaneseInput(rawRomaji);
      if (!normRomaji) continue;
      if (normRomaji.length <= 2) {
        const escaped = rawRomaji.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const boundaryRe = new RegExp(`(?:^|[\\s,.!?])${escaped}(?:$|[\\s,.!?])`);
        if (boundaryRe.test(rawLower)) {
          return t(mh.message, lang);
        }
      } else if (normTyped.includes(normRomaji)) {
        return t(mh.message, lang);
      }
    }
  }

  return null;
}

export const TileBuilder: React.FC<TileBuilderProps> = ({
  challenge,
  lang,
  scriptLevel,
  audioEnabled,
  slowAudio,
  answerMode,
  onAnswerModeChange,
  showTileGlosses,
  onToggleTileGlosses,
  isSavedInSrs,
  onToggleSaveSrs,
  onResult,
  onNext,
  nextLabel,
  speaker,
  hideInlineReaction = false,
  usedTranslationPeek = false,
  stepProgress,
  contextBadge,
  onSkip,
}) => {
  const [shuffledTiles] = useState<WordTile[]>(() =>
    shuffleTiles(challenge.tiles)
  );
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [typedInput, setTypedInput] = useState('');
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [customWrongHint, setCustomWrongHint] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [usedHint, setUsedHint] = useState(false);
  const [hadWrongAttempt, setHadWrongAttempt] = useState(false);
  const [earnedGoldHanko, setEarnedGoldHanko] = useState(false);
  const [shake, setShake] = useState(false);

  const selectedTiles = selectedIds
    .map((id) => challenge.tiles.find((tile) => tile.id === id))
    .filter((tile): tile is NonNullable<typeof tile> => Boolean(tile));

  const canCheck =
    status !== 'correct' &&
    (answerMode === 'type'
      ? typedInput.trim().length > 0
      : selectedIds.length > 0);

  const handleTilePick = (tileId: string) => {
    if (status === 'correct') return;
    if (selectedIds.includes(tileId)) return;
    setSelectedIds((prev) => [...prev, tileId]);
    if (status === 'wrong') {
      setStatus('idle');
      setCustomWrongHint(null);
    }
    const tile = challenge.tiles.find((x) => x.id === tileId);
    // Avoid spoiling Kanji readings when picking from the tile bank in Kanji mode
    if (tile && audioEnabled && scriptLevel !== 'kanji') {
      speakJapanese(tile.jp, { slow: slowAudio, enabled: true });
    }
  };

  const handleRemoveFromTray = (tileId: string) => {
    if (status === 'correct') return;
    setSelectedIds((prev) => prev.filter((id) => id !== tileId));
    if (status === 'wrong') {
      setStatus('idle');
      setCustomWrongHint(null);
    }
  };

  const handleClear = () => {
    if (status === 'correct') return;
    setSelectedIds([]);
    setTypedInput('');
    setStatus('idle');
    setCustomWrongHint(null);
  };

  const handleToggleHint = () => {
    setShowHint((prev) => {
      const next = !prev;
      if (next) setUsedHint(true);
      return next;
    });
  };

  const handleCheck = useCallback(() => {
    let isCorrect = false;

    if (answerMode === 'type') {
      isCorrect = matchesTypedAnswer(typedInput, challenge);
    } else {
      isCorrect = challenge.acceptedTileSequences.some(
        (seq) =>
          seq.length === selectedIds.length &&
          seq.every((id, idx) => id === selectedIds[idx])
      );
    }

    if (isCorrect) {
      const goldHanko =
        !hadWrongAttempt &&
        !usedHint &&
        !showHint &&
        !usedTranslationPeek &&
        (answerMode !== 'tiles' || !showTileGlosses);

      setEarnedGoldHanko(goldHanko);
      setStatus('correct');
      setCustomWrongHint(null);
      onResult(challenge, true, { goldHanko });

      // Let StoryMode speak the NPC reaction directly when inline reaction is hidden
      if (!(hideInlineReaction && challenge.successReaction)) {
        speakJapanese(challenge.solution, {
          slow: slowAudio,
          enabled: audioEnabled,
        });
      }
    } else {
      setHadWrongAttempt(true);
      setStatus('wrong');
      setShake(true);
      window.setTimeout(() => setShake(false), 400);

      const foundHint =
        answerMode === 'type'
          ? findTypedMistakeHint(typedInput, challenge, lang)
          : findTileMistakeHint(selectedIds, challenge, lang);

      setCustomWrongHint(foundHint);
      onToggleSaveSrs(challenge, true);
      onResult(challenge, false, { goldHanko: false });
    }
  }, [
    answerMode,
    audioEnabled,
    challenge,
    hadWrongAttempt,
    hideInlineReaction,
    lang,
    onResult,
    onToggleSaveSrs,
    selectedIds,
    showHint,
    showTileGlosses,
    slowAudio,
    typedInput,
    usedHint,
    usedTranslationPeek,
  ]);

  // Global keyboard shortcuts: Enter to continue when solved (even when input is disabled),
  // Enter to submit in tile modes, and Backspace to pop the last tile from the tray
  useEffect(() => {
    const handleWindowKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;

      const targetTag = (e.target as HTMLElement | null)?.tagName;
      const isInteractiveTarget =
        targetTag === 'INPUT' ||
        targetTag === 'TEXTAREA' ||
        targetTag === 'SELECT' ||
        targetTag === 'BUTTON' ||
        targetTag === 'A';

      if (status === 'correct' && e.key === 'Enter') {
        if (targetTag === 'BUTTON' || targetTag === 'A') return;
        e.preventDefault();
        onNext();
        return;
      }

      if (answerMode !== 'type' && status !== 'correct') {
        if (e.key === 'Enter' && canCheck && !isInteractiveTarget) {
          e.preventDefault();
          handleCheck();
          return;
        }
        if (
          e.key === 'Backspace' &&
          selectedIds.length > 0 &&
          targetTag !== 'INPUT' &&
          targetTag !== 'TEXTAREA'
        ) {
          e.preventDefault();
          setSelectedIds((prev) => prev.slice(0, -1));
          if (status === 'wrong') {
            setStatus('idle');
            setCustomWrongHint(null);
          }
        }
      }
    };

    window.addEventListener('keydown', handleWindowKeyDown);
    return () => window.removeEventListener('keydown', handleWindowKeyDown);
  }, [answerMode, canCheck, handleCheck, onNext, selectedIds.length, status]);

  const showGlossesOnTiles = answerMode === 'tiles' && showTileGlosses;

  return (
    <div className={`challenge-card ${shake ? 'is-shake' : ''}`}>
      <div className="challenge-top">
        <div className="action-group" style={{ gap: 7 }}>
          <span className="grammar-tag">{challenge.grammarTag}</span>
          {contextBadge && (
            <span className="context-badge">{t(contextBadge, lang)}</span>
          )}
        </div>

        {stepProgress && (
          <div
            className="step-dots"
            aria-label={t(UI_TEXT.ariaProgress, lang)}
          >
            {Array.from({ length: stepProgress.total }).map((_, idx) => {
              const itemId = stepProgress.itemIds[idx];
              const isCurrent = idx === stepProgress.current;
              const isDone = itemId
                ? stepProgress.completedIds.includes(itemId)
                : false;
              return (
                <span
                  key={itemId ?? idx}
                  className={`step-dot ${
                    isCurrent ? 'is-current' : isDone ? 'is-done' : ''
                  }`}
                />
              );
            })}
          </div>
        )}
      </div>

      <p className="challenge-prompt">{t(challenge.prompt, lang)}</p>

      <div className="tile-controls-bar">
        <div
          className="segmented-control segmented-compact"
          role="group"
          aria-label={t(UI_TEXT.ariaAnswerMode, lang)}
        >
          <button
            type="button"
            className={`segmented-btn ${answerMode === 'tiles' ? 'is-active' : ''}`}
            aria-pressed={answerMode === 'tiles'}
            onClick={() => onAnswerModeChange('tiles')}
          >
            {t(UI_TEXT.answerModeTiles, lang)}
          </button>
          <button
            type="button"
            className={`segmented-btn ${
              answerMode === 'clean-tiles' ? 'is-active' : ''
            }`}
            aria-pressed={answerMode === 'clean-tiles'}
            onClick={() => onAnswerModeChange('clean-tiles')}
          >
            {t(UI_TEXT.answerModeClean, lang)}
          </button>
          <button
            type="button"
            className={`segmented-btn ${answerMode === 'type' ? 'is-active' : ''}`}
            aria-pressed={answerMode === 'type'}
            onClick={() => onAnswerModeChange('type')}
          >
            {t(UI_TEXT.answerModeType, lang)}
          </button>
        </div>

        {answerMode === 'tiles' && (
          <button
            type="button"
            className={`peek-btn ${showTileGlosses ? 'is-active' : ''}`}
            aria-pressed={showTileGlosses}
            onClick={onToggleTileGlosses}
          >
            {showTileGlosses ? <Eye size={12} /> : <EyeOff size={12} />}
            {t(
              showTileGlosses
                ? UI_TEXT.showTileGlosses
                : UI_TEXT.hideTileGlosses,
              lang
            )}
          </button>
        )}
      </div>

      {answerMode === 'type' ? (
        <div className="type-answer-box">
          <input
            id={`type-input-${challenge.id}`}
            type="text"
            className="type-input"
            value={typedInput}
            onChange={(e) => {
              setTypedInput(e.target.value);
              if (status === 'wrong') {
                setStatus('idle');
                setCustomWrongHint(null);
              }
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && canCheck) {
                e.preventDefault();
                handleCheck();
              }
            }}
            placeholder={t(UI_TEXT.typePlaceholder, lang)}
            disabled={status === 'correct'}
            autoComplete="off"
          />
        </div>
      ) : (
        <>
          <div
            className={`sentence-tray ${selectedTiles.length > 0 ? 'has-items' : ''} ${
              status === 'correct'
                ? 'is-correct'
                : status === 'wrong'
                  ? 'is-wrong'
                  : ''
            }`}
          >
            {selectedTiles.length === 0 ? (
              <span className="tray-placeholder">
                {t(UI_TEXT.trayPlaceholder, lang)}
              </span>
            ) : (
              selectedTiles.map((tile) => (
                <button
                  key={tile.id}
                  type="button"
                  className={`word-tile is-in-tray ${
                    answerMode === 'clean-tiles'
                      ? 'is-clean'
                      : `role-${tile.role}`
                  }`}
                  onClick={() => handleRemoveFromTray(tile.id)}
                  title={
                    showGlossesOnTiles && tile.gloss
                      ? t(tile.gloss, lang)
                      : undefined
                  }
                >
                  <JpText phrase={tile.jp} scriptLevel={scriptLevel} />
                </button>
              ))
            )}
          </div>

          <div className="tile-bank">
            {shuffledTiles.map((tile) => {
              const isUsed = selectedIds.includes(tile.id);
              return (
                <button
                  key={tile.id}
                  type="button"
                  disabled={isUsed || status === 'correct'}
                  className={`word-tile ${isUsed ? 'is-used' : ''} ${
                    answerMode === 'clean-tiles'
                      ? 'is-clean'
                      : `role-${tile.role}`
                  }`}
                  onClick={() => handleTilePick(tile.id)}
                >
                  <JpText phrase={tile.jp} scriptLevel={scriptLevel} />
                  {showGlossesOnTiles && tile.gloss && (
                    <span className="word-tile-gloss">
                      {t(tile.gloss, lang)}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {answerMode === 'tiles' && (
            <div className="role-legend role-legend-inline" aria-hidden="true">
              <span className="legend-item">
                <span
                  className="legend-swatch"
                  style={{ background: 'var(--indigo)' }}
                />
                {t(UI_TEXT.legendNoun, lang)}
              </span>
              <span className="legend-item">
                <span
                  className="legend-swatch"
                  style={{ background: 'var(--vermilion)' }}
                />
                {t(UI_TEXT.legendParticle, lang)}
              </span>
              <span className="legend-item">
                <span
                  className="legend-swatch"
                  style={{ background: 'var(--matcha)' }}
                />
                {t(UI_TEXT.legendVerb, lang)}
              </span>
              <span className="legend-item">
                <span
                  className="legend-swatch"
                  style={{ background: 'var(--ochre)' }}
                />
                {t(UI_TEXT.legendDesire, lang)}
              </span>
              <span className="legend-item">
                <span
                  className="legend-swatch"
                  style={{ background: 'var(--plum)' }}
                />
                {t(UI_TEXT.legendTime, lang)}
              </span>
            </div>
          )}
        </>
      )}

      <div className="challenge-actions">
        <div className="action-group" style={{ gap: 4 }}>
          {status !== 'correct' && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={handleClear}
              disabled={selectedIds.length === 0 && !typedInput}
            >
              <RotateCcw size={13} />
              {t(UI_TEXT.clearTray, lang)}
            </button>
          )}
          <button
            type="button"
            className={`btn btn-ghost btn-sm ${showHint ? 'is-toggled' : ''}`}
            aria-pressed={showHint}
            onClick={handleToggleHint}
          >
            <HelpCircle size={13} />
            {showHint ? t(UI_TEXT.hideHint, lang) : t(UI_TEXT.showHint, lang)}
          </button>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            aria-pressed={isSavedInSrs}
            onClick={() => onToggleSaveSrs(challenge, false)}
          >
            {isSavedInSrs ? (
              <>
                <BookmarkCheck size={13} color="var(--matcha)" />
                {t(UI_TEXT.savedInNotebook, lang)}
              </>
            ) : (
              <>
                <Bookmark size={13} />
                {t(UI_TEXT.saveToNotebook, lang)}
              </>
            )}
          </button>
          {onSkip && status !== 'correct' && (
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={onSkip}
            >
              {t(UI_TEXT.skipQuestion, lang)}
            </button>
          )}
        </div>

        <div className="action-group">
          {status === 'correct' ? (
            <button
              id="btn-continue-challenge"
              type="button"
              className="btn btn-success"
              onClick={onNext}
            >
              {nextLabel || t(UI_TEXT.nextStep, lang)}
              <ArrowRight size={15} />
            </button>
          ) : (
            <button
              id="btn-check-answer"
              type="button"
              className="btn btn-primary"
              onClick={handleCheck}
              disabled={!canCheck}
            >
              {t(UI_TEXT.checkAnswer, lang)}
            </button>
          )}
        </div>
      </div>

      {showHint && status === 'idle' && (
        <div className="feedback-banner is-hint">
          <p className="feedback-note" style={{ marginTop: 0 }}>
            <strong>{t(UI_TEXT.showHint, lang)}:</strong>{' '}
            {t(challenge.grammarNote, lang)}
          </p>
        </div>
      )}

      {status === 'wrong' && (
        <div className="feedback-banner is-wrong">
          <div className="feedback-header">
            <span className="feedback-title">
              <XCircle size={16} />
              {t(UI_TEXT.wrongTitle, lang)}
            </span>
          </div>
          <p className="feedback-note">
            {customWrongHint || t(challenge.grammarNote, lang)}
          </p>
          <p className="feedback-meta">{t(UI_TEXT.addedToSrs, lang)}</p>
        </div>
      )}

      {status === 'correct' && (
        <div className="feedback-banner is-correct">
          <div className="feedback-header">
            <span className="feedback-title">
              <CheckCircle2 size={17} />
              {t(UI_TEXT.correctTitle, lang)}
            </span>
            <div className="action-group" style={{ gap: 6 }}>
              <button
                type="button"
                className="audio-btn"
                aria-label={t(UI_TEXT.ariaListen, lang)}
                onClick={() =>
                  speakJapanese(challenge.solution, {
                    slow: slowAudio,
                    enabled: true,
                  })
                }
              >
                <Volume2 size={13} />
                {t(UI_TEXT.listen, lang)}
              </button>
              {earnedGoldHanko ? (
                <span className="hanko-stamp is-gold">
                  <Sparkles size={12} />
                  {t(UI_TEXT.goldHankoBadge, lang)}
                </span>
              ) : (
                <span className="hanko-stamp">合格 · OK</span>
              )}
            </div>
          </div>

          <div className="feedback-solution">
            <JpText phrase={challenge.solution} scriptLevel={scriptLevel} />
          </div>
          <p className="feedback-note">{t(challenge.grammarNote, lang)}</p>

          {earnedGoldHanko && (
            <p className="feedback-gold-note">
              {t(UI_TEXT.goldHankoEarned, lang)}
            </p>
          )}

          {!hideInlineReaction && challenge.successReaction && speaker && (
            <div className="reaction-strip">
              <img
                src={resolveAssetUrl(speaker.portraitUrl)}
                alt={speaker.name}
                className="reaction-avatar"
              />
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontWeight: 600,
                    fontSize: '15px',
                    fontFamily: 'var(--font-jp)',
                  }}
                >
                  <JpText
                    phrase={challenge.successReaction.jp}
                    scriptLevel={scriptLevel}
                  />
                </div>
                <div
                  style={{ fontSize: '13px', color: 'var(--ink-secondary)' }}
                >
                  {t(challenge.successReaction.translation, lang)}
                </div>
              </div>
              <button
                type="button"
                className="audio-btn"
                aria-label={t(UI_TEXT.ariaListen, lang)}
                onClick={() =>
                  speakJapanese(challenge.successReaction!.jp, {
                    slow: slowAudio,
                    enabled: true,
                    voiceGender: speaker.id === 'kenji' ? 'male' : 'female',
                  })
                }
              >
                <Volume2 size={14} />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
