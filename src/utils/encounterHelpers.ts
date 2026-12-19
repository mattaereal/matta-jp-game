import type {
  EncounterChoice,
  EncounterEnding,
  EncounterKeyPhrase,
  EncounterNode,
  EncounterPlayMode,
  EncounterScenario,
  EndingTier,
  ScenarioSaveState,
} from '../types/encounters';
import type { GrammarChallenge, UserProgress } from '../types/game';

const ENDING_TIER_RANK: Record<EndingTier, number> = {
  detour: 1,
  silver: 2,
  gold: 3,
};

/**
 * Adapts a chosen Travel Encounter branching reply into a GrammarChallenge
 * so Matta's existing TileBuilder component can render it directly in Practice Mode.
 */
export function choiceToGrammarChallenge(
  scenario: EncounterScenario,
  node: EncounterNode,
  choice: EncounterChoice
): GrammarChallenge {
  return {
    id: `travel:${scenario.id}:${node.id}:${choice.id}`,
    chapter: 0,
    grammarTag: scenario.title.en,
    npcLine: node.npcLine,
    npcTranslation: node.npcTranslation,
    prompt: choice.intent,
    tiles: choice.tiles,
    acceptedTileSequences: choice.acceptedTileSequences,
    solution: choice.jp,
    ...(choice.extraAcceptedInputs && choice.extraAcceptedInputs.length > 0
      ? { extraAcceptedInputs: choice.extraAcceptedInputs }
      : {}),
    grammarNote: choice.culturalNote,
  };
}

/**
 * Adapts an encounter takeaway phrase into a GrammarChallenge payload
 * so it can be bookmarked directly into Matta's Pocket Notebook SRS queue.
 */
export function keyPhraseToGrammarChallenge(
  scenario: EncounterScenario,
  phrase: EncounterKeyPhrase
): GrammarChallenge {
  return {
    id: `travel-phrase:${scenario.id}:${phrase.id}`,
    chapter: 0,
    grammarTag: scenario.title.en,
    prompt: phrase.meaning,
    tiles: [],
    acceptedTileSequences: [],
    solution: phrase.jp,
    grammarNote: phrase.note,
  };
}

/** Returns the total number of distinct endings defined for a scenario. */
export function getScenarioEndingCount(scenario: EncounterScenario): number {
  return Object.keys(scenario.endings).length;
}

/** Counts total unique unlocked endings across all Travel Encounter scenarios. */
export function countUnlockedEndings(
  progress: Pick<UserProgress, 'encounterProgress'>
): number {
  let total = 0;
  for (const save of Object.values(progress.encounterProgress)) {
    if (Array.isArray(save.unlockedEndingIds)) {
      total += new Set(save.unlockedEndingIds).size;
    }
  }
  return total;
}

/** Returns the higher-ranking ending tier between two optional tiers (gold > silver > detour). */
export function getBestEndingTier(
  a?: EndingTier,
  b?: EndingTier
): EndingTier | undefined {
  if (!a) return b;
  if (!b) return a;
  return ENDING_TIER_RANK[a] >= ENDING_TIER_RANK[b] ? a : b;
}

/** Immutably updates a scenario's ScenarioSaveState upon reaching an ending. */
export function recordEncounterCompletion(
  prev: ScenarioSaveState | undefined,
  ending: EncounterEnding,
  playMode: EncounterPlayMode
): ScenarioSaveState {
  const existingIds = prev?.unlockedEndingIds ?? [];
  const unlockedEndingIds = existingIds.includes(ending.id)
    ? existingIds
    : [...existingIds, ending.id];

  return {
    unlockedEndingIds,
    bestTier: getBestEndingTier(prev?.bestTier, ending.tier),
    completedInFlow: (prev?.completedInFlow ?? false) || playMode === 'flow',
    completedInPractice:
      (prev?.completedInPractice ?? false) || playMode === 'practice',
    plays: (prev?.plays ?? 0) + 1,
  };
}
