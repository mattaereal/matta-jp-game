import type { EncounterPlayMode, ScenarioSaveState } from './encounters';

export type Lang = 'en' | 'es';

export type ChapterId =
  | 1
  | 2
  | 3
  | 4
  | 5
  | 6
  | 7
  | 8
  | 9
  | 10
  | 11
  | 12
  | 13
  | 14
  | 15
  | 16
  | 17
  | 18
  | 19
  | 20
  | 21
  | 22
  | 23
  | 24
  | 25;

export type ScriptLevel = 'romaji' | 'kana' | 'furigana' | 'kanji';

export type AppMode = 'story' | 'visual' | 'travel' | 'arcade' | 'notebook';

export type ArcadeSubMode =
  | 'flashback'
  | 'stem-forge'
  | 'particle-rush'
  | 'script-practice';

export type AnswerMode = 'tiles' | 'clean-tiles' | 'type';

export type CharacterId = 'haruka' | 'kenji' | 'mika';

export type VerbGroup = 'I' | 'II' | 'III';

export type GrammarRole =
  | 'noun'
  | 'particle'
  | 'verb'
  | 'adj'
  | 'desire'
  | 'time'
  | 'expr';

export interface BilingualText {
  en: string;
  es: string;
}

export interface JpPhrase {
  /** Ruby-annotated Kanji+Kana, e.g. "新[あたら]しい カメラが ほしいです。" */
  ruby: string;
  /** Pure Hiragana/Katakana reading */
  kana: string;
  /** Natural Hepburn Romaji */
  romaji: string;
  /** Optional explicit kana/text override for Web Speech API TTS hazards (e.g. 日本, 7時) */
  tts?: string;
}

export interface WordTile {
  id: string;
  jp: JpPhrase;
  role: GrammarRole;
  /** Optional short gloss shown on hover / study tooltip */
  gloss?: BilingualText;
}

export interface MistakeFeedback {
  /** If the submitted tile IDs include this tile ID, trigger this tailored hint */
  triggerTileId?: string;
  /** Or if the submitted sequence matches a specific wrong pattern */
  pattern?: string[];
  message: BilingualText;
}

export interface GrammarChallenge {
  id: string;
  chapter: number;
  grammarTag: string | BilingualText;
  /** Optional NPC line preceding the user's reply */
  npcLine?: JpPhrase;
  npcTranslation?: BilingualText;
  /** Prompt telling the player what to express */
  prompt: BilingualText;
  /** All tiles in the bank (correct + distractors); component shuffles per attempt */
  tiles: WordTile[];
  /** One or more valid tile-ID sequences */
  acceptedTileSequences: string[][];
  /** Canonical full sentence for TTS, reveal, and SRS notebook */
  solution: JpPhrase;
  /** Extra accepted free-type answers (kana, kanji, or romaji) beyond auto-derived ones */
  extraAcceptedInputs?: string[];
  /** Concise grammar explanation shown after answering or on hint */
  grammarNote: BilingualText;
  /** Targeted mistake diagnostics */
  mistakeHints?: MistakeFeedback[];
  /** Optional character reaction line after answering correctly */
  successReaction?: {
    jp: JpPhrase;
    translation: BilingualText;
  };
  /** Optional branch key linking this challenge to a player's chosen desire keepsake */
  desireBranchKey?: string;
  /** Optional marker for Morning Coffee SRS warmup / quick review challenges */
  isWarmup?: boolean;
}

export interface DesireOption {
  id: string;
  label: BilingualText;
  icon: string;
  itemJp: JpPhrase;
  challenge: GrammarChallenge;
  keepsakeNote: BilingualText;
}

export interface BranchPoint {
  id: string;
  prompt: BilingualText;
  promptJp?: JpPhrase;
  options: DesireOption[];
}

export interface HotspotPuzzleOption {
  id: string;
  label: BilingualText;
  jp?: JpPhrase;
  isCorrect: boolean;
  feedback: BilingualText;
}

export interface HotspotPuzzle {
  type: 'vending' | 'clue' | 'camera';
  prompt: BilingualText;
  promptJp?: JpPhrase;
  options: HotspotPuzzleOption[];
  rewardStamp: BilingualText;
}

export interface SceneHotspot {
  id: string;
  /** Percentage coordinates (0–100) matching the 16:9 watercolor artwork */
  x: number;
  y: number;
  label: BilingualText;
  word: JpPhrase;
  example: JpPhrase;
  exampleTranslation: BilingualText;
  grammarTip: BilingualText;
  /** Optional playable micro-puzzle attached to this hotspot */
  puzzle?: HotspotPuzzle;
}

export interface DiaryPostcard {
  title: BilingualText;
  jp: JpPhrase;
  translation: BilingualText;
}

export interface StoryAct {
  id: string;
  actNumber: number;
  titleJp: JpPhrase;
  title: BilingualText;
  timeOfDay: BilingualText;
  location: BilingualText;
  characterId: CharacterId;
  backgroundUrl: string;
  introLine: JpPhrase;
  introTranslation: BilingualText;
  hotspots: SceneHotspot[];
  challenges: GrammarChallenge[];
  /** Optional branching choice letting the player pick their desire & carry a keepsake */
  branchPoint?: BranchPoint;
  /** Optional stamp title & Tokyo diary postcard unlocked when clearing the act */
  stampTitle?: BilingualText;
  diaryPostcard?: DiaryPostcard;
}

export interface CharacterProfile {
  id: CharacterId;
  nameJp: JpPhrase;
  name: string;
  role: BilingualText;
  portraitUrl: string;
  accentColor: string;
}

export interface GrammarPattern {
  id: string;
  formula: string | BilingualText;
  title: BilingualText;
  explanation: BilingualText;
  example: JpPhrase;
  exampleTranslation: BilingualText;
}

export interface VocabItem {
  id: string;
  jp: JpPhrase;
  meaning: BilingualText;
  tag: BilingualText;
  verbGroup?: VerbGroup;
}

export type ArcadeCategory =
  | 'all'
  | 'tailored'
  | 'ch1-5'
  | 'ch6-10'
  | 'ch11-15'
  | 'ch16-20'
  | 'ch21-25'
  | 'ch1-3'
  | 'ch4-6'
  | 'ch7-9'
  | 'ch10-12';

export interface ArcadeDrill extends GrammarChallenge {
  category: Exclude<ArcadeCategory, 'all' | 'tailored'>;
  contextBadge: BilingualText;
}

export type VisualCardCategory = 'object' | 'action' | 'place';

export interface VisualCard {
  id: string;
  chapter: ChapterId;
  category: VisualCardCategory;
  imageUrl: string;
  jp: JpPhrase;
  meaning: BilingualText;
  example: JpPhrase;
  exampleTranslation: BilingualText;
  verbGroup?: VerbGroup;
  note?: BilingualText;
}

export type ChapterUnitId = 'u1' | 'u2' | 'u3' | 'u4' | 'u5';

export interface ChapterModule {
  id: ChapterId;
  unit: ChapterUnitId;
  title: BilingualText;
  grammarSummary: BilingualText;
  keyPattern: string | BilingualText;
  sceneTint: 'sakura' | 'golden' | 'warm' | 'rain';
  acts: StoryAct[];
  closingLines: Record<string, { jp: JpPhrase; tr: BilingualText }>;
  grammarPatterns: GrammarPattern[];
  vocabList: VocabItem[];
  completeTitle: BilingualText;
  completeBody: BilingualText;
}

export interface StemForgeEndingOption {
  id: string;
  jp: JpPhrase;
  label: BilingualText;
}

export interface StemForgeItem {
  id: string;
  chapter: number;
  baseVerb: JpPhrase;
  stem: JpPhrase;
  targetMeaning: BilingualText;
  targetEndingId: string;
  endingOptions: StemForgeEndingOption[];
  result: JpPhrase;
  tip: BilingualText;
  verbGroup: VerbGroup;
}

export interface ParticleBlitzItem {
  id: string;
  chapter: number;
  before: JpPhrase;
  after: JpPhrase;
  correctParticles: string[];
  choices: string[];
  translation: BilingualText;
  tip: BilingualText;
  /** Optional explicit full-sentence TTS override (supports `{p}` placeholder for the chosen particle) */
  tts?: string;
  /** Optional per-particle explicit TTS overrides when multiple `correctParticles` are accepted */
  ttsByParticle?: Record<string, string>;
}

export interface Ch14BridgeItem {
  id: string;
  verbGroup: VerbGroup;
  masuForm: JpPhrase;
  ch13Stem: JpPhrase;
  ch14TeForm: JpPhrase;
  meaning: BilingualText;
  rule: BilingualText;
}

export interface SrsItem {
  id: string;
  chapter: number;
  grammarTag: string | BilingualText;
  prompt: BilingualText;
  solution: JpPhrase;
  grammarNote: BilingualText;
  misses: number;
  mastered: boolean;
  savedAt: number;
  /** Leitner box 1..4 (box 4 = mastered) */
  box: number;
  /** Epoch timestamp (ms) when this card is next due for review */
  dueAt: number;
  /** Scheduled review interval in days */
  intervalDays: number;
  /** Epoch timestamp (ms) of the most recent active review */
  lastReviewedAt?: number;
  /** Optional snapshot of the challenge so it can be drilled interactively in NotebookView */
  challengeSnapshot?: GrammarChallenge;
}

export interface UserProgress {
  xp: number;
  streak: number;
  bestStreak: number;
  /** Consecutive calendar days studied */
  dailyStreak: number;
  /** Best consecutive calendar-day streak achieved */
  bestDailyStreak: number;
  /** Most recent local calendar study date in YYYY-MM-DD format */
  lastStudyDate: string | null;
  /** Recent unique local YYYY-MM-DD dates studied (capped to last 90 days) */
  studyDates: string[];
  completedChallengeIds: string[];
  discoveredHotspotIds: string[];
  srsItems: Record<string, SrsItem>;
  /** Act ID -> chosen desire option ID (e.g. { 'act-1': 'camera' }) */
  chosenDesires: Record<string, string>;
  /** Solved hotspot puzzle IDs */
  solvedPuzzleIds: string[];
  /** Collected Tokyo Stamp Book stamp IDs */
  stamps: string[];
  /** High score in Particle Rush 60s */
  bestBlitzScore: number;
  /** Challenge IDs cleared cleanly without peeking/hints (特優 · 2× XP) */
  goldHankos: string[];
  /** Completed Verb Stem Forge item IDs */
  completedStemIds: string[];
  /** Visual Match mastered card IDs */
  masteredVisualIds: string[];
  /** Hiragana, Katakana & Kanji N5 mastered character IDs */
  masteredScriptIds: string[];
  /** Best streak achieved in Visual Match quiz */
  bestVisualStreak: number;
  /** Standalone Travel Encounters CYOA progress keyed by scenario ID */
  encounterProgress: Record<string, ScenarioSaveState>;
}

export type UiStyle = 'woodblock' | 'keycap';

export interface UserSettings {
  lang: Lang;
  scriptLevel: ScriptLevel;
  audioEnabled: boolean;
  slowAudio: boolean;
  answerMode: AnswerMode;
  hideTranslation: boolean;
  showTileGlosses: boolean;
  activeChapter: ChapterId;
  /** Represents "Where I currently am in class" to tailor default filters across modes */
  currentChapter: ChapterId;
  uiStyle: UiStyle;
  /** Travel Encounters mode: free-flowing roleplay vs Practice Builder tiles */
  encounterPlayMode: EncounterPlayMode;
  /** Whether the learner has completed or dismissed the first-visit onboarding overlay */
  hasCompletedOnboarding: boolean;
}
