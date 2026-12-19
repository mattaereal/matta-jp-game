import type { BilingualText, JpPhrase, WordTile } from './game';

export type EncounterCategory = 'transit' | 'food' | 'social' | 'daily';

export type EncounterDifficulty = 'survival' | 'everyday' | 'nuanced';

export type EncounterPlayMode = 'flow' | 'practice';

export type NpcMood =
  | 'neutral'
  | 'warm'
  | 'curious'
  | 'hesitant'
  | 'delighted';

export type ChoiceTone = 'polite' | 'warm' | 'direct' | 'casual' | 'playful';

export type EndingTier = 'gold' | 'silver' | 'detour';

export interface EncounterNpc {
  name: string;
  nameJp: JpPhrase;
  role: BilingualText;
  voice: 'female' | 'male';
  avatarEmoji?: string;
  accentColor: string;
  portraitUrl?: string;
}

export interface EncounterChoice {
  id: string;
  /** What the player is choosing to do/express — shown BEFORE picking in both Flow and Practice modes */
  intent: BilingualText;
  tone: ChoiceTone;
  /** Full Japanese phrase (ruby, kana, romaji, optional tts) */
  jp: JpPhrase;
  /** Natural translation of the spoken Japanese line */
  translation: BilingualText;
  /** Word/chunk tiles for Practice Mode (including 1-2 plausible distractors) */
  tiles: WordTile[];
  /** One or more valid tile-ID sequences for Practice Mode */
  acceptedTileSequences: string[][];
  /** Optional extra accepted free-type inputs */
  extraAcceptedInputs?: string[];
  /** How this phrasing shifts rapport/comfort with the NPC */
  rapportDelta: -1 | 0 | 1 | 2;
  /** Short, non-preachy Japanese pragmatic / 空気を読む insight explaining how this phrasing lands */
  culturalNote: BilingualText;
  /** ID of the next EncounterNode or EncounterEnding */
  nextNodeId: string;
}

export interface EncounterNode {
  id: string;
  /** 1..5 turn index along the encounter arc */
  stepNumber: number;
  npcMood: NpcMood;
  /** Brief visual/context cue, e.g. "She glances up from her sketchbook and smiles slightly." */
  stageDirection?: BilingualText;
  npcLine: JpPhrase;
  npcTranslation: BilingualText;
  /** Brief cue like "How do you respond?" */
  prompt: BilingualText;
  /** 2-3 meaningful branching choices */
  choices: EncounterChoice[];
}

export interface EncounterEnding {
  id: string;
  /** 'gold' = Warm Connection / Great Outcome, 'silver' = Friendly Moment, 'detour' = Realistic Polite Detour / Cultural Lesson */
  tier: EndingTier;
  npcMood: NpcMood;
  title: BilingualText;
  stampLabel: BilingualText;
  closingLine: JpPhrase;
  closingTranslation: BilingualText;
  summary: BilingualText;
  culturalTakeaway: BilingualText;
  xpReward: number;
}

export interface EncounterKeyPhrase {
  id: string;
  jp: JpPhrase;
  meaning: BilingualText;
  note: BilingualText;
}

export interface EncounterScenario {
  id: string;
  /** Display order (1..15) */
  order: number;
  category: EncounterCategory;
  difficulty: EncounterDifficulty;
  title: BilingualText;
  titleJp: JpPhrase;
  tagline: BilingualText;
  location: BilingualText;
  timeOfDay: BilingualText;
  /** Scene illustration path, e.g. 'art/scene-airplane-cabin.jpg' */
  backgroundUrl: string;
  npc: EncounterNpc;
  startNodeId: string;
  nodes: Record<string, EncounterNode>;
  endings: Record<string, EncounterEnding>;
  /** 3-4 high-value takeaway phrases the learner can bookmark to Pocket Notebook SRS */
  keyPhrases: EncounterKeyPhrase[];
}

export interface ScenarioSaveState {
  unlockedEndingIds: string[];
  bestTier?: EndingTier;
  completedInFlow: boolean;
  completedInPractice: boolean;
  plays: number;
}
