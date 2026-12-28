import React, { useSyncExternalStore } from 'react';
import { Volume2, X } from 'lucide-react';
import type { Lang } from '../types/game';
import {
  dismissAutoplayBlocked,
  getSpeechState,
  subscribeSpeechState,
  unlockAndReplayBlockedSpeech,
} from '../utils/speech';
import '../styles/autoplayPill.css';

export interface AutoplayUnlockPillProps {
  lang: Lang;
  audioEnabled: boolean;
}

export const AutoplayUnlockPill: React.FC<AutoplayUnlockPillProps> = ({
  lang,
  audioEnabled,
}) => {
  const speechState = useSyncExternalStore(
    subscribeSpeechState,
    getSpeechState,
    getSpeechState
  );

  if (!audioEnabled || !speechState.autoplayBlocked) {
    return null;
  }

  const isEs = lang === 'es';
  const label = isEs ? 'Toca para activar el audio' : 'Tap to enable audio';
  const dismissLabel = isEs
    ? 'Cerrar aviso de audio'
    : 'Dismiss audio prompt';
  const dismissTitle = isEs ? 'Cerrar' : 'Dismiss';
  const regionLabel = isEs ? 'Activación de audio' : 'Audio activation';

  return (
    <div
      className="autoplay-unlock-bar"
      role="region"
      aria-live="polite"
      aria-label={regionLabel}
    >
      <button
        id="btn-unlock-audio"
        type="button"
        className="autoplay-unlock-btn"
        onClick={() => {
          unlockAndReplayBlockedSpeech();
        }}
      >
        <span className="autoplay-unlock-icon" aria-hidden="true">
          <Volume2 size={15} strokeWidth={2.2} />
        </span>
        <span className="autoplay-unlock-label">{label}</span>
      </button>

      <button
        id="btn-dismiss-unlock-audio"
        type="button"
        className="autoplay-unlock-dismiss"
        aria-label={dismissLabel}
        title={dismissTitle}
        onClick={() => {
          dismissAutoplayBlocked();
        }}
      >
        <X size={15} strokeWidth={2.2} aria-hidden="true" />
      </button>
    </div>
  );
};
