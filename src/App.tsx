import { useEffect, useState } from 'react';
import type {
  AppMode,
  ChapterId,
  GrammarChallenge,
  UserProgress,
  UserSettings,
} from './types/game';
import {
  DEFAULT_PROGRESS,
  LEITNER_INTERVALS,
  gradeSrsItem,
  isSrsDue,
  loadProgress,
  loadSettings,
  saveProgress,
  saveSettings,
  upsertSrsItem,
} from './utils/storage';
import { HeaderHud } from './components/HeaderHud';
import { StoryMode } from './components/StoryMode';
import { VisualCardsView } from './components/VisualCardsView';
import { ReviewArcade } from './components/ReviewArcade';
import { NotebookView } from './components/NotebookView';
import { ChapterMapModal } from './components/ChapterMapModal';
import { stopJapaneseSpeech } from './utils/speech';

const DAY_MS = 24 * 60 * 60 * 1000;

export function App() {
  const [mode, setMode] = useState<AppMode>('story');
  const [chapterMapOpen, setChapterMapOpen] = useState(false);
  const [settings, setSettings] = useState<UserSettings>(() => loadSettings());
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());

  useEffect(() => {
    saveSettings(settings);
  }, [settings]);

  useEffect(() => {
    document.documentElement.lang = settings.lang;
  }, [settings.lang]);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const updateSettings = (patch: Partial<UserSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  };

  const handleDiscoverHotspot = (hotspotId: string) => {
    setProgress((prev) => {
      if (prev.discoveredHotspotIds.includes(hotspotId)) return prev;
      return {
        ...prev,
        xp: prev.xp + 10,
        discoveredHotspotIds: [...prev.discoveredHotspotIds, hotspotId],
      };
    });
  };

  const handleToggleSaveSrs = (
    challenge: GrammarChallenge,
    wasMistake: boolean
  ) => {
    setProgress((prev) => {
      const existing = prev.srsItems[challenge.id];
      if (wasMistake) {
        return {
          ...prev,
          srsItems: {
            ...prev.srsItems,
            [challenge.id]: upsertSrsItem(existing, challenge, true),
          },
        };
      }

      if (existing) {
        const rest = { ...prev.srsItems };
        delete rest[challenge.id];
        return {
          ...prev,
          srsItems: rest,
        };
      }

      return {
        ...prev,
        srsItems: {
          ...prev.srsItems,
          [challenge.id]: upsertSrsItem(undefined, challenge, false),
        },
      };
    });
  };

  const handleChallengeResult = (
    challenge: GrammarChallenge,
    isCorrect: boolean,
    meta?: { goldHanko?: boolean }
  ) => {
    setProgress((prev) => {
      if (!isCorrect) {
        return {
          ...prev,
          streak: 0,
        };
      }

      const nextStreak = prev.streak + 1;
      const alreadyDone = prev.completedChallengeIds.includes(challenge.id);
      const baseXp = alreadyDone ? 10 : 25;
      const earnedXp = meta?.goldHanko ? baseXp * 2 : baseXp;

      const nextGoldHankos =
        meta?.goldHanko && !prev.goldHankos.includes(challenge.id)
          ? [...prev.goldHankos, challenge.id]
          : prev.goldHankos;

      const existingSrs = prev.srsItems[challenge.id];
      const nextSrsItems =
        existingSrs && isSrsDue(existingSrs)
          ? {
              ...prev.srsItems,
              [challenge.id]: gradeSrsItem(existingSrs, true),
            }
          : prev.srsItems;

      return {
        ...prev,
        xp: prev.xp + earnedXp,
        streak: nextStreak,
        bestStreak: Math.max(prev.bestStreak, nextStreak),
        completedChallengeIds: alreadyDone
          ? prev.completedChallengeIds
          : [...prev.completedChallengeIds, challenge.id],
        goldHankos: nextGoldHankos,
        srsItems: nextSrsItems,
      };
    });
  };

  const handleGradeSrs = (id: string, isCorrect: boolean) => {
    setProgress((prev) => {
      const item = prev.srsItems[id];
      if (!item) return prev;
      const nextStreak = isCorrect ? prev.streak + 1 : 0;
      return {
        ...prev,
        xp: prev.xp + (isCorrect ? 15 : 0),
        streak: nextStreak,
        bestStreak: Math.max(prev.bestStreak, nextStreak),
        srsItems: {
          ...prev.srsItems,
          [id]: gradeSrsItem(item, isCorrect),
        },
      };
    });
  };

  const handleToggleSrsMastered = (id: string) => {
    setProgress((prev) => {
      const item = prev.srsItems[id];
      if (!item) return prev;
      const now = Date.now();
      const nextMastered = !item.mastered;
      return {
        ...prev,
        srsItems: {
          ...prev.srsItems,
          [id]: nextMastered
            ? {
                ...item,
                mastered: true,
                box: 4,
                intervalDays: LEITNER_INTERVALS[4],
                dueAt: now + LEITNER_INTERVALS[4] * DAY_MS,
                lastReviewedAt: now,
              }
            : {
                ...item,
                mastered: false,
                box: 1,
                intervalDays: 0,
                dueAt: now,
              },
        },
      };
    });
  };

  const handleSolvePuzzle = (puzzleId: string, stampId?: string) => {
    setProgress((prev) => {
      const alreadySolved = prev.solvedPuzzleIds.includes(puzzleId);
      const hasStamp = stampId ? prev.stamps.includes(stampId) : true;
      if (alreadySolved && hasStamp) return prev;

      return {
        ...prev,
        xp: prev.xp + (alreadySolved ? 0 : 20),
        solvedPuzzleIds: alreadySolved
          ? prev.solvedPuzzleIds
          : [...prev.solvedPuzzleIds, puzzleId],
        stamps:
          stampId && !hasStamp ? [...prev.stamps, stampId] : prev.stamps,
      };
    });
  };

  const handleChooseDesire = (actId: string, optionId: string) => {
    setProgress((prev) => ({
      ...prev,
      chosenDesires: {
        ...prev.chosenDesires,
        [actId]: optionId,
      },
    }));
  };

  const handleEarnStamp = (stampId: string) => {
    setProgress((prev) => {
      if (prev.stamps.includes(stampId)) return prev;
      return {
        ...prev,
        xp: prev.xp + 30,
        stamps: [...prev.stamps, stampId],
      };
    });
  };

  const handleCompleteStem = (stemId: string) => {
    setProgress((prev) => {
      const alreadyDone = prev.completedStemIds.includes(stemId);
      return {
        ...prev,
        xp: prev.xp + (alreadyDone ? 5 : 15),
        completedStemIds: alreadyDone
          ? prev.completedStemIds
          : [...prev.completedStemIds, stemId],
      };
    });
  };

  const handleFinishBlitz = (score: number) => {
    setProgress((prev) => {
      const safeScore = Math.max(0, Math.floor(score));
      const bonusXp = Math.min(safeScore * 3, 60);
      return {
        ...prev,
        xp: prev.xp + bonusXp,
        bestBlitzScore: Math.max(prev.bestBlitzScore, safeScore),
      };
    });
  };

  const handleActiveChapterChange = (activeChapter: ChapterId) => {
    stopJapaneseSpeech();
    updateSettings({ activeChapter });
  };

  const handleCurrentChapterChange = (currentChapter: ChapterId) => {
    updateSettings({ currentChapter });
  };

  const handleToggleMasteredVisual = (cardId: string) => {
    setProgress((prev) => {
      const exists = prev.masteredVisualIds.includes(cardId);
      return {
        ...prev,
        masteredVisualIds: exists
          ? prev.masteredVisualIds.filter((id) => id !== cardId)
          : [...prev.masteredVisualIds, cardId],
      };
    });
  };

  const handleVisualQuizAnswer = (
    cardId: string,
    isCorrect: boolean,
    nextStreak: number
  ) => {
    if (!isCorrect) return;
    setProgress((prev) => {
      const alreadyMastered = prev.masteredVisualIds.includes(cardId);
      return {
        ...prev,
        xp: prev.xp + 15,
        bestVisualStreak: Math.max(prev.bestVisualStreak, nextStreak),
        masteredVisualIds: alreadyMastered
          ? prev.masteredVisualIds
          : [...prev.masteredVisualIds, cardId],
      };
    });
  };

  const handleResetProgress = () => {
    setProgress({ ...DEFAULT_PROGRESS });
  };

  const dueSrsCount = Object.values(progress.srsItems).filter((item) =>
    isSrsDue(item)
  ).length;

  return (
    <div className="app-shell">
      <HeaderHud
        mode={mode}
        onModeChange={(nextMode) => {
          stopJapaneseSpeech();
          setMode(nextMode);
        }}
        activeChapter={settings.activeChapter}
        currentChapter={settings.currentChapter}
        onOpenChapterMap={() => setChapterMapOpen(true)}
        lang={settings.lang}
        onLangChange={(lang) => updateSettings({ lang })}
        scriptLevel={settings.scriptLevel}
        onScriptChange={(scriptLevel) => updateSettings({ scriptLevel })}
        audioEnabled={settings.audioEnabled}
        onToggleAudio={() => {
          const next = !settings.audioEnabled;
          if (!next) {
            stopJapaneseSpeech();
          }
          updateSettings({ audioEnabled: next });
        }}
        slowAudio={settings.slowAudio}
        onToggleSlow={() => updateSettings({ slowAudio: !settings.slowAudio })}
        xp={progress.xp}
        dueSrsCount={dueSrsCount}
      />

      <main className="main-content">
        {mode === 'story' && (
          <StoryMode
            key={settings.activeChapter}
            activeChapter={settings.activeChapter}
            currentChapter={settings.currentChapter}
            onChapterChange={handleActiveChapterChange}
            onSetCurrentChapter={handleCurrentChapterChange}
            onOpenChapterMap={() => setChapterMapOpen(true)}
            lang={settings.lang}
            scriptLevel={settings.scriptLevel}
            audioEnabled={settings.audioEnabled}
            slowAudio={settings.slowAudio}
            answerMode={settings.answerMode}
            onAnswerModeChange={(answerMode) => updateSettings({ answerMode })}
            hideTranslation={settings.hideTranslation}
            onToggleHideTranslation={() =>
              updateSettings({ hideTranslation: !settings.hideTranslation })
            }
            showTileGlosses={settings.showTileGlosses}
            onToggleTileGlosses={() =>
              updateSettings({ showTileGlosses: !settings.showTileGlosses })
            }
            progress={progress}
            onDiscoverHotspot={handleDiscoverHotspot}
            onSolvePuzzle={handleSolvePuzzle}
            onChooseDesire={handleChooseDesire}
            onEarnStamp={handleEarnStamp}
            onToggleSaveSrs={handleToggleSaveSrs}
            onChallengeResult={handleChallengeResult}
            onGoToArcade={() => setMode('arcade')}
          />
        )}

        {mode === 'visual' && (
          <VisualCardsView
            lang={settings.lang}
            scriptLevel={settings.scriptLevel}
            audioEnabled={settings.audioEnabled}
            slowAudio={settings.slowAudio}
            currentChapter={settings.currentChapter}
            activeChapter={settings.activeChapter}
            masteredVisualIds={progress.masteredVisualIds}
            bestVisualStreak={progress.bestVisualStreak}
            onToggleMastered={handleToggleMasteredVisual}
            onQuizAnswer={handleVisualQuizAnswer}
            onOpenChapterMap={() => setChapterMapOpen(true)}
          />
        )}

        {mode === 'arcade' && (
          <ReviewArcade
            currentChapter={settings.currentChapter}
            onOpenChapterMap={() => setChapterMapOpen(true)}
            lang={settings.lang}
            scriptLevel={settings.scriptLevel}
            audioEnabled={settings.audioEnabled}
            slowAudio={settings.slowAudio}
            answerMode={settings.answerMode}
            onAnswerModeChange={(answerMode) => updateSettings({ answerMode })}
            showTileGlosses={settings.showTileGlosses}
            onToggleTileGlosses={() =>
              updateSettings({ showTileGlosses: !settings.showTileGlosses })
            }
            progress={progress}
            onToggleSaveSrs={handleToggleSaveSrs}
            onChallengeResult={handleChallengeResult}
            onCompleteStem={handleCompleteStem}
            onFinishBlitz={handleFinishBlitz}
          />
        )}

        {mode === 'notebook' && (
          <NotebookView
            activeChapter={settings.activeChapter}
            currentChapter={settings.currentChapter}
            onOpenChapterMap={() => setChapterMapOpen(true)}
            lang={settings.lang}
            scriptLevel={settings.scriptLevel}
            audioEnabled={settings.audioEnabled}
            slowAudio={settings.slowAudio}
            answerMode={settings.answerMode}
            onAnswerModeChange={(answerMode) => updateSettings({ answerMode })}
            showTileGlosses={settings.showTileGlosses}
            onToggleTileGlosses={() =>
              updateSettings({ showTileGlosses: !settings.showTileGlosses })
            }
            progress={progress}
            onToggleSaveSrs={handleToggleSaveSrs}
            onGradeSrs={handleGradeSrs}
            onToggleSrsMastered={handleToggleSrsMastered}
            onChallengeResult={handleChallengeResult}
            onImportProgress={(next) => setProgress(next)}
            onResetProgress={handleResetProgress}
          />
        )}
      </main>

      <ChapterMapModal
        open={chapterMapOpen}
        onClose={() => setChapterMapOpen(false)}
        lang={settings.lang}
        activeChapter={settings.activeChapter}
        currentChapter={settings.currentChapter}
        progress={progress}
        onSelectChapter={(chapter) => {
          handleActiveChapterChange(chapter);
          setMode('story');
        }}
        onSetCurrentChapter={handleCurrentChapterChange}
      />
    </div>
  );
}

export default App;
