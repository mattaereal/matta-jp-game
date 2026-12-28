import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import { Toaster, toast } from 'sonner';
import type {
  EncounterEnding,
  EncounterPlayMode,
  EncounterScenario,
} from './types/encounters';
import type {
  AppMode,
  ArcadeSubMode,
  ChapterId,
  GrammarChallenge,
  JpPhrase,
  UiStyle,
  UserProgress,
  UserSettings,
} from './types/game';
import {
  DEFAULT_PROGRESS,
  LEITNER_INTERVALS,
  getEffectiveDailyStreak,
  getLocalDateKey,
  gradeSrsItem,
  isSrsDue,
  loadProgress,
  loadSettings,
  recordDailyStudyActivity,
  sanitizeProgress,
  saveProgress,
  saveSettings,
  upsertSrsItem,
} from './utils/storage';
import { recordEncounterCompletion } from './utils/encounterHelpers';
import { HeaderHud } from './components/HeaderHud';
import { StoryMode } from './components/StoryMode';
import { VisualCardsView, type VisualScope } from './components/VisualCardsView';
import { EncountersView, type TravelSection } from './components/EncountersView';
import { ReviewArcade } from './components/ReviewArcade';
import {
  NotebookView,
  type NotebookVocabMode,
} from './components/NotebookView';
import { ChapterMapModal } from './components/ChapterMapModal';
import { OnboardingModal } from './components/OnboardingModal';
import { CommandPalette } from './components/CommandPalette';
import { KanjiPeekProvider } from './components/KanjiPeek';
import { AutoplayUnlockPill } from './components/AutoplayUnlockPill';
import {
  getSupabaseClient,
  isCloudSyncConfigured,
} from './services/supabaseClient';
import {
  mergeUserProgress,
  pullCloudProgress,
  pushCloudProgress,
  type CloudSyncStatus,
} from './services/cloudSync';
import { speakJapanese, stopJapaneseSpeech } from './utils/speech';
import { triggerCelebrationBurst } from './utils/celebration';
import { UI_TEXT, t } from './i18n/ui';

const DAY_MS = 24 * 60 * 60 * 1000;
const CLOUD_SYNC_DEBOUNCE_MS = 1800;
const SMALL_MOBILE_MEDIA_QUERY = '(max-width: 768px)';

function computeCloudSyncSignature(
  progress: UserProgress,
  settings: UserSettings
): string {
  return JSON.stringify({
    p: progress,
    currentChapter: settings.currentChapter,
    s: settings,
  });
}

function subscribeSmallMobileQuery(callback: () => void): () => void {
  if (
    typeof window === 'undefined' ||
    typeof window.matchMedia !== 'function'
  ) {
    return () => {};
  }
  const mql = window.matchMedia(SMALL_MOBILE_MEDIA_QUERY);
  mql.addEventListener('change', callback);
  return () => {
    mql.removeEventListener('change', callback);
  };
}

function getSmallMobileSnapshot(): boolean {
  if (
    typeof window === 'undefined' ||
    typeof window.matchMedia !== 'function'
  ) {
    return false;
  }
  return window.matchMedia(SMALL_MOBILE_MEDIA_QUERY).matches;
}

function getSmallMobileServerSnapshot(): boolean {
  return false;
}

export function App() {
  const isSmallMobile = useSyncExternalStore(
    subscribeSmallMobileQuery,
    getSmallMobileSnapshot,
    getSmallMobileServerSnapshot
  );
  const [mode, setMode] = useState<AppMode>('story');
  const [chapterMapOpen, setChapterMapOpen] = useState(false);
  const [cmdkOpen, setCmdkOpen] = useState(false);
  const [notebookFocusChapter, setNotebookFocusChapter] =
    useState<ChapterId | null>(null);
  const [visualSpotlightCardId, setVisualSpotlightCardId] = useState<
    string | null
  >(null);
  const [visualInitialScope, setVisualInitialScope] =
    useState<VisualScope | null>(null);
  const [initialEncounterId, setInitialEncounterId] = useState<string | null>(
    null
  );
  const [initialTravelSection, setInitialTravelSection] =
    useState<TravelSection | null>(null);
  const [initialNotebookVocabMode, setInitialNotebookVocabMode] =
    useState<NotebookVocabMode | null>(null);
  const [arcadeInitialSubMode, setArcadeInitialSubMode] =
    useState<ArcadeSubMode | null>(null);
  const [settings, setSettings] = useState<UserSettings>(() => loadSettings());
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());

  // Prevent repeated mistake toasts on the same challenge in a row
  const lastMistakeToastIdRef = useRef<string | null>(null);

  useEffect(() => {
    saveSettings(settings);
  }, [settings]);

  useEffect(() => {
    document.documentElement.lang = settings.lang;
  }, [settings.lang]);

  useLayoutEffect(() => {
    document.documentElement.dataset.uiStyle = settings.uiStyle;
  }, [settings.uiStyle]);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Opt-in background cloud sync (guaranteed zero Supabase calls when unconfigured)
  const [cloudUserId, setCloudUserId] = useState<string | null>(null);
  const [cloudInitialSyncedUserId, setCloudInitialSyncedUserId] = useState<
    string | null
  >(null);
  const [cloudSyncStatus, setCloudSyncStatus] = useState<CloudSyncStatus>(
    isCloudSyncConfigured ? 'signed-out' : 'offline'
  );
  const [cloudSyncError, setCloudSyncError] = useState<string | null>(null);

  const cloudProgressRef = useRef(progress);
  const cloudSettingsRef = useRef(settings);
  const activeCloudUserIdRef = useRef<string | null>(null);
  const cloudSyncStartedUserRef = useRef<string | null>(null);
  const cloudLastPushedSigRef = useRef<string>('');

  useEffect(() => {
    cloudProgressRef.current = progress;
    cloudSettingsRef.current = settings;
  }, [progress, settings]);

  const handleMergeCloudProgress = useCallback((merged: UserProgress) => {
    setProgress(sanitizeProgress(merged));
  }, []);

  const syncCloudForUser = useCallback(
    async (userId: string) => {
      if (!isCloudSyncConfigured) return;
      setCloudSyncStatus('syncing');
      setCloudSyncError(null);

      const pullRes = await pullCloudProgress(userId);
      if (activeCloudUserIdRef.current !== userId) return;

      if (!pullRes.ok) {
        setCloudSyncStatus('error');
        setCloudSyncError(pullRes.error);
        setCloudInitialSyncedUserId(userId);
        return;
      }

      const localProgress = cloudProgressRef.current;
      const localSettings = cloudSettingsRef.current;
      const finalProgress = sanitizeProgress(
        pullRes.data
          ? mergeUserProgress(localProgress, pullRes.data.progress)
          : localProgress
      );

      cloudLastPushedSigRef.current = computeCloudSyncSignature(
        finalProgress,
        localSettings
      );

      if (pullRes.data) {
        handleMergeCloudProgress(finalProgress);
      }

      const pushRes = await pushCloudProgress(
        userId,
        finalProgress,
        localSettings
      );
      if (activeCloudUserIdRef.current !== userId) return;

      setCloudInitialSyncedUserId(userId);
      if (pushRes.ok) {
        setCloudSyncStatus('synced');
      } else {
        setCloudSyncStatus('error');
        setCloudSyncError(pushRes.error);
      }
    },
    [handleMergeCloudProgress]
  );

  const handleManualCloudSync = useCallback(async () => {
    if (!isCloudSyncConfigured) return;
    const uid = activeCloudUserIdRef.current;
    if (!uid) return;
    await syncCloudForUser(uid);
  }, [syncCloudForUser]);

  useEffect(() => {
    if (!isCloudSyncConfigured) return;
    const supabase = getSupabaseClient();
    if (!supabase) return;

    let cancelled = false;

    const applySessionUserId = (nextUserId: string | null) => {
      if (cancelled) return;
      activeCloudUserIdRef.current = nextUserId;

      if (!nextUserId) {
        setCloudUserId(null);
        setCloudInitialSyncedUserId(null);
        setCloudSyncStatus('signed-out');
        setCloudSyncError(null);
        cloudSyncStartedUserRef.current = null;
        cloudLastPushedSigRef.current = '';
        return;
      }

      setCloudUserId(nextUserId);
      if (cloudSyncStartedUserRef.current !== nextUserId) {
        cloudSyncStartedUserRef.current = nextUserId;
        void syncCloudForUser(nextUserId);
      }
    };

    void supabase.auth.getSession().then(({ data }) => {
      applySessionUserId(data.session?.user?.id ?? null);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      applySessionUserId(session?.user?.id ?? null);
    });

    return () => {
      cancelled = true;
      subscription.unsubscribe();
    };
  }, [syncCloudForUser]);

  useEffect(() => {
    if (!isCloudSyncConfigured || !cloudUserId) return;
    if (cloudInitialSyncedUserId !== cloudUserId) return;

    const nextSig = computeCloudSyncSignature(progress, settings);
    if (nextSig === cloudLastPushedSigRef.current) return;

    const timerId = window.setTimeout(() => {
      if (activeCloudUserIdRef.current !== cloudUserId) return;
      setCloudSyncStatus('syncing');
      setCloudSyncError(null);
      void pushCloudProgress(cloudUserId, progress, settings).then((res) => {
        if (activeCloudUserIdRef.current !== cloudUserId) return;
        if (res.ok) {
          cloudLastPushedSigRef.current = nextSig;
          setCloudSyncStatus('synced');
        } else {
          setCloudSyncStatus('error');
          setCloudSyncError(res.error);
        }
      });
    }, CLOUD_SYNC_DEBOUNCE_MS);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [cloudInitialSyncedUserId, cloudUserId, progress, settings]);

  const updateSettings = (patch: Partial<UserSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  };

  const handleUiStyleChange = useCallback((uiStyle: UiStyle) => {
    document.documentElement.dataset.uiStyle = uiStyle;
    setSettings((prev) => (prev.uiStyle === uiStyle ? prev : { ...prev, uiStyle }));
  }, []);

  const handleConsumeFocusChapter = useCallback(() => {
    setNotebookFocusChapter(null);
  }, []);

  const handleConsumeSpotlightCard = useCallback(() => {
    setVisualSpotlightCardId(null);
  }, []);

  const handleConsumeVisualInitialScope = useCallback(() => {
    setVisualInitialScope(null);
  }, []);

  const handleConsumeInitialEncounter = useCallback(() => {
    setInitialEncounterId(null);
  }, []);

  const handleConsumeInitialTravelSection = useCallback(() => {
    setInitialTravelSection(null);
  }, []);

  const handleConsumeInitialNotebookVocabMode = useCallback(() => {
    setInitialNotebookVocabMode(null);
  }, []);

  const handleConsumeArcadeSubMode = useCallback(() => {
    setArcadeInitialSubMode(null);
  }, []);

  const handleOnboardingStartChapter = (chapter: ChapterId) => {
    stopJapaneseSpeech();
    updateSettings({
      activeChapter: chapter,
      currentChapter: chapter,
      hasCompletedOnboarding: true,
    });
    setMode('story');
  };

  const handleOnboardingGoTravel = () => {
    stopJapaneseSpeech();
    updateSettings({ hasCompletedOnboarding: true });
    setMode('travel');
  };

  const handleOnboardingGoVisual = () => {
    stopJapaneseSpeech();
    updateSettings({ hasCompletedOnboarding: true });
    setVisualInitialScope('all');
    setMode('visual');
  };

  const handleOnboardingGoScratch = () => {
    stopJapaneseSpeech();
    updateSettings({
      activeChapter: 1,
      currentChapter: 1,
      scriptLevel: 'furigana',
      hasCompletedOnboarding: true,
    });
    setMode('story');
  };

  const handleOnboardingDismiss = () => {
    updateSettings({ hasCompletedOnboarding: true });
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
    const existing = progress.srsItems[challenge.id];

    if (wasMistake) {
      const shouldToast =
        (!existing || existing.mastered) &&
        lastMistakeToastIdRef.current !== challenge.id;
      if (shouldToast) {
        lastMistakeToastIdRef.current = challenge.id;
        toast(t(UI_TEXT.toastAddedSrs, settings.lang), {
          id: `srs-mistake-${challenge.id}`,
        });
      }
    } else if (existing) {
      if (lastMistakeToastIdRef.current === challenge.id) {
        lastMistakeToastIdRef.current = null;
      }
      toast(t(UI_TEXT.toastRemovedSrs, settings.lang), {
        id: `srs-toggle-${challenge.id}`,
      });
    } else {
      toast(t(UI_TEXT.toastAddedSrs, settings.lang), {
        id: `srs-toggle-${challenge.id}`,
      });
    }

    setProgress((prev) => {
      const prevExisting = prev.srsItems[challenge.id];
      if (wasMistake) {
        return {
          ...prev,
          srsItems: {
            ...prev.srsItems,
            [challenge.id]: upsertSrsItem(prevExisting, challenge, true),
          },
        };
      }

      if (prevExisting) {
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
    if (isCorrect) {
      if (lastMistakeToastIdRef.current === challenge.id) {
        lastMistakeToastIdRef.current = null;
      }
      if (meta?.goldHanko) {
        const alreadyDone = progress.completedChallengeIds.includes(
          challenge.id
        );
        const earnedXp = (alreadyDone ? 10 : 25) * 2;
        toast.success(
          t(UI_TEXT.toastGoldHanko, settings.lang).replace(
            '{xp}',
            String(earnedXp)
          ),
          {
            id: `gold-hanko-${challenge.id}`,
          }
        );
        triggerCelebrationBurst('gold');
      }
    }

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

      return recordDailyStudyActivity({
        ...prev,
        xp: prev.xp + earnedXp,
        streak: nextStreak,
        bestStreak: Math.max(prev.bestStreak, nextStreak),
        completedChallengeIds: alreadyDone
          ? prev.completedChallengeIds
          : [...prev.completedChallengeIds, challenge.id],
        goldHankos: nextGoldHankos,
        srsItems: nextSrsItems,
      });
    });
  };

  const handleGradeSrs = (id: string, isCorrect: boolean) => {
    setProgress((prev) => {
      const item = prev.srsItems[id];
      if (!item) return prev;
      const nextStreak = isCorrect ? prev.streak + 1 : 0;
      return recordDailyStudyActivity({
        ...prev,
        xp: prev.xp + (isCorrect ? 15 : 0),
        streak: nextStreak,
        bestStreak: Math.max(prev.bestStreak, nextStreak),
        srsItems: {
          ...prev.srsItems,
          [id]: gradeSrsItem(item, isCorrect),
        },
      });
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
    const isNewStamp = Boolean(stampId && !progress.stamps.includes(stampId));
    if (isNewStamp && stampId) {
      toast.success(t(UI_TEXT.toastStampUnlocked, settings.lang), {
        id: `stamp-${stampId}`,
      });
      triggerCelebrationBurst('sakura');
    }

    setProgress((prev) => {
      const alreadySolved = prev.solvedPuzzleIds.includes(puzzleId);
      const hasStamp = stampId ? prev.stamps.includes(stampId) : true;
      if (alreadySolved && hasStamp) {
        return recordDailyStudyActivity(prev);
      }

      return recordDailyStudyActivity({
        ...prev,
        xp: prev.xp + (alreadySolved ? 0 : 20),
        solvedPuzzleIds: alreadySolved
          ? prev.solvedPuzzleIds
          : [...prev.solvedPuzzleIds, puzzleId],
        stamps:
          stampId && !hasStamp ? [...prev.stamps, stampId] : prev.stamps,
      });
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
    const isNewStamp = !progress.stamps.includes(stampId);
    if (isNewStamp) {
      toast.success(t(UI_TEXT.toastStampUnlocked, settings.lang), {
        id: `stamp-${stampId}`,
      });
      // StoryMode owns the single act-clear 'sakura'/'graduation' burst (including replays).
      if (!stampId.startsWith('act')) {
        triggerCelebrationBurst('sakura');
      }
    }

    setProgress((prev) => {
      if (prev.stamps.includes(stampId)) {
        return recordDailyStudyActivity(prev);
      }
      return recordDailyStudyActivity({
        ...prev,
        xp: prev.xp + 30,
        stamps: [...prev.stamps, stampId],
      });
    });
  };

  const handleCompleteStem = (stemId: string) => {
    setProgress((prev) => {
      const alreadyDone = prev.completedStemIds.includes(stemId);
      return recordDailyStudyActivity({
        ...prev,
        xp: prev.xp + (alreadyDone ? 5 : 15),
        completedStemIds: alreadyDone
          ? prev.completedStemIds
          : [...prev.completedStemIds, stemId],
      });
    });
  };

  const handleFinishBlitz = (score: number) => {
    setProgress((prev) => {
      const safeScore = Math.max(0, Math.floor(score));
      const bonusXp = Math.min(safeScore * 3, 60);
      const next: UserProgress = {
        ...prev,
        xp: prev.xp + bonusXp,
        bestBlitzScore: Math.max(prev.bestBlitzScore, safeScore),
      };
      return safeScore > 0 ? recordDailyStudyActivity(next) : next;
    });
  };

  const handleAwardXp = useCallback((amount: number) => {
    const safeAmount = Math.max(0, Math.floor(amount));
    if (safeAmount <= 0) return;
    setProgress((prev) =>
      recordDailyStudyActivity({
        ...prev,
        xp: prev.xp + safeAmount,
      })
    );
  }, []);

  const handleToggleMasteredScript = useCallback((scriptId: string) => {
    setProgress((prev) => {
      const exists = prev.masteredScriptIds.includes(scriptId);
      const next: UserProgress = {
        ...prev,
        masteredScriptIds: exists
          ? prev.masteredScriptIds.filter((id) => id !== scriptId)
          : [...prev.masteredScriptIds, scriptId],
      };
      return exists ? next : recordDailyStudyActivity(next);
    });
  }, []);

  const handleActiveChapterChange = (activeChapter: ChapterId) => {
    stopJapaneseSpeech();
    updateSettings({ activeChapter });
  };

  const handleCurrentChapterChange = (currentChapter: ChapterId) => {
    updateSettings({ currentChapter });
  };

  const handleToggleMasteredVisual = (cardId: string) => {
    const exists = progress.masteredVisualIds.includes(cardId);
    if (!exists) {
      toast.success(t(UI_TEXT.toastVisualMastered, settings.lang), {
        id: 'visual-mastered',
      });
    }

    setProgress((prev) => {
      const prevExists = prev.masteredVisualIds.includes(cardId);
      const next: UserProgress = {
        ...prev,
        masteredVisualIds: prevExists
          ? prev.masteredVisualIds.filter((id) => id !== cardId)
          : [...prev.masteredVisualIds, cardId],
      };
      return prevExists ? next : recordDailyStudyActivity(next);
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
      return recordDailyStudyActivity({
        ...prev,
        xp: prev.xp + 15,
        bestVisualStreak: Math.max(prev.bestVisualStreak, nextStreak),
        masteredVisualIds: alreadyMastered
          ? prev.masteredVisualIds
          : [...prev.masteredVisualIds, cardId],
      });
    });
  };

  const handleCompleteEncounter = (
    scenario: EncounterScenario,
    ending: EncounterEnding,
    playMode: EncounterPlayMode
  ) => {
    const existing = progress.encounterProgress[scenario.id];
    const isNewEnding = !existing?.unlockedEndingIds.includes(ending.id);
    const earnedXp = isNewEnding ? ending.xpReward : 10;

    if (isNewEnding) {
      toast.success(
        t(UI_TEXT.travelToastEndingUnlocked, settings.lang).replace(
          '{xp}',
          String(earnedXp)
        ),
        {
          id: `encounter-ending-${scenario.id}-${ending.id}`,
        }
      );
    } else {
      toast(
        t(UI_TEXT.travelToastReplayComplete, settings.lang).replace(
          '{xp}',
          String(earnedXp)
        ),
        {
          id: `encounter-replay-${scenario.id}-${ending.id}`,
        }
      );
    }

    setProgress((prev) => {
      const prevExisting = prev.encounterProgress[scenario.id];
      const prevNewEnding = !prevExisting?.unlockedEndingIds.includes(
        ending.id
      );
      const xpGain = prevNewEnding ? ending.xpReward : 10;

      return recordDailyStudyActivity({
        ...prev,
        xp: prev.xp + xpGain,
        encounterProgress: {
          ...prev.encounterProgress,
          [scenario.id]: recordEncounterCompletion(
            prevExisting,
            ending,
            playMode
          ),
        },
      });
    });
  };

  const handleResetProgress = () => {
    lastMistakeToastIdRef.current = null;
    setProgress({ ...DEFAULT_PROGRESS, studyDates: [], encounterProgress: {} });
  };

  const dueSrsCount = Object.values(progress.srsItems).filter((item) =>
    isSrsDue(item)
  ).length;
  const todayDateKey = getLocalDateKey();
  const effectiveDailyStreak = getEffectiveDailyStreak(progress, todayDateKey);
  const studiedToday =
    progress.lastStudyDate === todayDateKey ||
    progress.studyDates.includes(todayDateKey);

  return (
    <KanjiPeekProvider lang={settings.lang} slowAudio={settings.slowAudio}>
      <div className="app-shell">
        <HeaderHud
          mode={mode}
          onModeChange={(nextMode) => {
            stopJapaneseSpeech();
            setMode(nextMode);
          }}
          activeChapter={settings.activeChapter}
          currentChapter={settings.currentChapter}
          onSelectChapter={handleActiveChapterChange}
          onOpenChapterMap={() => setChapterMapOpen(true)}
          onOpenCommandPalette={() => setCmdkOpen(true)}
          lang={settings.lang}
          onLangChange={(lang) => updateSettings({ lang })}
          scriptLevel={settings.scriptLevel}
          onScriptChange={(scriptLevel) => updateSettings({ scriptLevel })}
          uiStyle={settings.uiStyle}
          onUiStyleChange={handleUiStyleChange}
          audioEnabled={settings.audioEnabled}
          onToggleAudio={() => {
            const next = !settings.audioEnabled;
            if (!next) {
              stopJapaneseSpeech();
            }
            updateSettings({ audioEnabled: next });
          }}
          slowAudio={settings.slowAudio}
          onToggleSlow={() =>
            updateSettings({ slowAudio: !settings.slowAudio })
          }
          xp={progress.xp}
          dueSrsCount={dueSrsCount}
          dailyStreak={effectiveDailyStreak}
          studiedToday={studiedToday}
        />

        <main className="main-content">
          {mode === 'story' && (
            <StoryMode
              key={settings.activeChapter}
              activeChapter={settings.activeChapter}
              currentChapter={settings.currentChapter}
              onChapterChange={handleActiveChapterChange}
              onSetCurrentChapter={handleCurrentChapterChange}
              lang={settings.lang}
              scriptLevel={settings.scriptLevel}
              audioEnabled={settings.audioEnabled}
              slowAudio={settings.slowAudio}
              answerMode={settings.answerMode}
              onAnswerModeChange={(answerMode) =>
                updateSettings({ answerMode })
              }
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
              spotlightCardId={visualSpotlightCardId}
              onConsumeSpotlightCard={handleConsumeSpotlightCard}
              initialScopeOverride={visualInitialScope}
              onConsumeInitialScope={handleConsumeVisualInitialScope}
            />
          )}

          {mode === 'travel' && (
            <EncountersView
              lang={settings.lang}
              scriptLevel={settings.scriptLevel}
              audioEnabled={settings.audioEnabled}
              slowAudio={settings.slowAudio}
              answerMode={settings.answerMode}
              onAnswerModeChange={(answerMode) =>
                updateSettings({ answerMode })
              }
              showTileGlosses={settings.showTileGlosses}
              onToggleTileGlosses={() =>
                updateSettings({ showTileGlosses: !settings.showTileGlosses })
              }
              playMode={settings.encounterPlayMode}
              onPlayModeChange={(encounterPlayMode) =>
                updateSettings({ encounterPlayMode })
              }
              encounterProgress={progress.encounterProgress}
              srsItems={progress.srsItems}
              onCompleteEncounter={handleCompleteEncounter}
              onSaveEncounterPhraseToSrs={handleToggleSaveSrs}
              onAwardXp={handleAwardXp}
              initialScenarioId={initialEncounterId}
              onConsumeInitialScenario={handleConsumeInitialEncounter}
              initialSection={initialTravelSection}
              onConsumeInitialSection={handleConsumeInitialTravelSection}
            />
          )}

          {mode === 'arcade' && (
            <ReviewArcade
              currentChapter={settings.currentChapter}
              lang={settings.lang}
              scriptLevel={settings.scriptLevel}
              uiStyle={settings.uiStyle}
              audioEnabled={settings.audioEnabled}
              slowAudio={settings.slowAudio}
              answerMode={settings.answerMode}
              onAnswerModeChange={(answerMode) =>
                updateSettings({ answerMode })
              }
              showTileGlosses={settings.showTileGlosses}
              onToggleTileGlosses={() =>
                updateSettings({ showTileGlosses: !settings.showTileGlosses })
              }
              progress={progress}
              onToggleSaveSrs={handleToggleSaveSrs}
              onChallengeResult={handleChallengeResult}
              onCompleteStem={handleCompleteStem}
              onFinishBlitz={handleFinishBlitz}
              onAwardScriptXp={handleAwardXp}
              masteredScriptIds={progress.masteredScriptIds}
              onToggleMasteredScript={handleToggleMasteredScript}
              initialSubMode={arcadeInitialSubMode}
              onConsumeInitialSubMode={handleConsumeArcadeSubMode}
            />
          )}

          {mode === 'notebook' && (
            <NotebookView
              activeChapter={settings.activeChapter}
              currentChapter={settings.currentChapter}
              lang={settings.lang}
              scriptLevel={settings.scriptLevel}
              audioEnabled={settings.audioEnabled}
              slowAudio={settings.slowAudio}
              answerMode={settings.answerMode}
              onAnswerModeChange={(answerMode) =>
                updateSettings({ answerMode })
              }
              showTileGlosses={settings.showTileGlosses}
              onToggleTileGlosses={() =>
                updateSettings({ showTileGlosses: !settings.showTileGlosses })
              }
              settings={settings}
              progress={progress}
              onToggleSaveSrs={handleToggleSaveSrs}
              onGradeSrs={handleGradeSrs}
              onToggleSrsMastered={handleToggleSrsMastered}
              onChallengeResult={handleChallengeResult}
              onAwardXp={handleAwardXp}
              onImportProgress={(next) => setProgress(sanitizeProgress(next))}
              onMergeCloudProgress={handleMergeCloudProgress}
              onResetProgress={handleResetProgress}
              cloudSyncStatus={cloudSyncStatus}
              cloudSyncError={cloudSyncError}
              onRequestManualCloudSync={
                isCloudSyncConfigured ? handleManualCloudSync : undefined
              }
              focusChapter={notebookFocusChapter}
              onConsumeFocusChapter={handleConsumeFocusChapter}
              initialVocabMode={initialNotebookVocabMode}
              onConsumeInitialVocabMode={handleConsumeInitialNotebookVocabMode}
            />
          )}
        </main>
      </div>

      <AutoplayUnlockPill
        lang={settings.lang}
        audioEnabled={settings.audioEnabled}
      />

      <OnboardingModal
        open={!settings.hasCompletedOnboarding}
        lang={settings.lang}
        scriptLevel={settings.scriptLevel}
        onLangChange={(lang) => updateSettings({ lang })}
        onStartChapter={handleOnboardingStartChapter}
        onGoTravel={handleOnboardingGoTravel}
        onGoVisual={handleOnboardingGoVisual}
        onGoScratch={handleOnboardingGoScratch}
        onDismiss={handleOnboardingDismiss}
      />

      <ChapterMapModal
        open={chapterMapOpen}
        onClose={() => setChapterMapOpen(false)}
        lang={settings.lang}
        scriptLevel={settings.scriptLevel}
        activeChapter={settings.activeChapter}
        currentChapter={settings.currentChapter}
        progress={progress}
        onSelectChapter={(chapter) => {
          handleActiveChapterChange(chapter);
          if (mode === 'travel') {
            setMode('story');
          }
        }}
        onSetCurrentChapter={handleCurrentChapterChange}
      />

      <CommandPalette
        open={cmdkOpen}
        onOpenChange={setCmdkOpen}
        lang={settings.lang}
        scriptLevel={settings.scriptLevel}
        uiStyle={settings.uiStyle}
        onUiStyleChange={handleUiStyleChange}
        audioEnabled={settings.audioEnabled}
        slowAudio={settings.slowAudio}
        currentChapter={settings.currentChapter}
        onSelectChapter={(chapter) => {
          setChapterMapOpen(false);
          handleActiveChapterChange(chapter);
          setMode('story');
        }}
        onJumpToGrammar={(chapter) => {
          setChapterMapOpen(false);
          handleActiveChapterChange(chapter);
          setNotebookFocusChapter(chapter);
          setMode('notebook');
        }}
        onJumpToVisualCard={(cardId) => {
          setChapterMapOpen(false);
          stopJapaneseSpeech();
          setVisualSpotlightCardId(cardId);
          setMode('visual');
        }}
        onJumpToEncounter={(scenarioId) => {
          setChapterMapOpen(false);
          stopJapaneseSpeech();
          setInitialTravelSection(null);
          setInitialEncounterId(scenarioId);
          setMode('travel');
        }}
        onOpenRealJapanese={(phraseToSpeak?: JpPhrase) => {
          setChapterMapOpen(false);
          setInitialEncounterId(null);
          setInitialTravelSection('real-jp');
          if (!phraseToSpeak) {
            stopJapaneseSpeech();
          } else if (mode !== 'travel') {
            window.setTimeout(() => {
              speakJapanese(phraseToSpeak, {
                slow: settings.slowAudio,
                enabled: true,
              });
            }, 60);
          }
          setMode('travel');
        }}
        onOpenVocabTrainer={() => {
          setChapterMapOpen(false);
          stopJapaneseSpeech();
          setNotebookFocusChapter(null);
          setInitialNotebookVocabMode('train');
          setMode('notebook');
        }}
        onNavigateMode={(nextMode, arcadeSubMode) => {
          setChapterMapOpen(false);
          stopJapaneseSpeech();
          if (nextMode === 'arcade' && arcadeSubMode) {
            setArcadeInitialSubMode(arcadeSubMode);
          }
          setMode(nextMode);
        }}
      />

      <Toaster
        position={isSmallMobile ? 'top-center' : 'bottom-right'}
        containerAriaLabel={t(UI_TEXT.ariaNotifications, settings.lang)}
        offset={
          isSmallMobile
            ? {
                top: 'calc(60px + env(safe-area-inset-top, 0px))',
                bottom: 'calc(76px + env(safe-area-inset-bottom, 0px))',
              }
            : undefined
        }
        mobileOffset={{
          top: 'calc(60px + env(safe-area-inset-top, 0px))',
          bottom: 'calc(76px + env(safe-area-inset-bottom, 0px))',
        }}
        toastOptions={{ className: 'matta-toast' }}
        visibleToasts={3}
      />
    </KanjiPeekProvider>
  );
}

export default App;

