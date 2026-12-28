import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Award,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  Eye,
  EyeOff,
  Layers,
  Lock,
  MapPin,
  MessageCircle,
  Mic,
  MicOff,
  RotateCcw,
  Sparkles,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import type {
  ChoiceTone,
  EncounterCategory,
  EncounterChoice,
  EncounterDifficulty,
  EncounterEnding,
  EncounterKeyPhrase,
  EncounterNode,
  EncounterPlayMode,
  EncounterScenario,
  EndingTier,
  NpcMood,
  ScenarioSaveState,
} from '../types/encounters';
import type {
  AnswerMode,
  BilingualText,
  GrammarChallenge,
  JpPhrase,
  Lang,
  ScriptLevel,
  SrsItem,
} from '../types/game';
import { ENCOUNTER_SCENARIOS, getEncounterById } from '../data/encounters';
import { REAL_JP_EXPRESSIONS } from '../data/realJapanese';
import { UI_TEXT, t } from '../i18n/ui';
import { resolveAssetUrl } from '../utils/assets';
import { triggerCelebrationBurst } from '../utils/celebration';
import {
  choiceToGrammarChallenge,
  countUnlockedEndings,
  getScenarioEndingCount,
  keyPhraseToGrammarChallenge,
} from '../utils/encounterHelpers';
import { speakJapanese, stopJapaneseSpeech } from '../utils/speech';
import {
  getVoiceErrorMessage,
  isSpeechRecognitionSupported,
  matchSpokenChoice,
  startJapaneseRecognition,
  type JapaneseRecognitionHandle,
  type VoiceRecognitionErrorCode,
} from '../utils/speechRecognition';
import { JpText } from './JpText';
import { RealJapaneseView } from './RealJapaneseView';
import { RichTextJp } from './RichTextJp';
import { TileBuilder } from './TileBuilder';
import { VoicePracticeButton } from './VoicePracticeButton';
import '../styles/encounters.css';

export type TravelSection = 'scenarios' | 'real-jp';

const NOOP_AWARD_XP = (): void => undefined;

export interface EncountersViewProps {
  lang: Lang;
  scriptLevel: ScriptLevel;
  audioEnabled: boolean;
  slowAudio: boolean;
  answerMode: AnswerMode;
  onAnswerModeChange: (mode: AnswerMode) => void;
  showTileGlosses: boolean;
  onToggleTileGlosses: () => void;
  playMode: EncounterPlayMode;
  onPlayModeChange: (mode: EncounterPlayMode) => void;
  encounterProgress: Record<string, ScenarioSaveState>;
  srsItems?: Record<string, SrsItem>;
  onCompleteEncounter: (
    scenario: EncounterScenario,
    ending: EncounterEnding,
    playMode: EncounterPlayMode
  ) => void;
  onSaveEncounterPhraseToSrs: (
    challenge: GrammarChallenge,
    wasMistake: boolean
  ) => void;
  onAwardXp?: (amount: number) => void;
  initialScenarioId?: string | null;
  onConsumeInitialScenario?: () => void;
  initialSection?: TravelSection | null;
  onConsumeInitialSection?: () => void;
}

type CategoryFilter = 'all' | EncounterCategory;

interface PathStep {
  nodeId: string;
  stepNumber: number;
  npcLine: JpPhrase;
  npcTranslation: BilingualText;
  choice: EncounterChoice;
}

const CATEGORY_TABS: Array<{
  id: CategoryFilter;
  labelKey:
    | 'travelCatAll'
    | 'travelCatTransit'
    | 'travelCatFood'
    | 'travelCatSocial'
    | 'travelCatDaily';
}> = [
  { id: 'all', labelKey: 'travelCatAll' },
  { id: 'transit', labelKey: 'travelCatTransit' },
  { id: 'food', labelKey: 'travelCatFood' },
  { id: 'social', labelKey: 'travelCatSocial' },
  { id: 'daily', labelKey: 'travelCatDaily' },
];

function getCategoryLabel(category: EncounterCategory, lang: Lang): string {
  switch (category) {
    case 'transit':
      return t(UI_TEXT.travelCatTransit, lang);
    case 'food':
      return t(UI_TEXT.travelCatFood, lang);
    case 'social':
      return t(UI_TEXT.travelCatSocial, lang);
    case 'daily':
      return t(UI_TEXT.travelCatDaily, lang);
  }
}

function getDifficultyLabel(
  difficulty: EncounterDifficulty,
  lang: Lang
): string {
  switch (difficulty) {
    case 'survival':
      return t(UI_TEXT.travelDiffSurvival, lang);
    case 'everyday':
      return t(UI_TEXT.travelDiffEveryday, lang);
    case 'nuanced':
      return t(UI_TEXT.travelDiffNuanced, lang);
  }
}

function getToneLabel(tone: ChoiceTone, lang: Lang): string {
  switch (tone) {
    case 'polite':
      return t(UI_TEXT.travelTonePolite, lang);
    case 'warm':
      return t(UI_TEXT.travelToneWarm, lang);
    case 'direct':
      return t(UI_TEXT.travelToneDirect, lang);
    case 'casual':
      return t(UI_TEXT.travelToneCasual, lang);
    case 'playful':
      return t(UI_TEXT.travelTonePlayful, lang);
  }
}

function getMoodLabel(mood: NpcMood, lang: Lang): string {
  switch (mood) {
    case 'neutral':
      return t(UI_TEXT.travelMoodNeutral, lang);
    case 'warm':
      return t(UI_TEXT.travelMoodWarm, lang);
    case 'curious':
      return t(UI_TEXT.travelMoodCurious, lang);
    case 'hesitant':
      return t(UI_TEXT.travelMoodHesitant, lang);
    case 'delighted':
      return t(UI_TEXT.travelMoodDelighted, lang);
  }
}

function getEndingTierLabel(tier: EndingTier, lang: Lang): string {
  switch (tier) {
    case 'gold':
      return t(UI_TEXT.travelEndingGold, lang);
    case 'silver':
      return t(UI_TEXT.travelEndingSilver, lang);
    case 'detour':
      return t(UI_TEXT.travelEndingDetour, lang);
  }
}

function formatRapportDelta(delta: -1 | 0 | 1 | 2): string {
  if (delta > 0) return `+${delta} 空気`;
  if (delta < 0) return `${delta} 空気`;
  return '±0 空気';
}

function getRapportStatus(rapport: number): {
  level: number;
  tone: 'guarded' | 'steady' | 'warm';
  labelKey: 'travelRapportGuarded' | 'travelRapportSteady' | 'travelRapportWarm';
} {
  // Center baseline at 3/5 dots so both positive warmth and cautious dips feel visible
  const level = Math.max(1, Math.min(5, 3 + rapport));
  if (rapport >= 2) {
    return { level, tone: 'warm', labelKey: 'travelRapportWarm' };
  }
  if (rapport <= -1) {
    return { level, tone: 'guarded', labelKey: 'travelRapportGuarded' };
  }
  return { level, tone: 'steady', labelKey: 'travelRapportSteady' };
}

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function seededShuffleArray<T>(items: readonly T[], seed: number): T[] {
  const arr = [...items];
  let s = seed >>> 0 || 1;
  for (let i = arr.length - 1; i > 0; i--) {
    s = (s + 0x6d2b79f5) >>> 0;
    let tVal = Math.imul(s ^ (s >>> 15), 1 | s);
    tVal = (tVal + Math.imul(tVal ^ (tVal >>> 7), 61 | tVal)) ^ tVal;
    const rand = ((tVal ^ (tVal >>> 14)) >>> 0) / 4294967296;
    const j = Math.floor(rand * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

type VoiceChoiceFeedback =
  | { kind: 'matched'; transcript: string }
  | { kind: 'nomatch'; transcript: string }
  | { kind: 'error'; code: VoiceRecognitionErrorCode };

interface VoiceChoiceState {
  contextKey: string;
  isListening: boolean;
  interimText: string;
  feedback: VoiceChoiceFeedback | null;
}

interface TravelKeyPhraseCardProps {
  kp: EncounterKeyPhrase;
  lang: Lang;
  scriptLevel: ScriptLevel;
  slowAudio: boolean;
  isSaved: boolean;
  onSave: () => void;
}

const TravelKeyPhraseCard: React.FC<TravelKeyPhraseCardProps> = ({
  kp,
  lang,
  scriptLevel,
  slowAudio,
  isSaved,
  onSave,
}) => {
  const [voiceSlot, setVoiceSlot] = useState<HTMLDivElement | null>(null);

  return (
    <div className="travel-phrase-card">
      <div className="travel-phrase-jp">
        <JpText phrase={kp.jp} scriptLevel={scriptLevel} />
      </div>
      <div className="travel-phrase-meaning">{t(kp.meaning, lang)}</div>
      <p className="travel-phrase-note">
        <RichTextJp text={t(kp.note, lang)} scriptLevel={scriptLevel} />
      </p>
      <div className="travel-phrase-actions">
        <button
          type="button"
          className="audio-btn"
          aria-label={t(UI_TEXT.ariaListen, lang)}
          onClick={() =>
            speakJapanese(kp.jp, {
              slow: slowAudio,
              enabled: true,
            })
          }
        >
          <Volume2 size={13} aria-hidden="true" />
          <span>{t(UI_TEXT.listen, lang)}</span>
        </button>
        <VoicePracticeButton
          target={kp.jp}
          lang={lang}
          scriptLevel={scriptLevel}
          slowAudio={slowAudio}
          compact={true}
          resultContainer={voiceSlot}
        />
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          aria-pressed={isSaved}
          onClick={onSave}
        >
          {isSaved ? (
            <>
              <BookmarkCheck
                size={13}
                color="var(--matcha)"
                aria-hidden="true"
              />
              <span>{t(UI_TEXT.travelSavedToSrs, lang)}</span>
            </>
          ) : (
            <>
              <Bookmark size={13} aria-hidden="true" />
              <span>{t(UI_TEXT.travelSaveToSrs, lang)}</span>
            </>
          )}
        </button>
      </div>
      <div ref={setVoiceSlot} className="travel-voice-slot" />
    </div>
  );
};

export const EncountersView: React.FC<EncountersViewProps> = ({
  lang,
  scriptLevel,
  audioEnabled,
  slowAudio,
  answerMode,
  onAnswerModeChange,
  showTileGlosses,
  onToggleTileGlosses,
  playMode,
  onPlayModeChange,
  encounterProgress,
  srsItems = {},
  onCompleteEncounter,
  onSaveEncounterPhraseToSrs,
  onAwardXp,
  initialScenarioId,
  onConsumeInitialScenario,
  initialSection,
  onConsumeInitialSection,
}) => {
  const [section, setSection] = useState<TravelSection>(() =>
    initialScenarioId && getEncounterById(initialScenarioId)
      ? 'scenarios'
      : (initialSection ?? 'scenarios')
  );
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [activeScenarioId, setActiveScenarioId] = useState<string | null>(() =>
    initialScenarioId && getEncounterById(initialScenarioId)
      ? initialScenarioId
      : null
  );
  const [currentNodeId, setCurrentNodeId] = useState<string>(() => {
    const initial = initialScenarioId
      ? getEncounterById(initialScenarioId)
      : undefined;
    return initial ? initial.startNodeId : '';
  });
  const [rapport, setRapport] = useState(0);
  const [pathHistory, setPathHistory] = useState<PathStep[]>([]);
  const [resolvedChoice, setResolvedChoice] = useState<EncounterChoice | null>(
    null
  );
  const [resolvedViaPractice, setResolvedViaPractice] = useState(false);
  const [selectedPracticeChoice, setSelectedPracticeChoice] =
    useState<EncounterChoice | null>(null);
  const [showNpcTranslation, setShowNpcTranslation] = useState(true);
  const [recapOpen, setRecapOpen] = useState(true);
  const [runNonce, setRunNonce] = useState(0);

  const [npcVoiceSlot, setNpcVoiceSlot] = useState<HTMLDivElement | null>(null);
  const [closingVoiceSlot, setClosingVoiceSlot] =
    useState<HTMLDivElement | null>(null);
  const [resolvedVoiceSlot, setResolvedVoiceSlot] =
    useState<HTMLDivElement | null>(null);
  const [voiceChoiceState, setVoiceChoiceState] = useState<VoiceChoiceState>({
    contextKey: '',
    isListening: false,
    interimText: '',
    feedback: null,
  });

  const speechRecognitionSupported = isSpeechRecognitionSupported();
  const lastSpokenKeyRef = useRef<string | null>(null);
  const completedEndingRunRef = useRef<string | null>(null);
  const endingStampRef = useRef<HTMLDivElement | null>(null);
  const voiceChoiceHandleRef = useRef<JapaneseRecognitionHandle | null>(null);
  const voiceChoiceSeqRef = useRef(0);

  // Handle direct jumps from ⌘K Command Palette without setState inside useEffect
  const [prevInitialScenarioId, setPrevInitialScenarioId] = useState<
    string | null
  >(initialScenarioId ?? null);

  if ((initialScenarioId ?? null) !== prevInitialScenarioId) {
    setPrevInitialScenarioId(initialScenarioId ?? null);
    if (initialScenarioId) {
      const target = getEncounterById(initialScenarioId);
      if (target) {
        setSection('scenarios');
        setActiveScenarioId(target.id);
        setCurrentNodeId(target.startNodeId);
        setRapport(0);
        setPathHistory([]);
        setResolvedChoice(null);
        setResolvedViaPractice(false);
        setSelectedPracticeChoice(null);
        setShowNpcTranslation(true);
        setRecapOpen(true);
        setRunNonce((n) => n + 1);
      }
    }
  }

  const [prevInitialSection, setPrevInitialSection] =
    useState<TravelSection | null>(initialSection ?? null);

  if ((initialSection ?? null) !== prevInitialSection) {
    setPrevInitialSection(initialSection ?? null);
    if (initialSection) {
      setSection(initialSection);
      if (initialSection === 'real-jp') {
        setActiveScenarioId(null);
        setCurrentNodeId('');
        setResolvedChoice(null);
        setSelectedPracticeChoice(null);
      }
    }
  }

  useEffect(() => {
    if (!initialScenarioId) return;
    onConsumeInitialScenario?.();
  }, [initialScenarioId, onConsumeInitialScenario]);

  useEffect(() => {
    if (!initialSection) return;
    onConsumeInitialSection?.();
  }, [initialSection, onConsumeInitialSection]);

  // Stop speech cleanly when unmounting the view
  useEffect(() => {
    return () => {
      stopJapaneseSpeech();
    };
  }, []);

  const orderedScenarios = useMemo(
    () => [...ENCOUNTER_SCENARIOS].sort((a, b) => a.order - b.order),
    []
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryFilter, number> = {
      all: orderedScenarios.length,
      transit: 0,
      food: 0,
      social: 0,
      daily: 0,
    };
    for (const s of orderedScenarios) {
      counts[s.category] += 1;
    }
    return counts;
  }, [orderedScenarios]);

  const filteredScenarios = useMemo(
    () =>
      categoryFilter === 'all'
        ? orderedScenarios
        : orderedScenarios.filter((s) => s.category === categoryFilter),
    [orderedScenarios, categoryFilter]
  );

  const hubStats = useMemo(() => {
    const totalScenarios = orderedScenarios.length;
    let exploredScenarios = 0;
    let totalEndings = 0;

    for (const scenario of orderedScenarios) {
      totalEndings += getScenarioEndingCount(scenario);
      const save = encounterProgress[scenario.id];
      if (save && (save.plays > 0 || save.unlockedEndingIds.length > 0)) {
        exploredScenarios += 1;
      }
    }

    const unlockedEndings = countUnlockedEndings({ encounterProgress });
    return {
      exploredScenarios,
      totalScenarios,
      unlockedEndings,
      totalEndings,
    };
  }, [orderedScenarios, encounterProgress]);

  const activeScenario: EncounterScenario | null = useMemo(() => {
    if (!activeScenarioId) return null;
    return getEncounterById(activeScenarioId) ?? null;
  }, [activeScenarioId]);

  const currentNode: EncounterNode | null = useMemo(() => {
    if (!activeScenario) return null;
    return activeScenario.nodes[currentNodeId] ?? null;
  }, [activeScenario, currentNodeId]);

  const displayedChoices: EncounterChoice[] = useMemo(() => {
    if (!activeScenario || !currentNode) return [];
    return seededShuffleArray(
      currentNode.choices,
      hashString(`${activeScenario.id}:${currentNode.id}:${runNonce}`)
    );
  }, [activeScenario, currentNode, runNonce]);

  const activeEnding: EncounterEnding | null = useMemo(() => {
    if (!activeScenario) return null;
    return activeScenario.endings[currentNodeId] ?? null;
  }, [activeScenario, currentNodeId]);

  const maxStepNumber = useMemo(() => {
    if (!activeScenario) return 1;
    const steps = Object.values(activeScenario.nodes).map((n) => n.stepNumber);
    return steps.length > 0 ? Math.max(...steps) : 1;
  }, [activeScenario]);

  const startScenario = useCallback((scenario: EncounterScenario) => {
    stopJapaneseSpeech();
    lastSpokenKeyRef.current = null;
    completedEndingRunRef.current = null;
    setActiveScenarioId(scenario.id);
    setCurrentNodeId(scenario.startNodeId);
    setRapport(0);
    setPathHistory([]);
    setResolvedChoice(null);
    setResolvedViaPractice(false);
    setSelectedPracticeChoice(null);
    setShowNpcTranslation(true);
    setRecapOpen(true);
    setRunNonce((n) => n + 1);
  }, []);

  const handleBackToHub = useCallback(() => {
    stopJapaneseSpeech();
    lastSpokenKeyRef.current = null;
    completedEndingRunRef.current = null;
    setActiveScenarioId(null);
    setCurrentNodeId('');
    setResolvedChoice(null);
    setResolvedViaPractice(false);
    setSelectedPracticeChoice(null);
  }, []);

  const handleSwitchPlayMode = useCallback(
    (nextMode: EncounterPlayMode) => {
      if (nextMode === playMode) return;
      onPlayModeChange(nextMode);
      // If user switches mid-turn before locking in a choice, reset partial practice selection
      if (!resolvedChoice) {
        setSelectedPracticeChoice(null);
      }
    },
    [playMode, onPlayModeChange, resolvedChoice]
  );

  // Auto-play NPC line when entering a new node or ending
  useEffect(() => {
    if (!activeScenario || !audioEnabled) return;

    const targetPhrase = activeEnding
      ? activeEnding.closingLine
      : currentNode?.npcLine;
    if (!targetPhrase) return;

    const key = activeEnding
      ? `${activeScenario.id}:ending:${activeEnding.id}:${runNonce}`
      : `${activeScenario.id}:node:${currentNode?.id}:${runNonce}`;

    if (lastSpokenKeyRef.current === key) return;
    lastSpokenKeyRef.current = key;

    speakJapanese(targetPhrase, {
      slow: slowAudio,
      enabled: true,
      voiceGender: activeScenario.npc.voice,
      delayMs: 380,
    });
  }, [
    activeScenario,
    activeEnding,
    currentNode,
    audioEnabled,
    slowAudio,
    runNonce,
  ]);

  // Persist completion and trigger celebration burst once per ending reached
  useEffect(() => {
    if (!activeScenario || !activeEnding) return;
    const runKey = `${activeScenario.id}:${activeEnding.id}:${runNonce}`;
    if (completedEndingRunRef.current === runKey) return;
    completedEndingRunRef.current = runKey;

    onCompleteEncounter(activeScenario, activeEnding, playMode);

    if (activeEnding.tier === 'gold') {
      triggerCelebrationBurst('gold', endingStampRef.current);
    } else if (activeEnding.tier === 'silver') {
      triggerCelebrationBurst('sakura', endingStampRef.current);
    }
  }, [
    activeScenario,
    activeEnding,
    runNonce,
    playMode,
    onCompleteEncounter,
  ]);

  const voiceChoiceContextKey = `${activeScenarioId ?? ''}|${currentNode?.id ?? ''}|${playMode}|${activeEnding?.id ?? ''}|${runNonce}`;
  const isVoiceChoiceContextCurrent =
    voiceChoiceState.contextKey === voiceChoiceContextKey;
  const isVoiceChoiceListening =
    isVoiceChoiceContextCurrent && voiceChoiceState.isListening;
  const voiceChoiceInterim = isVoiceChoiceContextCurrent
    ? voiceChoiceState.interimText
    : '';
  const voiceChoiceFeedback = isVoiceChoiceContextCurrent
    ? voiceChoiceState.feedback
    : null;

  // Abort active voice choice recognition whenever node, scenario, mode, ending, or mount changes
  useEffect(() => {
    return () => {
      voiceChoiceSeqRef.current += 1;
      if (voiceChoiceHandleRef.current) {
        const current = voiceChoiceHandleRef.current;
        voiceChoiceHandleRef.current = null;
        current.abort();
      }
    };
  }, [voiceChoiceContextKey]);

  const handleFlowPickChoice = useCallback(
    (choice: EncounterChoice, voiceTranscript?: string) => {
      if (!currentNode) return;
      if (voiceChoiceHandleRef.current) {
        voiceChoiceSeqRef.current += 1;
        const current = voiceChoiceHandleRef.current;
        voiceChoiceHandleRef.current = null;
        current.abort();
      }
      setVoiceChoiceState({
        contextKey: voiceChoiceContextKey,
        isListening: false,
        interimText: '',
        feedback: voiceTranscript
          ? { kind: 'matched', transcript: voiceTranscript }
          : null,
      });
      setResolvedChoice(choice);
      setResolvedViaPractice(false);
      setRapport((prev) => prev + choice.rapportDelta);
      setPathHistory((prev) => [
        ...prev,
        {
          nodeId: currentNode.id,
          stepNumber: currentNode.stepNumber,
          npcLine: currentNode.npcLine,
          npcTranslation: currentNode.npcTranslation,
          choice,
        },
      ]);

      if (audioEnabled) {
        speakJapanese(choice.jp, {
          slow: slowAudio,
          enabled: true,
        });
      }
    },
    [currentNode, voiceChoiceContextKey, audioEnabled, slowAudio]
  );

  const handleToggleVoiceChoice = useCallback(() => {
    if (!speechRecognitionSupported || !currentNode || resolvedChoice || activeEnding) {
      return;
    }

    if (voiceChoiceHandleRef.current) {
      voiceChoiceHandleRef.current.stop();
      return;
    }

    const seq = ++voiceChoiceSeqRef.current;
    const keySnapshot = voiceChoiceContextKey;
    const choicesSnapshot = displayedChoices;

    setVoiceChoiceState({
      contextKey: keySnapshot,
      isListening: true,
      interimText: '',
      feedback: null,
    });

    voiceChoiceHandleRef.current = startJapaneseRecognition({
      onInterim: (transcript) => {
        if (seq !== voiceChoiceSeqRef.current) return;
        setVoiceChoiceState((prev) =>
          prev.contextKey === keySnapshot
            ? { ...prev, interimText: transcript }
            : prev
        );
      },
      onResult: (alternatives) => {
        if (seq !== voiceChoiceSeqRef.current) return;
        const match = matchSpokenChoice(alternatives, choicesSnapshot);
        if (match.matchedChoice) {
          const heard = match.bestTranscript || alternatives[0] || '';
          handleFlowPickChoice(match.matchedChoice, heard);
        } else {
          setVoiceChoiceState((prev) =>
            prev.contextKey === keySnapshot
              ? {
                  ...prev,
                  interimText: '',
                  feedback: {
                    kind: 'nomatch',
                    transcript: match.bestTranscript || alternatives[0] || '',
                  },
                }
              : prev
          );
        }
      },
      onError: (code) => {
        if (seq !== voiceChoiceSeqRef.current || code === 'aborted') return;
        setVoiceChoiceState((prev) =>
          prev.contextKey === keySnapshot
            ? {
                ...prev,
                interimText: '',
                feedback: { kind: 'error', code },
              }
            : prev
        );
      },
      onEnd: () => {
        if (seq !== voiceChoiceSeqRef.current) return;
        voiceChoiceHandleRef.current = null;
        setVoiceChoiceState((prev) =>
          prev.contextKey === keySnapshot
            ? { ...prev, isListening: false }
            : prev
        );
      },
    });
  }, [
    speechRecognitionSupported,
    currentNode,
    displayedChoices,
    resolvedChoice,
    activeEnding,
    voiceChoiceContextKey,
    handleFlowPickChoice,
  ]);

  const handleDismissVoiceChoiceFeedback = useCallback(() => {
    setVoiceChoiceState((prev) => ({
      ...prev,
      feedback: null,
    }));
  }, []);

  const handlePracticeSolved = useCallback(
    (choice: EncounterChoice) => {
      if (!currentNode) return;
      setResolvedChoice(choice);
      setResolvedViaPractice(true);
      setSelectedPracticeChoice(null);
      setRapport((prev) => prev + choice.rapportDelta);
      setPathHistory((prev) => [
        ...prev,
        {
          nodeId: currentNode.id,
          stepNumber: currentNode.stepNumber,
          npcLine: currentNode.npcLine,
          npcTranslation: currentNode.npcTranslation,
          choice,
        },
      ]);
    },
    [currentNode]
  );

  const handleAdvanceFromResolved = useCallback(() => {
    if (!resolvedChoice) return;
    const nextId = resolvedChoice.nextNodeId;
    setResolvedChoice(null);
    setResolvedViaPractice(false);
    setSelectedPracticeChoice(null);
    setCurrentNodeId(nextId);
  }, [resolvedChoice]);

  // Allow pressing Enter to advance cleanly from the Cultural Tip panel
  useEffect(() => {
    if (!resolvedChoice) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.defaultPrevented ||
        event.isComposing ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        event.key !== 'Enter'
      ) {
        return;
      }
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName;
      if (
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        tag === 'SELECT' ||
        target?.isContentEditable ||
        Boolean(target?.closest('button, a, [role="button"], [role="tab"]'))
      ) {
        return;
      }
      if (document.querySelector('[role="dialog"], [role="alertdialog"]')) {
        return;
      }
      event.preventDefault();
      handleAdvanceFromResolved();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [resolvedChoice, handleAdvanceFromResolved]);

  const practiceChallenge = useMemo(() => {
    if (!activeScenario || !currentNode || !selectedPracticeChoice) return null;
    return choiceToGrammarChallenge(
      activeScenario,
      currentNode,
      selectedPracticeChoice
    );
  }, [activeScenario, currentNode, selectedPracticeChoice]);

  const resolvedChallengeForSrs = useMemo(() => {
    if (!activeScenario || !currentNode || !resolvedChoice) return null;
    return choiceToGrammarChallenge(activeScenario, currentNode, resolvedChoice);
  }, [activeScenario, currentNode, resolvedChoice]);

  const nextScenario = useMemo(() => {
    if (!activeScenario || orderedScenarios.length < 2) return null;
    const idx = orderedScenarios.findIndex((s) => s.id === activeScenario.id);
    if (idx < 0) return null;
    return orderedScenarios[(idx + 1) % orderedScenarios.length];
  }, [activeScenario, orderedScenarios]);

  /* ==========================================================================
     RENDER: SCENARIO LIBRARY / HUB VIEW
     ========================================================================== */
  if (!activeScenario) {
    const exploredLabel = t(UI_TEXT.travelExploredCount, lang)
      .replace('{explored}', String(hubStats.exploredScenarios))
      .replace('{total}', String(hubStats.totalScenarios));
    const endingsLabel = t(UI_TEXT.travelEndingsTotalCount, lang)
      .replace('{unlocked}', String(hubStats.unlockedEndings))
      .replace('{total}', String(hubStats.totalEndings));

    return (
      <section className="travel-view" aria-label={t(UI_TEXT.travelTitle, lang)}>
        <div
          className="travel-section-tabs"
          role="tablist"
          aria-label={t(UI_TEXT.ariaTravelSectionTabs, lang)}
        >
          <button
            id="btn-travel-tab-scenarios"
            type="button"
            role="tab"
            aria-selected={section === 'scenarios'}
            className={`travel-section-tab ${section === 'scenarios' ? 'is-active' : ''}`}
            onClick={() => {
              if (section === 'scenarios') return;
              stopJapaneseSpeech();
              setSection('scenarios');
            }}
          >
            <Compass size={15} aria-hidden="true" />
            <span>
              {t(UI_TEXT.travelTabScenarios, lang)} ({orderedScenarios.length})
            </span>
          </button>
          <button
            id="btn-travel-tab-realjp"
            type="button"
            role="tab"
            aria-selected={section === 'real-jp'}
            className={`travel-section-tab ${section === 'real-jp' ? 'is-active' : ''}`}
            onClick={() => {
              if (section === 'real-jp') return;
              stopJapaneseSpeech();
              setSection('real-jp');
            }}
          >
            <MessageCircle size={15} aria-hidden="true" />
            <span>
              {t(UI_TEXT.travelTabRealJp, lang)} ({REAL_JP_EXPRESSIONS.length})
            </span>
          </button>
        </div>

        {section === 'real-jp' ? (
          <RealJapaneseView
            lang={lang}
            scriptLevel={scriptLevel}
            audioEnabled={audioEnabled}
            slowAudio={slowAudio}
            srsItems={srsItems}
            onSavePhraseToSrs={onSaveEncounterPhraseToSrs}
            onAwardXp={onAwardXp ?? NOOP_AWARD_XP}
          />
        ) : (
          <>
        <header className="travel-hub-header">
          <div className="travel-hub-copy">
            <div className="travel-hub-title-row">
              <h2 className="page-title">{t(UI_TEXT.travelTitle, lang)}</h2>
              <span className="travel-stats-pill">
                <strong>{exploredLabel}</strong>
                <span className="travel-stats-dot" aria-hidden="true">
                  ·
                </span>
                <span>{endingsLabel}</span>
              </span>
            </div>
            <p className="page-subtitle">{t(UI_TEXT.travelSubtitle, lang)}</p>
          </div>

          <div className="travel-mode-toggle-wrap">
            <div
              className="travel-mode-seg"
              role="group"
              aria-label={t(UI_TEXT.ariaTravelPlayMode, lang)}
            >
              <button
                id="travel-mode-flow"
                type="button"
                aria-pressed={playMode === 'flow'}
                className={`travel-mode-btn ${playMode === 'flow' ? 'is-active' : ''}`}
                onClick={() => onPlayModeChange('flow')}
              >
                <MessageCircle size={14} aria-hidden="true" />
                <span>{t(UI_TEXT.travelModeFlow, lang)}</span>
              </button>
              <button
                id="travel-mode-practice"
                type="button"
                aria-pressed={playMode === 'practice'}
                className={`travel-mode-btn ${playMode === 'practice' ? 'is-active' : ''}`}
                onClick={() => onPlayModeChange('practice')}
              >
                <Layers size={14} aria-hidden="true" />
                <span>{t(UI_TEXT.travelModePractice, lang)}</span>
              </button>
            </div>
            <p className="travel-mode-hint">
              {playMode === 'flow'
                ? t(UI_TEXT.travelModeFlowHint, lang)
                : t(UI_TEXT.travelModePracticeHint, lang)}
            </p>
          </div>
        </header>

        <div
          className="travel-category-bar"
          role="group"
          aria-label={t(UI_TEXT.ariaTravelCategories, lang)}
        >
          {CATEGORY_TABS.map((cat) => {
            const active = categoryFilter === cat.id;
            return (
              <button
                key={cat.id}
                id={`travel-cat-${cat.id}`}
                type="button"
                aria-pressed={active}
                className={`travel-category-chip ${active ? 'is-active' : ''}`}
                onClick={() => setCategoryFilter(cat.id)}
              >
                <span>{t(UI_TEXT[cat.labelKey], lang)}</span>
                <span className="travel-cat-count">
                  {categoryCounts[cat.id]}
                </span>
              </button>
            );
          })}
        </div>

        {filteredScenarios.length === 0 ? (
          <div className="travel-empty-state">
            {t(UI_TEXT.travelEmptyCategory, lang)}
          </div>
        ) : (
          <div className="travel-grid">
            {filteredScenarios.map((scenario) => {
              const save = encounterProgress[scenario.id];
              const totalEndings = getScenarioEndingCount(scenario);
              const unlockedIds = save?.unlockedEndingIds ?? [];
              const foundCount = unlockedIds.length;
              const bestTier = save?.bestTier;

              return (
                <button
                  key={scenario.id}
                  id={`travel-card-${scenario.id}`}
                  type="button"
                  className="travel-card"
                  onClick={() => startScenario(scenario)}
                >
                  <div className="travel-card-banner">
                    <img
                      src={resolveAssetUrl(scenario.backgroundUrl)}
                      alt=""
                      className="travel-card-img"
                      loading="lazy"
                    />
                    <div className="travel-card-scrim" aria-hidden="true" />

                    <div className="travel-card-top-row">
                      <div className="travel-card-badges">
                        <span
                          className={`travel-cat-badge is-${scenario.category}`}
                        >
                          {getCategoryLabel(scenario.category, lang)}
                        </span>
                        <span className="travel-diff-badge">
                          {getDifficultyLabel(scenario.difficulty, lang)}
                        </span>
                      </div>

                      {bestTier && (
                        <span className={`travel-tier-badge is-${bestTier}`}>
                          {bestTier === 'gold' ? (
                            <Award size={11} aria-hidden="true" />
                          ) : bestTier === 'silver' ? (
                            <Sparkles size={11} aria-hidden="true" />
                          ) : (
                            <Compass size={11} aria-hidden="true" />
                          )}
                          <span>{getEndingTierLabel(bestTier, lang)}</span>
                        </span>
                      )}
                    </div>

                    <div className="travel-card-location">
                      <MapPin size={11} aria-hidden="true" />
                      <span>
                        {t(scenario.location, lang)} ·{' '}
                        {t(scenario.timeOfDay, lang)}
                      </span>
                    </div>
                  </div>

                  <div className="travel-card-body">
                    <div className="travel-card-title-jp">
                      <JpText
                        phrase={scenario.titleJp}
                        scriptLevel={scriptLevel}
                        interactiveKanji={false}
                      />
                    </div>
                    <h3 className="travel-card-title">
                      {t(scenario.title, lang)}
                    </h3>
                    <p className="travel-card-tagline">
                      {t(scenario.tagline, lang)}
                    </p>

                    <div className="travel-card-footer">
                      <span className="travel-npc-mini">
                        <span
                          className="travel-npc-dot"
                          style={{
                            borderColor: scenario.npc.accentColor,
                          }}
                          aria-hidden="true"
                        >
                          {scenario.npc.avatarEmoji ??
                            scenario.npc.name.slice(0, 1)}
                        </span>
                        <span className="travel-npc-mini-name">
                          {scenario.npc.name}
                        </span>
                      </span>

                      <span className="travel-card-progress">
                        <span
                          className="travel-endings-dots"
                          aria-hidden="true"
                        >
                          {Array.from({ length: totalEndings }).map((_, i) => (
                            <span
                              key={i}
                              className={`travel-ending-dot ${
                                i < foundCount
                                  ? bestTier === 'gold' && i === 0
                                    ? 'is-gold'
                                    : 'is-found'
                                  : ''
                              }`}
                            />
                          ))}
                        </span>
                        <span className="travel-endings-count">
                          {foundCount}/{totalEndings}
                        </span>
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
          </>
        )}
      </section>
    );
  }

  /* ==========================================================================
     RENDER: ACTIVE INTERACTIVE CYOA STAGE & ENDING SCREEN
     ========================================================================== */
  const rapportStatus = getRapportStatus(rapport);
  const scenarioSave = encounterProgress[activeScenario.id];
  const currentMood: NpcMood = activeEnding
    ? activeEnding.npcMood
    : (currentNode?.npcMood ?? 'neutral');

  const isNextAnEnding = Boolean(
    resolvedChoice && activeScenario.endings[resolvedChoice.nextNodeId]
  );

  return (
    <section
      className="travel-view travel-stage-shell"
      aria-label={t(activeScenario.title, lang)}
    >
      {/* Top Control Strip (compact 1-row on mobile & desktop) */}
      <div className="travel-control-strip">
        <button
          id="travel-btn-back"
          type="button"
          className="travel-back-btn"
          onClick={handleBackToHub}
          aria-label={t(UI_TEXT.travelBackToHub, lang)}
        >
          <ArrowLeft size={14} aria-hidden="true" />
          <span className="travel-back-label">
            {t(UI_TEXT.travelBackToHub, lang)}
          </span>
        </button>

        <div className="travel-control-center">
          <h2 className="travel-stage-title">
            {t(activeScenario.title, lang)}
          </h2>

          {currentNode && (
            <span className="travel-turn-pill">
              {t(UI_TEXT.travelStepOf, lang)
                .replace('{current}', String(currentNode.stepNumber))
                .replace('{total}', String(maxStepNumber))}
            </span>
          )}

          <div
            className="travel-rapport-meter"
            title={`${t(UI_TEXT.travelRapportLabel, lang)}: ${t(UI_TEXT[rapportStatus.labelKey], lang)}`}
            aria-label={`${t(UI_TEXT.travelRapportLabel, lang)}: ${t(UI_TEXT[rapportStatus.labelKey], lang)}`}
          >
            <span className="travel-rapport-kanji" aria-hidden="true">
              空気
            </span>
            <span className="travel-rapport-dots" aria-hidden="true">
              {[1, 2, 3, 4, 5].map((idx) => (
                <span
                  key={idx}
                  className={`travel-rapport-dot ${
                    idx <= rapportStatus.level
                      ? `is-filled is-${rapportStatus.tone}`
                      : ''
                  }`}
                />
              ))}
            </span>
            <span className="travel-rapport-text">
              {t(UI_TEXT[rapportStatus.labelKey], lang)}
            </span>
          </div>
        </div>

        <div
          className="travel-live-mode-seg"
          role="group"
          aria-label={t(UI_TEXT.ariaTravelPlayMode, lang)}
        >
          <button
            id="travel-live-flow"
            type="button"
            aria-pressed={playMode === 'flow'}
            className={`travel-live-mode-btn ${playMode === 'flow' ? 'is-active' : ''}`}
            onClick={() => handleSwitchPlayMode('flow')}
          >
            <MessageCircle size={12} aria-hidden="true" />
            <span>{t(UI_TEXT.travelPlayedFlow, lang)}</span>
          </button>
          <button
            id="travel-live-practice"
            type="button"
            aria-pressed={playMode === 'practice'}
            className={`travel-live-mode-btn ${playMode === 'practice' ? 'is-active' : ''}`}
            onClick={() => handleSwitchPlayMode('practice')}
          >
            <Layers size={12} aria-hidden="true" />
            <span>{t(UI_TEXT.travelPlayedPractice, lang)}</span>
          </button>
        </div>
      </div>

      {/* ENDING & PATH RECAP SCREEN */}
      {activeEnding ? (
        <div className="travel-ending-shell">
          <article className="travel-ending-hero">
            <div className="travel-ending-banner">
              <img
                src={resolveAssetUrl(activeScenario.backgroundUrl)}
                alt=""
                className="travel-scene-img"
              />
              <div className="travel-scene-media-scrim" aria-hidden="true" />

              <div className="travel-scene-top-bar">
                <span className="travel-location-badge">
                  <MapPin size={12} aria-hidden="true" />
                  <span>{t(activeScenario.location, lang)}</span>
                  <span className="travel-location-time">
                    · {t(activeScenario.timeOfDay, lang)}
                  </span>
                </span>
              </div>

              <div className="travel-npc-pill-overlay">
                <div className="travel-npc-identity">
                  <span
                    className="travel-npc-avatar"
                    style={{ background: activeScenario.npc.accentColor }}
                    aria-hidden="true"
                  >
                    {activeScenario.npc.avatarEmoji ??
                      activeScenario.npc.name.slice(0, 1)}
                  </span>
                  <div className="travel-npc-meta">
                    <span className="travel-npc-name">
                      {activeScenario.npc.name}
                      <span className="travel-npc-name-jp">
                        <JpText
                          phrase={activeScenario.npc.nameJp}
                          scriptLevel={scriptLevel}
                        />
                      </span>
                    </span>
                    <span className="travel-npc-role">
                      {t(activeScenario.npc.role, lang)}
                    </span>
                  </div>
                </div>

                <span className={`travel-mood-badge is-${currentMood}`}>
                  {getMoodLabel(currentMood, lang)}
                </span>
              </div>
            </div>

            <div className="travel-ending-card-body">
              <div className="travel-ending-top">
                <div className="travel-ending-heading-group">
                  <span
                    className={`travel-ending-tier-kicker is-${activeEnding.tier}`}
                  >
                    {activeEnding.tier === 'gold' ? (
                      <Award size={14} aria-hidden="true" />
                    ) : activeEnding.tier === 'silver' ? (
                      <Sparkles size={14} aria-hidden="true" />
                    ) : (
                      <Compass size={14} aria-hidden="true" />
                    )}
                    <span>{getEndingTierLabel(activeEnding.tier, lang)}</span>
                  </span>
                  <h3 className="travel-ending-title">
                    {t(activeEnding.title, lang)}
                  </h3>
                </div>

                <div
                  ref={endingStampRef}
                  className={`travel-ending-stamp is-${activeEnding.tier}`}
                >
                  <span className="travel-ending-stamp-label">
                    {t(activeEnding.stampLabel, lang)}
                  </span>
                  <span className="travel-ending-stamp-xp">
                    +{activeEnding.xpReward} XP
                  </span>
                </div>
              </div>

              <div className="travel-closing-quote">
                <div className="travel-closing-quote-row">
                  <div className="travel-closing-quote-copy">
                    <div className="travel-closing-jp">
                      <JpText
                        phrase={activeEnding.closingLine}
                        scriptLevel={scriptLevel}
                      />
                    </div>
                    <div className="travel-closing-tr">
                      {t(activeEnding.closingTranslation, lang)}
                    </div>
                  </div>

                  <div className="travel-closing-quote-actions">
                    <button
                      type="button"
                      className="audio-btn"
                      aria-label={t(UI_TEXT.ariaListen, lang)}
                      onClick={() =>
                        speakJapanese(activeEnding.closingLine, {
                          slow: slowAudio,
                          enabled: true,
                          voiceGender: activeScenario.npc.voice,
                        })
                      }
                    >
                      <Volume2 size={14} aria-hidden="true" />
                      <span>{t(UI_TEXT.listen, lang)}</span>
                    </button>
                    <VoicePracticeButton
                      target={activeEnding.closingLine}
                      lang={lang}
                      scriptLevel={scriptLevel}
                      slowAudio={slowAudio}
                      voiceGender={activeScenario.npc.voice}
                      compact={true}
                      resultContainer={closingVoiceSlot}
                    />
                  </div>
                </div>
                <div ref={setClosingVoiceSlot} className="travel-voice-slot" />
              </div>

              <p className="travel-ending-summary">
                {t(activeEnding.summary, lang)}
              </p>

              <div className="travel-takeaway-box">
                <span className="travel-takeaway-label">
                  <Sparkles size={12} aria-hidden="true" />
                  <span>{t(UI_TEXT.travelCulturalTakeaway, lang)}</span>
                </span>
                <p className="travel-takeaway-text">
                  <RichTextJp
                    text={t(activeEnding.culturalTakeaway, lang)}
                    scriptLevel={scriptLevel}
                  />
                </p>
              </div>

              {/* Endings Discovery Bar */}
              <div className="travel-discovery-strip">
                <span className="travel-discovery-heading">
                  {t(UI_TEXT.travelEndingsUnlocked, lang)} ·{' '}
                  {
                    new Set([
                      ...(scenarioSave?.unlockedEndingIds ?? []),
                      activeEnding.id,
                    ]).size
                  }
                  /{getScenarioEndingCount(activeScenario)}
                </span>

                <div className="travel-discovery-slots">
                  {Object.values(activeScenario.endings).map((endItem) => {
                    const isCurrent = endItem.id === activeEnding.id;
                    const unlocked =
                      isCurrent ||
                      Boolean(
                        scenarioSave?.unlockedEndingIds.includes(endItem.id)
                      );
                    return (
                      <div
                        key={endItem.id}
                        className={`travel-discovery-slot ${
                          unlocked ? 'is-unlocked' : ''
                        } ${isCurrent ? 'is-current' : ''}`}
                      >
                        {unlocked ? (
                          endItem.tier === 'gold' ? (
                            <Award
                              size={13}
                              color="var(--gold)"
                              aria-hidden="true"
                            />
                          ) : endItem.tier === 'silver' ? (
                            <Sparkles
                              size={13}
                              color="var(--matcha)"
                              aria-hidden="true"
                            />
                          ) : (
                            <Compass
                              size={13}
                              color="var(--ochre)"
                              aria-hidden="true"
                            />
                          )
                        ) : (
                          <Lock size={12} aria-hidden="true" />
                        )}
                        <span className="travel-discovery-slot-text">
                          {unlocked
                            ? t(endItem.title, lang)
                            : t(UI_TEXT.travelMysteryEnding, lang)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </article>

          {/* Path Recap Accordion */}
          {pathHistory.length > 0 && (
            <section className="travel-recap-section">
              <button
                type="button"
                className="travel-section-toggle"
                aria-expanded={recapOpen}
                onClick={() => setRecapOpen((prev) => !prev)}
              >
                <span className="travel-section-title">
                  <MessageCircle size={15} aria-hidden="true" />
                  <span>
                    {t(UI_TEXT.travelPathRecap, lang)} ({pathHistory.length})
                  </span>
                </span>
                {recapOpen ? (
                  <ChevronUp size={16} aria-hidden="true" />
                ) : (
                  <ChevronDown size={16} aria-hidden="true" />
                )}
              </button>

              {recapOpen && (
                <div className="travel-recap-list">
                  {pathHistory.map((step, index) => {
                    const sourceNode = activeScenario.nodes[step.nodeId];
                    const stepChallenge = sourceNode
                      ? choiceToGrammarChallenge(
                          activeScenario,
                          sourceNode,
                          step.choice
                        )
                      : null;
                    const isSaved = Boolean(
                      stepChallenge && srsItems[stepChallenge.id]
                    );

                    return (
                      <div
                        key={`${step.nodeId}-${step.choice.id}-${index}`}
                        className="travel-recap-item"
                      >
                        <div className="travel-recap-item-top">
                          <span className="travel-recap-step-label">
                            {t(UI_TEXT.travelStepOf, lang)
                              .replace('{current}', String(step.stepNumber))
                              .replace('{total}', String(maxStepNumber))}
                          </span>
                          <div className="travel-cultural-badges">
                            <span
                              className={`travel-tone-badge is-${step.choice.tone}`}
                            >
                              {getToneLabel(step.choice.tone, lang)}
                            </span>
                            <span
                              className={`travel-rapport-delta ${
                                step.choice.rapportDelta > 0
                                  ? 'is-pos'
                                  : step.choice.rapportDelta < 0
                                    ? 'is-neg'
                                    : 'is-neutral'
                              }`}
                            >
                              {formatRapportDelta(step.choice.rapportDelta)}
                            </span>
                          </div>
                        </div>

                        <div className="travel-recap-intent">
                          {t(step.choice.intent, lang)}
                        </div>
                        <div className="travel-recap-jp">
                          <JpText
                            phrase={step.choice.jp}
                            scriptLevel={scriptLevel}
                          />
                        </div>
                        <p className="travel-recap-note">
                          <RichTextJp
                            text={t(step.choice.culturalNote, lang)}
                            scriptLevel={scriptLevel}
                          />
                        </p>

                        <div className="travel-recap-actions">
                          <button
                            type="button"
                            className="audio-btn"
                            aria-label={t(UI_TEXT.ariaListen, lang)}
                            onClick={() =>
                              speakJapanese(step.choice.jp, {
                                slow: slowAudio,
                                enabled: true,
                              })
                            }
                          >
                            <Volume2 size={13} aria-hidden="true" />
                            <span>{t(UI_TEXT.listen, lang)}</span>
                          </button>

                          {stepChallenge && (
                            <button
                              type="button"
                              className="btn btn-ghost btn-sm"
                              aria-pressed={isSaved}
                              onClick={() =>
                                onSaveEncounterPhraseToSrs(stepChallenge, false)
                              }
                            >
                              {isSaved ? (
                                <>
                                  <BookmarkCheck
                                    size={13}
                                    color="var(--matcha)"
                                    aria-hidden="true"
                                  />
                                  <span>{t(UI_TEXT.travelSavedToSrs, lang)}</span>
                                </>
                              ) : (
                                <>
                                  <Bookmark size={13} aria-hidden="true" />
                                  <span>{t(UI_TEXT.travelSaveToSrs, lang)}</span>
                                </>
                              )}
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          )}

          {/* Key Phrases Strip */}
          {activeScenario.keyPhrases.length > 0 && (
            <section className="travel-phrases-section">
              <div className="travel-section-head">
                <h4 className="travel-section-title">
                  <Bookmark size={15} aria-hidden="true" />
                  <span>{t(UI_TEXT.travelKeyPhrases, lang)}</span>
                </h4>
              </div>

              <div className="travel-phrases-grid">
                {activeScenario.keyPhrases.map((kp) => {
                  const kpChallenge = keyPhraseToGrammarChallenge(
                    activeScenario,
                    kp
                  );
                  const isSaved = Boolean(srsItems[kpChallenge.id]);
                  return (
                    <TravelKeyPhraseCard
                      key={kp.id}
                      kp={kp}
                      lang={lang}
                      scriptLevel={scriptLevel}
                      slowAudio={slowAudio}
                      isSaved={isSaved}
                      onSave={() =>
                        onSaveEncounterPhraseToSrs(kpChallenge, false)
                      }
                    />
                  );
                })}
              </div>
            </section>
          )}

          {/* Ending Actions */}
          <div className="travel-ending-actions">
            <button
              id="travel-btn-replay"
              type="button"
              className="btn btn-secondary"
              onClick={() => startScenario(activeScenario)}
            >
              <RotateCcw size={15} aria-hidden="true" />
              <span>{t(UI_TEXT.travelReplayAnotherPath, lang)}</span>
            </button>

            <div className="travel-ending-actions-right">
              <button
                type="button"
                className="btn btn-ghost"
                onClick={handleBackToHub}
              >
                <span>{t(UI_TEXT.travelBackToHub, lang)}</span>
              </button>
              {nextScenario && (
                <button
                  id="travel-btn-next-scenario"
                  type="button"
                  className="btn btn-primary"
                  onClick={() => startScenario(nextScenario)}
                >
                  <span>{t(UI_TEXT.travelNextScenario, lang)}</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      ) : currentNode ? (
        /* ACTIVE CONVERSATION TURN */
        <div className="travel-play-grid">
          {/* Left: 16:9 Watercolor Scene & Live NPC Card */}
          <article className="travel-scene-card">
            <div className="travel-scene-media">
              <img
                src={resolveAssetUrl(activeScenario.backgroundUrl)}
                alt=""
                className="travel-scene-img"
              />
              <div className="travel-scene-media-scrim" aria-hidden="true" />

              <div className="travel-scene-top-bar">
                <span className="travel-location-badge">
                  <MapPin size={12} aria-hidden="true" />
                  <span>{t(activeScenario.location, lang)}</span>
                  <span className="travel-location-time">
                    · {t(activeScenario.timeOfDay, lang)}
                  </span>
                </span>
              </div>

              <div className="travel-npc-pill-overlay">
                <div className="travel-npc-identity">
                  <span
                    className="travel-npc-avatar"
                    style={{ background: activeScenario.npc.accentColor }}
                    aria-hidden="true"
                  >
                    {activeScenario.npc.avatarEmoji ??
                      activeScenario.npc.name.slice(0, 1)}
                  </span>
                  <div className="travel-npc-meta">
                    <span className="travel-npc-name">
                      {activeScenario.npc.name}
                      <span className="travel-npc-name-jp">
                        <JpText
                          phrase={activeScenario.npc.nameJp}
                          scriptLevel={scriptLevel}
                        />
                      </span>
                    </span>
                    <span className="travel-npc-role">
                      {t(activeScenario.npc.role, lang)}
                    </span>
                  </div>
                </div>

                <span className={`travel-mood-badge is-${currentNode.npcMood}`}>
                  {getMoodLabel(currentNode.npcMood, lang)}
                </span>
              </div>
            </div>

            <div className="travel-npc-dialogue">
              {currentNode.stageDirection && (
                <p className="travel-stage-dir">
                  {t(currentNode.stageDirection, lang)}
                </p>
              )}

              <div className="travel-npc-line-jp">
                <JpText
                  phrase={currentNode.npcLine}
                  scriptLevel={scriptLevel}
                />
              </div>

              {showNpcTranslation && (
                <p className="travel-npc-translation">
                  {t(currentNode.npcTranslation, lang)}
                </p>
              )}

              <div className="travel-npc-actions">
                <button
                  type="button"
                  className="audio-btn"
                  aria-label={t(UI_TEXT.ariaListen, lang)}
                  onClick={() =>
                    speakJapanese(currentNode.npcLine, {
                      slow: slowAudio,
                      enabled: true,
                      voiceGender: activeScenario.npc.voice,
                    })
                  }
                >
                  <Volume2 size={14} aria-hidden="true" />
                  <span>{t(UI_TEXT.listen, lang)}</span>
                </button>

                <VoicePracticeButton
                  target={currentNode.npcLine}
                  lang={lang}
                  scriptLevel={scriptLevel}
                  slowAudio={slowAudio}
                  voiceGender={activeScenario.npc.voice}
                  compact={true}
                  resultContainer={npcVoiceSlot}
                />

                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  aria-pressed={!showNpcTranslation}
                  onClick={() => setShowNpcTranslation((prev) => !prev)}
                >
                  {showNpcTranslation ? (
                    <>
                      <EyeOff size={13} aria-hidden="true" />
                      <span>{t(UI_TEXT.hideTranslation, lang)}</span>
                    </>
                  ) : (
                    <>
                      <Eye size={13} aria-hidden="true" />
                      <span>{t(UI_TEXT.peekTranslation, lang)}</span>
                    </>
                  )}
                </button>
              </div>
              <div ref={setNpcVoiceSlot} className="travel-voice-slot" />
            </div>
          </article>

          {/* Right: Interactive Choice / Practice / Cultural Tip Column */}
          <div className="travel-action-col">
            {resolvedChoice ? (
              /* Cultural Tip ("Reading the Air") Panel */
              <div className="travel-cultural-panel" role="status">
                {voiceChoiceFeedback?.kind === 'matched' && (
                  <div
                    className="travel-voice-feedback is-matched"
                    role="status"
                    aria-live="polite"
                  >
                    <CheckCircle2
                      size={14}
                      className="travel-voice-feedback-icon"
                      aria-hidden="true"
                    />
                    <span className="travel-voice-feedback-badge">
                      {t(UI_TEXT.voiceChoiceMatched, lang)}
                    </span>
                    {voiceChoiceFeedback.transcript && (
                      <span className="travel-voice-feedback-heard">
                        「{voiceChoiceFeedback.transcript}」
                      </span>
                    )}
                  </div>
                )}

                <div className="travel-cultural-header">
                  <span
                    className={`travel-cultural-kicker ${
                      resolvedViaPractice ? 'is-solved' : ''
                    }`}
                  >
                    {resolvedViaPractice ? (
                      <CheckCircle2 size={15} aria-hidden="true" />
                    ) : (
                      <Sparkles size={15} aria-hidden="true" />
                    )}
                    <span>
                      {resolvedViaPractice
                        ? t(UI_TEXT.correctTitle, lang)
                        : t(UI_TEXT.travelYourChoice, lang)}
                    </span>
                  </span>

                  <div className="travel-cultural-badges">
                    <span
                      className={`travel-tone-badge is-${resolvedChoice.tone}`}
                    >
                      {getToneLabel(resolvedChoice.tone, lang)}
                    </span>
                    <span
                      className={`travel-rapport-delta ${
                        resolvedChoice.rapportDelta > 0
                          ? 'is-pos'
                          : resolvedChoice.rapportDelta < 0
                            ? 'is-neg'
                            : 'is-neutral'
                      }`}
                    >
                      {formatRapportDelta(resolvedChoice.rapportDelta)}
                    </span>
                  </div>
                </div>

                <div className="travel-chosen-line-box">
                  <div className="travel-chosen-line-jp">
                    <JpText
                      phrase={resolvedChoice.jp}
                      scriptLevel={scriptLevel}
                    />
                  </div>
                  <div className="travel-chosen-line-tr">
                    {t(resolvedChoice.translation, lang)}
                  </div>
                </div>

                <div className="travel-cultural-note-box">
                  <div className="travel-cultural-note-title">
                    <Compass size={12} aria-hidden="true" />
                    <span>{t(UI_TEXT.travelCulturalTip, lang)}</span>
                  </div>
                  <div className="travel-cultural-note-body">
                    <RichTextJp
                      text={t(resolvedChoice.culturalNote, lang)}
                      scriptLevel={scriptLevel}
                    />
                  </div>
                </div>

                <div className="travel-cultural-footer">
                  <div className="travel-cultural-footer-left">
                    <button
                      type="button"
                      className="audio-btn"
                      aria-label={t(UI_TEXT.ariaListen, lang)}
                      onClick={() =>
                        speakJapanese(resolvedChoice.jp, {
                          slow: slowAudio,
                          enabled: true,
                        })
                      }
                    >
                      <Volume2 size={13} aria-hidden="true" />
                      <span>{t(UI_TEXT.listen, lang)}</span>
                    </button>

                    <VoicePracticeButton
                      target={resolvedChoice.jp}
                      lang={lang}
                      scriptLevel={scriptLevel}
                      slowAudio={slowAudio}
                      compact={true}
                      resultContainer={resolvedVoiceSlot}
                    />

                    {resolvedChallengeForSrs && (
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        aria-pressed={Boolean(
                          srsItems[resolvedChallengeForSrs.id]
                        )}
                        onClick={() =>
                          onSaveEncounterPhraseToSrs(
                            resolvedChallengeForSrs,
                            false
                          )
                        }
                      >
                        {srsItems[resolvedChallengeForSrs.id] ? (
                          <>
                            <BookmarkCheck
                              size={13}
                              color="var(--matcha)"
                              aria-hidden="true"
                            />
                            <span>{t(UI_TEXT.travelSavedToSrs, lang)}</span>
                          </>
                        ) : (
                          <>
                            <Bookmark size={13} aria-hidden="true" />
                            <span>{t(UI_TEXT.travelSaveToSrs, lang)}</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>

                  <button
                    id="travel-btn-continue"
                    type="button"
                    className="btn btn-primary"
                    onClick={handleAdvanceFromResolved}
                  >
                    <span>
                      {isNextAnEnding
                        ? t(UI_TEXT.travelSeeOutcome, lang)
                        : t(UI_TEXT.nextStep, lang)}
                    </span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                </div>

                <div ref={setResolvedVoiceSlot} className="travel-voice-slot" />
              </div>
            ) : playMode === 'flow' ? (
              /* FLOW MODE: Direct Tactile Branching Choices */
              <div className="travel-choices-panel">
                <div className="travel-prompt-header">
                  <div>
                    <div className="travel-prompt-kicker">
                      {t(UI_TEXT.travelYourChoice, lang)}
                    </div>
                    <h3 className="travel-prompt-text">
                      {t(currentNode.prompt, lang)}
                    </h3>
                  </div>
                </div>

                <div className="travel-voice-choice-bar">
                  <button
                    id="btn-travel-voice-choice"
                    type="button"
                    className={`travel-voice-choice-btn ${
                      isVoiceChoiceListening ? 'is-listening' : ''
                    }`}
                    disabled={!speechRecognitionSupported}
                    aria-pressed={
                      speechRecognitionSupported
                        ? isVoiceChoiceListening
                        : undefined
                    }
                    aria-label={
                      !speechRecognitionSupported
                        ? t(UI_TEXT.voiceUnsupportedTooltip, lang)
                        : isVoiceChoiceListening
                          ? t(UI_TEXT.ariaVoiceStop, lang)
                          : t(UI_TEXT.ariaVoiceSpeakChoice, lang)
                    }
                    title={
                      !speechRecognitionSupported
                        ? t(UI_TEXT.voiceUnsupportedTooltip, lang)
                        : isVoiceChoiceListening
                          ? t(UI_TEXT.ariaVoiceStop, lang)
                          : t(UI_TEXT.ariaVoiceSpeakChoice, lang)
                    }
                    onClick={
                      speechRecognitionSupported
                        ? handleToggleVoiceChoice
                        : undefined
                    }
                  >
                    {!speechRecognitionSupported ? (
                      <MicOff size={15} aria-hidden="true" />
                    ) : isVoiceChoiceListening ? (
                      <Square size={11} fill="currentColor" aria-hidden="true" />
                    ) : (
                      <Mic size={15} aria-hidden="true" />
                    )}
                    <span>
                      {isVoiceChoiceListening
                        ? t(UI_TEXT.voiceListening, lang)
                        : t(UI_TEXT.voiceSpeakChoice, lang)}
                    </span>
                  </button>

                  {isVoiceChoiceListening && (
                    <div
                      className="travel-voice-feedback is-listening"
                      role="status"
                      aria-live="polite"
                    >
                      <div className="travel-voice-feedback-main">
                        <span
                          className="voice-listening-dot"
                          aria-hidden="true"
                        />
                        <span className="travel-voice-feedback-badge">
                          {t(UI_TEXT.voiceSpeakChoiceListening, lang)}
                        </span>
                        {voiceChoiceInterim && (
                          <span className="travel-voice-feedback-heard">
                            「{voiceChoiceInterim}」
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {!isVoiceChoiceListening &&
                    voiceChoiceFeedback?.kind === 'nomatch' && (
                      <div
                        className="travel-voice-feedback is-nomatch"
                        role="status"
                        aria-live="polite"
                      >
                        <div className="travel-voice-feedback-main">
                          <AlertCircle
                            size={14}
                            className="travel-voice-feedback-icon"
                            aria-hidden="true"
                          />
                          {voiceChoiceFeedback.transcript && (
                            <span className="travel-voice-feedback-heard">
                              「{voiceChoiceFeedback.transcript}」
                            </span>
                          )}
                          <span className="travel-voice-feedback-text">
                            {t(UI_TEXT.voiceChoiceNoMatch, lang)}
                          </span>
                        </div>
                        <button
                          type="button"
                          className="voice-result-icon-btn"
                          onClick={handleDismissVoiceChoiceFeedback}
                          aria-label={t(UI_TEXT.voiceDismiss, lang)}
                          title={t(UI_TEXT.voiceDismiss, lang)}
                        >
                          <X size={12} aria-hidden="true" />
                        </button>
                      </div>
                    )}

                  {!isVoiceChoiceListening &&
                    voiceChoiceFeedback?.kind === 'error' && (
                      <div
                        className="travel-voice-feedback is-error"
                        role="status"
                        aria-live="polite"
                      >
                        <div className="travel-voice-feedback-main">
                          <AlertCircle
                            size={14}
                            className="travel-voice-feedback-icon"
                            aria-hidden="true"
                          />
                          <span className="travel-voice-feedback-text">
                            {getVoiceErrorMessage(
                              voiceChoiceFeedback.code,
                              lang
                            )}
                          </span>
                        </div>
                        <button
                          type="button"
                          className="voice-result-icon-btn"
                          onClick={handleDismissVoiceChoiceFeedback}
                          aria-label={t(UI_TEXT.voiceDismiss, lang)}
                          title={t(UI_TEXT.voiceDismiss, lang)}
                        >
                          <X size={12} aria-hidden="true" />
                        </button>
                      </div>
                    )}
                </div>

                <div className="travel-choices-list">
                  {displayedChoices.map((choice) => (
                    <div key={choice.id} className="travel-choice-card">
                      <button
                        id={`travel-choice-${choice.id}`}
                        type="button"
                        className="travel-choice-main"
                        onClick={() => handleFlowPickChoice(choice)}
                      >
                        <div className="travel-choice-top">
                          <span className="travel-choice-intent">
                            {t(choice.intent, lang)}
                          </span>
                          <span
                            className={`travel-tone-badge is-${choice.tone}`}
                          >
                            {getToneLabel(choice.tone, lang)}
                          </span>
                        </div>

                        <div className="travel-choice-jp">
                          <JpText
                            phrase={choice.jp}
                            scriptLevel={scriptLevel}
                            interactiveKanji={false}
                          />
                        </div>

                        <div className="travel-choice-tr">
                          {t(choice.translation, lang)}
                        </div>
                      </button>

                      <button
                        type="button"
                        className="travel-choice-audio"
                        aria-label={t(UI_TEXT.travelPreviewAudio, lang)}
                        title={t(UI_TEXT.travelPreviewAudio, lang)}
                        onClick={(e) => {
                          e.stopPropagation();
                          speakJapanese(choice.jp, {
                            slow: slowAudio,
                            enabled: true,
                          });
                        }}
                      >
                        <Volume2 size={16} aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ) : selectedPracticeChoice && practiceChallenge ? (
              /* PRACTICE MODE STEP 2: Assemble / Type the Japanese Reply via TileBuilder */
              <div className="travel-practice-builder-wrap">
                <div className="travel-practice-builder-head">
                  <span className="travel-practice-selected-intent">
                    <span
                      className={`travel-tone-badge is-${selectedPracticeChoice.tone}`}
                    >
                      {getToneLabel(selectedPracticeChoice.tone, lang)}
                    </span>
                    <span>{t(selectedPracticeChoice.intent, lang)}</span>
                  </span>

                  <button
                    id="travel-btn-change-intent"
                    type="button"
                    className="travel-change-intent-btn"
                    onClick={() => setSelectedPracticeChoice(null)}
                  >
                    <ArrowLeft size={12} aria-hidden="true" />
                    <span>{t(UI_TEXT.travelChangeIntent, lang)}</span>
                  </button>
                </div>

                <TileBuilder
                  key={practiceChallenge.id}
                  challenge={practiceChallenge}
                  lang={lang}
                  scriptLevel={scriptLevel}
                  audioEnabled={audioEnabled}
                  slowAudio={slowAudio}
                  answerMode={answerMode}
                  onAnswerModeChange={onAnswerModeChange}
                  showTileGlosses={showTileGlosses}
                  onToggleTileGlosses={onToggleTileGlosses}
                  isSavedInSrs={Boolean(srsItems[practiceChallenge.id])}
                  onToggleSaveSrs={onSaveEncounterPhraseToSrs}
                  onResult={(_ch, isCorrect) => {
                    if (isCorrect) {
                      handlePracticeSolved(selectedPracticeChoice);
                    }
                  }}
                  onNext={() => handlePracticeSolved(selectedPracticeChoice)}
                  nextLabel={
                    activeScenario.endings[selectedPracticeChoice.nextNodeId]
                      ? t(UI_TEXT.travelSeeOutcome, lang)
                      : t(UI_TEXT.nextStep, lang)
                  }
                />
              </div>
            ) : (
              /* PRACTICE MODE STEP 1: Pick Your Branch / Intent (No Japanese Spoiler) */
              <div className="travel-choices-panel">
                <div className="travel-prompt-header">
                  <div>
                    <div className="travel-prompt-kicker">
                      {t(UI_TEXT.travelBuildReply, lang)}
                    </div>
                    <h3 className="travel-prompt-text">
                      {t(currentNode.prompt, lang)}
                    </h3>
                  </div>
                </div>

                <p className="travel-intent-hint">
                  {t(UI_TEXT.travelIntentStepHint, lang)}
                </p>

                <div className="travel-choices-list">
                  {displayedChoices.map((choice) => (
                    <button
                      key={choice.id}
                      id={`travel-intent-${choice.id}`}
                      type="button"
                      className="travel-intent-card"
                      onClick={() => setSelectedPracticeChoice(choice)}
                    >
                      <div className="travel-intent-card-copy">
                        <div className="travel-choice-top">
                          <span className="travel-choice-intent">
                            {t(choice.intent, lang)}
                          </span>
                          <span
                            className={`travel-tone-badge is-${choice.tone}`}
                          >
                            {getToneLabel(choice.tone, lang)}
                          </span>
                        </div>
                        <div className="travel-choice-tr">
                          “{t(choice.translation, lang)}”
                        </div>
                      </div>
                      <ArrowRight
                        size={16}
                        className="travel-intent-card-arrow"
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      ) : null}
    </section>
  );
};
