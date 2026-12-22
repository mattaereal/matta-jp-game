import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AlertCircle,
  CheckCircle2,
  Mic,
  MicOff,
  RotateCcw,
  Sparkles,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import type { JpPhrase, Lang, ScriptLevel } from '../types/game';
import { UI_TEXT, t } from '../i18n/ui';
import { speakJapanese, type VoiceGender } from '../utils/speech';
import {
  evaluateSpokenJapanese,
  getVoiceErrorMessage,
  isSpeechRecognitionSupported,
  startJapaneseRecognition,
  type JapaneseRecognitionHandle,
  type SpokenEvaluationResult,
  type VoiceRecognitionErrorCode,
} from '../utils/speechRecognition';

export interface VoicePracticeButtonProps {
  target: JpPhrase;
  lang: Lang;
  scriptLevel?: ScriptLevel;
  slowAudio?: boolean;
  voiceGender?: VoiceGender;
  compact?: boolean;
  className?: string;
  /**
   * Optional DOM element into which the listening/result feedback chip is
   * portaled so tight header button rows never crowd or wrap awkwardly.
   */
  resultContainer?: HTMLElement | null;
}

interface PracticeSessionState {
  targetKey: string;
  isListening: boolean;
  interimText: string;
  result: SpokenEvaluationResult | null;
  errorCode: VoiceRecognitionErrorCode | null;
}

export const VoicePracticeButton: React.FC<VoicePracticeButtonProps> = ({
  target,
  lang,
  slowAudio = false,
  voiceGender,
  compact = false,
  className = '',
  resultContainer,
}) => {
  const supported = isSpeechRecognitionSupported();
  const targetKey = `${target.ruby}|${target.kana}|${target.tts ?? ''}`;

  const [session, setSession] = useState<PracticeSessionState>({
    targetKey,
    isListening: false,
    interimText: '',
    result: null,
    errorCode: null,
  });

  const handleRef = useRef<JapaneseRecognitionHandle | null>(null);
  const sessionSeqRef = useRef(0);

  // Abort active recording when switching to a new phrase or unmounting
  useEffect(() => {
    return () => {
      sessionSeqRef.current += 1;
      if (handleRef.current) {
        const current = handleRef.current;
        handleRef.current = null;
        current.abort();
      }
    };
  }, [targetKey]);

  const isCurrentTarget = session.targetKey === targetKey;
  const isListening = isCurrentTarget && session.isListening;
  const interimText = isCurrentTarget ? session.interimText : '';
  const result = isCurrentTarget ? session.result : null;
  const errorCode = isCurrentTarget ? session.errorCode : null;

  const startPractice = useCallback(() => {
    if (!supported) return;

    if (handleRef.current) {
      handleRef.current.stop();
      return;
    }

    const seq = ++sessionSeqRef.current;
    const phraseSnapshot = target;
    const keySnapshot = targetKey;

    setSession({
      targetKey: keySnapshot,
      isListening: true,
      interimText: '',
      result: null,
      errorCode: null,
    });

    handleRef.current = startJapaneseRecognition({
      onInterim: (transcript) => {
        if (seq !== sessionSeqRef.current) return;
        setSession((prev) =>
          prev.targetKey === keySnapshot
            ? { ...prev, interimText: transcript }
            : prev
        );
      },
      onResult: (alternatives) => {
        if (seq !== sessionSeqRef.current) return;
        const evaluation = evaluateSpokenJapanese(alternatives, phraseSnapshot);
        setSession((prev) =>
          prev.targetKey === keySnapshot
            ? { ...prev, interimText: '', result: evaluation, errorCode: null }
            : prev
        );
      },
      onError: (code) => {
        if (seq !== sessionSeqRef.current || code === 'aborted') return;
        setSession((prev) =>
          prev.targetKey === keySnapshot
            ? { ...prev, interimText: '', errorCode: code }
            : prev
        );
      },
      onEnd: () => {
        if (seq !== sessionSeqRef.current) return;
        handleRef.current = null;
        setSession((prev) =>
          prev.targetKey === keySnapshot ? { ...prev, isListening: false } : prev
        );
      },
    });
  }, [supported, target, targetKey]);

  const handleStop = useCallback(() => {
    handleRef.current?.stop();
  }, []);

  const handleDismiss = useCallback(() => {
    setSession({
      targetKey,
      isListening: false,
      interimText: '',
      result: null,
      errorCode: null,
    });
  }, [targetKey]);

  const handlePlayModel = useCallback(() => {
    if (handleRef.current) {
      sessionSeqRef.current += 1;
      handleRef.current.abort();
      handleRef.current = null;
      setSession((prev) => ({ ...prev, isListening: false, interimText: '' }));
    }
    speakJapanese(target, {
      slow: slowAudio,
      enabled: true,
      voiceGender,
    });
  }, [slowAudio, target, voiceGender]);

  const buttonTooltip = !supported
    ? t(UI_TEXT.voiceUnsupportedTooltip, lang)
    : isListening
      ? t(UI_TEXT.ariaVoiceStop, lang)
      : t(UI_TEXT.ariaVoicePractice, lang);

  const buttonClasses = [
    'voice-btn',
    compact ? 'is-compact' : '',
    isListening ? 'is-listening' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const triggerButton = (
    <button
      type="button"
      className={buttonClasses}
      disabled={!supported}
      aria-pressed={supported ? isListening : undefined}
      aria-label={buttonTooltip}
      title={buttonTooltip}
      onClick={supported ? startPractice : undefined}
    >
      {!supported ? (
        <MicOff size={13} aria-hidden="true" />
      ) : isListening ? (
        <Square size={10} fill="currentColor" aria-hidden="true" />
      ) : (
        <Mic size={13} aria-hidden="true" />
      )}
      {!compact && (
        <span className="voice-btn-label">
          {isListening
            ? t(UI_TEXT.voiceListening, lang)
            : t(UI_TEXT.voiceSpeak, lang)}
        </span>
      )}
    </button>
  );

  let feedbackChip: React.ReactNode = null;

  if (isListening) {
    feedbackChip = (
      <div
        className="voice-practice-result is-listening"
        role="status"
        aria-live="polite"
      >
        <div className="voice-result-main">
          <span className="voice-listening-dot" aria-hidden="true" />
          <span className="voice-result-badge">
            {t(UI_TEXT.voiceListening, lang)}
          </span>
          {interimText && (
            <span className="voice-result-heard">「{interimText}」</span>
          )}
        </div>
        <div className="voice-result-actions">
          <button
            type="button"
            className="voice-result-icon-btn"
            onClick={handleStop}
            aria-label={t(UI_TEXT.ariaVoiceStop, lang)}
            title={t(UI_TEXT.voiceStop, lang)}
          >
            <Square size={10} fill="currentColor" aria-hidden="true" />
          </button>
        </div>
      </div>
    );
  } else if (errorCode) {
    feedbackChip = (
      <div
        className="voice-practice-result is-error"
        role="status"
        aria-live="polite"
      >
        <div className="voice-result-main">
          <AlertCircle
            size={13}
            className="voice-result-icon"
            aria-hidden="true"
          />
          <span className="voice-result-error-text">
            {getVoiceErrorMessage(errorCode, lang)}
          </span>
        </div>
        <div className="voice-result-actions">
          {supported && errorCode !== 'unsupported' && (
            <button
              type="button"
              className="voice-result-icon-btn"
              onClick={startPractice}
              aria-label={t(UI_TEXT.voiceTryAgainAction, lang)}
              title={t(UI_TEXT.voiceTryAgainAction, lang)}
            >
              <Mic size={12} aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            className="voice-result-icon-btn"
            onClick={handleDismiss}
            aria-label={t(UI_TEXT.voiceDismiss, lang)}
            title={t(UI_TEXT.voiceDismiss, lang)}
          >
            <X size={12} aria-hidden="true" />
          </button>
        </div>
      </div>
    );
  } else if (result) {
    const tierLabel =
      result.tier === 'great'
        ? t(UI_TEXT.voiceGreat, lang)
        : result.tier === 'close'
          ? t(UI_TEXT.voiceClose, lang)
          : t(UI_TEXT.voiceRetry, lang);

    feedbackChip = (
      <div
        className={`voice-practice-result is-${result.tier}`}
        role="status"
        aria-live="polite"
      >
        <div className="voice-result-main">
          <span className="voice-result-badge">
            {result.tier === 'great' ? (
              <CheckCircle2 size={13} aria-hidden="true" />
            ) : result.tier === 'close' ? (
              <Sparkles size={13} aria-hidden="true" />
            ) : (
              <RotateCcw size={12} aria-hidden="true" />
            )}
            <span>{tierLabel}</span>
          </span>
          {result.bestTranscript && (
            <span className="voice-result-heard">
              「{result.bestTranscript}」
            </span>
          )}
        </div>
        <div className="voice-result-actions">
          <button
            type="button"
            className="voice-result-icon-btn"
            onClick={startPractice}
            aria-label={t(UI_TEXT.voiceTryAgainAction, lang)}
            title={t(UI_TEXT.voiceTryAgainAction, lang)}
          >
            <Mic size={12} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="voice-result-icon-btn"
            onClick={handlePlayModel}
            aria-label={t(UI_TEXT.voiceListenModel, lang)}
            title={t(UI_TEXT.voiceListenModel, lang)}
          >
            <Volume2 size={12} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="voice-result-icon-btn"
            onClick={handleDismiss}
            aria-label={t(UI_TEXT.voiceDismiss, lang)}
            title={t(UI_TEXT.voiceDismiss, lang)}
          >
            <X size={12} aria-hidden="true" />
          </button>
        </div>
      </div>
    );
  }

  if (resultContainer) {
    return (
      <>
        {triggerButton}
        {feedbackChip ? createPortal(feedbackChip, resultContainer) : null}
      </>
    );
  }

  return (
    <span className="voice-practice-inline">
      {triggerButton}
      {feedbackChip}
    </span>
  );
};
