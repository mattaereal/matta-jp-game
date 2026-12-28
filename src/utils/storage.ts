import type {
  EncounterPlayMode,
  EndingTier,
  ScenarioSaveState,
} from '../types/encounters';
import type {
  AnswerMode,
  ChapterId,
  GrammarChallenge,
  Lang,
  ScriptLevel,
  SrsItem,
  UiStyle,
  UserProgress,
  UserSettings,
} from '../types/game';

const STORAGE_KEY = 'matta_mnn_progress_v1';
const LEGACY_STORAGE_KEY = 'kotodays_mnn_progress_v1';
const SETTINGS_STORAGE_KEY = 'matta_mnn_settings_v1';
const LEGACY_SETTINGS_STORAGE_KEY = 'kotodays_mnn_settings_v2';

const DAY_MS = 24 * 60 * 60 * 1000;
const MAX_STUDY_DATES = 90;
const DATE_KEY_RE = /^(\d{4})-(\d{2})-(\d{2})$/;

/** Leitner spaced-repetition intervals in days indexed by box (1..4) */
export const LEITNER_INTERVALS = [0, 1, 3, 7, 14] as const;

export const DEFAULT_PROGRESS: UserProgress = {
  xp: 0,
  streak: 0,
  bestStreak: 0,
  dailyStreak: 0,
  bestDailyStreak: 0,
  lastStudyDate: null,
  studyDates: [],
  completedChallengeIds: [],
  discoveredHotspotIds: [],
  srsItems: {},
  chosenDesires: {},
  solvedPuzzleIds: [],
  stamps: [],
  bestBlitzScore: 0,
  goldHankos: [],
  completedStemIds: [],
  masteredVisualIds: [],
  masteredScriptIds: [],
  bestVisualStreak: 0,
  encounterProgress: {},
};

export const DEFAULT_SETTINGS: UserSettings = {
  lang: 'en',
  scriptLevel: 'furigana',
  audioEnabled: true,
  slowAudio: false,
  answerMode: 'tiles',
  hideTranslation: false,
  showTileGlosses: false,
  activeChapter: 1,
  currentChapter: 1,
  uiStyle: 'woodblock',
  encounterPlayMode: 'flow',
  hasCompletedOnboarding: false,
};

function isRecord(val: unknown): val is Record<string, unknown> {
  return typeof val === 'object' && val !== null && !Array.isArray(val);
}

function sanitizeStringArray(val: unknown): string[] {
  if (!Array.isArray(val)) return [];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const item of val) {
    if (typeof item === 'string' && !seen.has(item)) {
      seen.add(item);
      out.push(item);
    }
  }
  return out;
}

function sanitizeNonNegNumber(val: unknown, fallback = 0): number {
  return typeof val === 'number' && Number.isFinite(val) && val >= 0
    ? Math.floor(val)
    : fallback;
}

function isValidDateKey(val: unknown): val is string {
  if (typeof val !== 'string') return false;
  const match = DATE_KEY_RE.exec(val);
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return false;
  const probe = new Date(0);
  probe.setUTCFullYear(year, month - 1, day);
  return (
    probe.getUTCFullYear() === year &&
    probe.getUTCMonth() === month - 1 &&
    probe.getUTCDate() === day
  );
}

function sanitizeStudyDates(val: unknown): string[] {
  if (!Array.isArray(val)) return [];
  const unique = new Set<string>();
  for (const item of val) {
    if (isValidDateKey(item)) {
      unique.add(item);
    }
  }
  return Array.from(unique).sort().slice(-MAX_STUDY_DATES);
}

/**
 * Returns the local calendar date in YYYY-MM-DD format (no UTC off-by-one shift).
 */
export function getLocalDateKey(date: Date = new Date()): string {
  const safeDate = Number.isNaN(date.getTime()) ? new Date() : date;
  const year = String(safeDate.getFullYear()).padStart(4, '0');
  const month = String(safeDate.getMonth() + 1).padStart(2, '0');
  const day = String(safeDate.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Returns the previous calendar day in YYYY-MM-DD format using pure local calendar math.
 */
export function getPreviousDateKey(dateKey: string): string {
  if (!isValidDateKey(dateKey)) return '';
  const match = DATE_KEY_RE.exec(dateKey);
  if (!match) return '';
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const prev = new Date(year, month - 1, day - 1, 12, 0, 0);
  prev.setFullYear(year, month - 1, day - 1);
  return getLocalDateKey(prev);
}

/**
 * Returns the live daily study streak for UI display:
 * keeps `progress.dailyStreak` if the learner studied today or yesterday, otherwise 0.
 */
export function getEffectiveDailyStreak(
  progress: Pick<UserProgress, 'dailyStreak' | 'lastStudyDate'>,
  todayKey: string = getLocalDateKey()
): number {
  const streak = sanitizeNonNegNumber(progress.dailyStreak, 0);
  if (streak <= 0 || !progress.lastStudyDate || !isValidDateKey(todayKey)) {
    return 0;
  }
  if (
    progress.lastStudyDate === todayKey ||
    progress.lastStudyDate === getPreviousDateKey(todayKey)
  ) {
    return streak;
  }
  return 0;
}

/**
 * Records study activity for `todayKey` (local YYYY-MM-DD), advancing or starting
 * the real calendar daily study streak and updating `bestDailyStreak` and `studyDates`.
 */
export function recordDailyStudyActivity(
  progress: UserProgress,
  todayKey: string = getLocalDateKey()
): UserProgress {
  const safeTodayKey = isValidDateKey(todayKey) ? todayKey : getLocalDateKey();
  const currentDailyStreak = sanitizeNonNegNumber(progress.dailyStreak, 0);
  const currentBestDailyStreak = sanitizeNonNegNumber(
    progress.bestDailyStreak,
    0
  );

  if (progress.lastStudyDate === safeTodayKey) {
    const hasToday = progress.studyDates.includes(safeTodayKey);
    const withinCap = progress.studyDates.length <= MAX_STUDY_DATES;
    if (
      hasToday &&
      withinCap &&
      currentDailyStreak >= 1 &&
      currentBestDailyStreak >= currentDailyStreak
    ) {
      return progress;
    }

    const nextDailyStreak = Math.max(1, currentDailyStreak);
    const nextBestDailyStreak = Math.max(
      currentBestDailyStreak,
      nextDailyStreak
    );
    return {
      ...progress,
      dailyStreak: nextDailyStreak,
      bestDailyStreak: nextBestDailyStreak,
      lastStudyDate: safeTodayKey,
      studyDates: sanitizeStudyDates([...progress.studyDates, safeTodayKey]),
    };
  }

  const yesterdayKey = getPreviousDateKey(safeTodayKey);
  const nextDailyStreak =
    progress.lastStudyDate === yesterdayKey ? currentDailyStreak + 1 : 1;
  const nextBestDailyStreak = Math.max(currentBestDailyStreak, nextDailyStreak);

  return {
    ...progress,
    dailyStreak: nextDailyStreak,
    bestDailyStreak: nextBestDailyStreak,
    lastStudyDate: safeTodayKey,
    studyDates: sanitizeStudyDates([...progress.studyDates, safeTodayKey]),
  };
}

function sanitizeBilingualText(val: unknown): { en: string; es: string } | null {
  if (!isRecord(val)) return null;
  if (typeof val.en !== 'string' || typeof val.es !== 'string') return null;
  return { en: val.en, es: val.es };
}

function sanitizeJpPhrase(
  val: unknown
): { ruby: string; kana: string; romaji: string; tts?: string } | null {
  if (!isRecord(val)) return null;
  if (
    typeof val.ruby !== 'string' ||
    typeof val.kana !== 'string' ||
    typeof val.romaji !== 'string'
  ) {
    return null;
  }
  return {
    ruby: val.ruby,
    kana: val.kana,
    romaji: val.romaji,
    ...(typeof val.tts === 'string' ? { tts: val.tts } : {}),
  };
}

function sanitizeSrsItem(raw: unknown): SrsItem | null {
  if (!isRecord(raw)) return null;
  if (typeof raw.id !== 'string' || !raw.id) return null;

  const prompt = sanitizeBilingualText(raw.prompt);
  const solution = sanitizeJpPhrase(raw.solution);
  const grammarNote = sanitizeBilingualText(raw.grammarNote);
  if (!prompt || !solution || !grammarNote) return null;

  const savedAt = sanitizeNonNegNumber(raw.savedAt, Date.now());
  const mastered = typeof raw.mastered === 'boolean' ? raw.mastered : false;
  const rawBox =
    typeof raw.box === 'number' && Number.isFinite(raw.box)
      ? Math.min(4, Math.max(1, Math.floor(raw.box)))
      : mastered
        ? 4
        : 1;
  const intervalDays = sanitizeNonNegNumber(
    raw.intervalDays,
    mastered ? LEITNER_INTERVALS[4] : 0
  );
  const dueAt =
    typeof raw.dueAt === 'number' && Number.isFinite(raw.dueAt)
      ? raw.dueAt
      : mastered
        ? savedAt + LEITNER_INTERVALS[4] * DAY_MS
        : savedAt;

  const item: SrsItem = {
    id: raw.id,
    chapter: sanitizeNonNegNumber(raw.chapter, 13),
    grammarTag:
      sanitizeBilingualText(raw.grammarTag) ??
      (typeof raw.grammarTag === 'string' ? raw.grammarTag : ''),
    prompt,
    solution,
    grammarNote,
    misses: sanitizeNonNegNumber(raw.misses, 0),
    mastered,
    savedAt,
    box: rawBox,
    dueAt,
    intervalDays,
  };

  if (
    typeof raw.lastReviewedAt === 'number' &&
    Number.isFinite(raw.lastReviewedAt)
  ) {
    item.lastReviewedAt = raw.lastReviewedAt;
  }

  if (isRecord(raw.challengeSnapshot) && typeof raw.challengeSnapshot.id === 'string') {
    item.challengeSnapshot = raw.challengeSnapshot as unknown as GrammarChallenge;
  }

  return item;
}

const VALID_ENDING_TIERS: readonly EndingTier[] = ['gold', 'silver', 'detour'];
const VALID_ENCOUNTER_PLAY_MODES: readonly EncounterPlayMode[] = [
  'flow',
  'practice',
];

function sanitizeScenarioSaveState(raw: unknown): ScenarioSaveState | null {
  if (!isRecord(raw)) return null;

  const unlockedEndingIds = sanitizeStringArray(raw.unlockedEndingIds);
  const completedInFlow =
    typeof raw.completedInFlow === 'boolean' ? raw.completedInFlow : false;
  const completedInPractice =
    typeof raw.completedInPractice === 'boolean'
      ? raw.completedInPractice
      : false;
  const plays = sanitizeNonNegNumber(raw.plays, 0);

  const state: ScenarioSaveState = {
    unlockedEndingIds,
    completedInFlow,
    completedInPractice,
    plays,
  };

  if (VALID_ENDING_TIERS.includes(raw.bestTier as EndingTier)) {
    state.bestTier = raw.bestTier as EndingTier;
  }

  return state;
}

/**
 * Safely sanitizes any parsed JSON value into a valid, schema-complete UserProgress object.
 * Automatically migrates legacy v1 saves (filling Leitner SRS fields and new progression keys).
 */
export function sanitizeProgress(raw: unknown): UserProgress {
  if (!isRecord(raw)) {
    return { ...DEFAULT_PROGRESS, studyDates: [], encounterProgress: {} };
  }

  const srsItems: Record<string, SrsItem> = {};
  if (isRecord(raw.srsItems)) {
    for (const [key, val] of Object.entries(raw.srsItems)) {
      const clean = sanitizeSrsItem(val);
      if (clean) {
        srsItems[clean.id || key] = clean;
      }
    }
  }

  const chosenDesires: Record<string, string> = {};
  if (isRecord(raw.chosenDesires)) {
    for (const [k, v] of Object.entries(raw.chosenDesires)) {
      if (typeof v === 'string') {
        chosenDesires[k] = v;
      }
    }
  }

  const encounterProgress: Record<string, ScenarioSaveState> = {};
  if (isRecord(raw.encounterProgress)) {
    for (const [scenarioId, val] of Object.entries(raw.encounterProgress)) {
      if (!scenarioId) continue;
      const clean = sanitizeScenarioSaveState(val);
      if (clean) {
        encounterProgress[scenarioId] = clean;
      }
    }
  }

  const streak = sanitizeNonNegNumber(raw.streak, 0);
  const bestStreak = Math.max(streak, sanitizeNonNegNumber(raw.bestStreak, 0));
  const dailyStreak = sanitizeNonNegNumber(raw.dailyStreak, 0);
  const bestDailyStreak = Math.max(
    dailyStreak,
    sanitizeNonNegNumber(raw.bestDailyStreak, 0)
  );
  const lastStudyDate = isValidDateKey(raw.lastStudyDate)
    ? raw.lastStudyDate
    : null;
  const studyDates = sanitizeStudyDates(raw.studyDates);

  return {
    xp: sanitizeNonNegNumber(raw.xp, 0),
    streak,
    bestStreak,
    dailyStreak,
    bestDailyStreak,
    lastStudyDate,
    studyDates,
    completedChallengeIds: sanitizeStringArray(raw.completedChallengeIds),
    discoveredHotspotIds: sanitizeStringArray(raw.discoveredHotspotIds),
    srsItems,
    chosenDesires,
    solvedPuzzleIds: sanitizeStringArray(raw.solvedPuzzleIds),
    stamps: sanitizeStringArray(raw.stamps),
    bestBlitzScore: sanitizeNonNegNumber(raw.bestBlitzScore, 0),
    goldHankos: sanitizeStringArray(raw.goldHankos),
    completedStemIds: sanitizeStringArray(raw.completedStemIds),
    masteredVisualIds: sanitizeStringArray(raw.masteredVisualIds),
    masteredScriptIds: sanitizeStringArray(raw.masteredScriptIds),
    bestVisualStreak: sanitizeNonNegNumber(raw.bestVisualStreak, 0),
    encounterProgress,
  };
}

/**
 * Validates and sanitizes an imported JSON string or parsed object for NotebookView Import Save.
 * Rejects unrelated or malformed JSON payloads cleanly instead of crashing or wiping state.
 */
export function importProgressData(
  rawInput: unknown
): { ok: true; progress: UserProgress } | { ok: false } {
  let parsed: unknown = rawInput;
  if (typeof rawInput === 'string') {
    try {
      parsed = JSON.parse(rawInput);
    } catch {
      return { ok: false };
    }
  }

  if (!isRecord(parsed)) {
    return { ok: false };
  }

  // Require at least one recognized Matta progress field with valid base type
  const hasValidSignature =
    typeof parsed.xp === 'number' ||
    Array.isArray(parsed.completedChallengeIds) ||
    Array.isArray(parsed.discoveredHotspotIds) ||
    Array.isArray(parsed.masteredVisualIds) ||
    Array.isArray(parsed.masteredScriptIds) ||
    isRecord(parsed.srsItems) ||
    isRecord(parsed.encounterProgress);

  if (!hasValidSignature) {
    return { ok: false };
  }

  return {
    ok: true,
    progress: sanitizeProgress(parsed),
  };
}

export function loadProgress(): UserProgress {
  try {
    const primaryRaw = localStorage.getItem(STORAGE_KEY);
    const hasPrimary = primaryRaw !== null && primaryRaw.length > 0;
    const raw = hasPrimary
      ? primaryRaw
      : localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) {
      return { ...DEFAULT_PROGRESS, studyDates: [], encounterProgress: {} };
    }
    const parsed: unknown = JSON.parse(raw);
    const progress = sanitizeProgress(parsed);
    if (!hasPrimary) {
      saveProgress(progress);
    }
    return progress;
  } catch {
    return { ...DEFAULT_PROGRESS, studyDates: [], encounterProgress: {} };
  }
}

export function saveProgress(progress: UserProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // ignore storage quota issues
  }
}

export function exportProgressJson(progress: UserProgress): void {
  const blob = new Blob([JSON.stringify(progress, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `matta-save-${getLocalDateKey()}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

const VALID_LANGS: readonly Lang[] = ['en', 'es'];
const VALID_SCRIPTS: readonly ScriptLevel[] = [
  'romaji',
  'kana',
  'furigana',
  'kanji',
];
const VALID_ANSWER_MODES: readonly AnswerMode[] = [
  'tiles',
  'clean-tiles',
  'type',
];
const VALID_UI_STYLES: readonly UiStyle[] = ['woodblock', 'keycap'];

export function sanitizeChapterId(
  val: unknown,
  fallback: ChapterId = DEFAULT_SETTINGS.activeChapter
): ChapterId {
  if (
    typeof val === 'number' &&
    Number.isInteger(val) &&
    val >= 1 &&
    val <= 25
  ) {
    return val as ChapterId;
  }
  return fallback;
}

function detectInitialLang(): Lang {
  if (
    typeof navigator !== 'undefined' &&
    typeof navigator.language === 'string' &&
    navigator.language.toLowerCase().startsWith('es')
  ) {
    return 'es';
  }
  return 'en';
}

function hasExistingSavedProgress(): boolean {
  const progress = loadProgress();
  return (
    progress.xp > 0 ||
    progress.completedChallengeIds.length > 0 ||
    progress.masteredVisualIds.length > 0 ||
    progress.masteredScriptIds.length > 0 ||
    Object.keys(progress.encounterProgress).length > 0
  );
}

export function sanitizeSettings(
  raw: unknown,
  fallbackHasCompletedOnboarding: boolean = DEFAULT_SETTINGS.hasCompletedOnboarding
): UserSettings {
  if (!isRecord(raw)) {
    return {
      ...DEFAULT_SETTINGS,
      hasCompletedOnboarding: fallbackHasCompletedOnboarding,
    };
  }

  return {
    lang: VALID_LANGS.includes(raw.lang as Lang)
      ? (raw.lang as Lang)
      : DEFAULT_SETTINGS.lang,
    scriptLevel: VALID_SCRIPTS.includes(raw.scriptLevel as ScriptLevel)
      ? (raw.scriptLevel as ScriptLevel)
      : DEFAULT_SETTINGS.scriptLevel,
    audioEnabled:
      typeof raw.audioEnabled === 'boolean'
        ? raw.audioEnabled
        : DEFAULT_SETTINGS.audioEnabled,
    slowAudio:
      typeof raw.slowAudio === 'boolean'
        ? raw.slowAudio
        : DEFAULT_SETTINGS.slowAudio,
    answerMode: VALID_ANSWER_MODES.includes(raw.answerMode as AnswerMode)
      ? (raw.answerMode as AnswerMode)
      : DEFAULT_SETTINGS.answerMode,
    hideTranslation:
      typeof raw.hideTranslation === 'boolean'
        ? raw.hideTranslation
        : DEFAULT_SETTINGS.hideTranslation,
    showTileGlosses:
      typeof raw.showTileGlosses === 'boolean'
        ? raw.showTileGlosses
        : DEFAULT_SETTINGS.showTileGlosses,
    activeChapter: sanitizeChapterId(
      raw.activeChapter,
      DEFAULT_SETTINGS.activeChapter
    ),
    currentChapter: sanitizeChapterId(
      raw.currentChapter,
      DEFAULT_SETTINGS.currentChapter
    ),
    uiStyle: VALID_UI_STYLES.includes(raw.uiStyle as UiStyle)
      ? (raw.uiStyle as UiStyle)
      : DEFAULT_SETTINGS.uiStyle,
    encounterPlayMode: VALID_ENCOUNTER_PLAY_MODES.includes(
      raw.encounterPlayMode as EncounterPlayMode
    )
      ? (raw.encounterPlayMode as EncounterPlayMode)
      : DEFAULT_SETTINGS.encounterPlayMode,
    hasCompletedOnboarding:
      typeof raw.hasCompletedOnboarding === 'boolean'
        ? raw.hasCompletedOnboarding
        : fallbackHasCompletedOnboarding,
  };
}

export function loadSettings(): UserSettings {
  const buildFreshDefaults = (): UserSettings => ({
    ...DEFAULT_SETTINGS,
    lang: detectInitialLang(),
    hasCompletedOnboarding: hasExistingSavedProgress(),
  });

  try {
    const primaryRaw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    const hasPrimary = primaryRaw !== null && primaryRaw.length > 0;
    const raw = hasPrimary
      ? primaryRaw
      : localStorage.getItem(LEGACY_SETTINGS_STORAGE_KEY);
    if (!raw) return buildFreshDefaults();

    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed)) {
      return buildFreshDefaults();
    }

    // Returning learners with pre-onboarding saved settings shouldn't be interrupted
    const settings = sanitizeSettings(parsed, true);
    if (!hasPrimary) {
      saveSettings(settings);
    }
    return settings;
  } catch {
    return buildFreshDefaults();
  }
}

export function saveSettings(settings: UserSettings): void {
  try {
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // ignore storage quota issues
  }
}

/** Returns true if an SRS card is active (not mastered) and due for review now */
export function isSrsDue(item: SrsItem, now: number = Date.now()): boolean {
  return !item.mastered && item.dueAt <= now;
}

/**
 * Inserts or updates an SRS card from a challenge miss or manual bookmark.
 * - On miss: resets to Box 1 and schedules immediately (`dueAt = now`).
 * - On manual bookmark: creates Box 1 card due now (or refreshes snapshot while keeping schedule).
 */
export function upsertSrsItem(
  existing: SrsItem | undefined,
  challenge: GrammarChallenge,
  wasMistake: boolean,
  now: number = Date.now()
): SrsItem {
  const baseFields = {
    id: challenge.id,
    chapter: challenge.chapter,
    grammarTag: challenge.grammarTag,
    prompt: challenge.prompt,
    solution: challenge.solution,
    grammarNote: challenge.grammarNote,
    challengeSnapshot: challenge,
  };

  if (wasMistake) {
    return {
      ...baseFields,
      misses: (existing?.misses ?? 0) + 1,
      mastered: false,
      savedAt: now,
      box: 1,
      dueAt: now,
      intervalDays: 0,
      lastReviewedAt: existing?.lastReviewedAt,
    };
  }

  if (existing) {
    return {
      ...existing,
      ...baseFields,
      savedAt: now,
    };
  }

  return {
    ...baseFields,
    misses: 0,
    mastered: false,
    savedAt: now,
    box: 1,
    dueAt: now,
    intervalDays: 0,
  };
}

/**
 * Grades an SRS card after an active recall attempt using Leitner boxes (1..4).
 * - Correct: promotes box (1->2->3->4), schedules `dueAt` using LEITNER_INTERVALS,
 *   and marks `mastered: true` upon reaching Box 4.
 * - Incorrect: resets to Box 1 with `dueAt = now`, `mastered: false`, increments `misses`.
 */
export function gradeSrsItem(
  item: SrsItem,
  correct: boolean,
  now: number = Date.now()
): SrsItem {
  if (!correct) {
    return {
      ...item,
      misses: item.misses + 1,
      mastered: false,
      box: 1,
      intervalDays: 0,
      dueAt: now,
      lastReviewedAt: now,
    };
  }

  const currentBox = Math.min(4, Math.max(1, Math.floor(item.box || 1)));
  const nextBox = Math.min(4, currentBox + 1);
  const intervalDays = LEITNER_INTERVALS[currentBox];
  const dueAt = now + intervalDays * DAY_MS;

  return {
    ...item,
    box: nextBox,
    intervalDays,
    dueAt,
    mastered: nextBox >= 4,
    lastReviewedAt: now,
  };
}
