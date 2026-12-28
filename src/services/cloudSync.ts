import { ALL_CHAPTERS_LIST, getStoryActChallenges } from '../data/chapters';
import type { EndingTier, ScenarioSaveState } from '../types/encounters';
import type {
  ChapterId,
  SrsItem,
  UserProgress,
  UserSettings,
} from '../types/game';
import {
  isSrsDue,
  sanitizeChapterId,
  sanitizeProgress,
  sanitizeSettings,
} from '../utils/storage';
import { getSupabaseClient, isCloudSyncConfigured } from './supabaseClient';

export type CloudSyncStatus =
  | 'offline'
  | 'signed-out'
  | 'syncing'
  | 'synced'
  | 'error';

export type CloudUserRole = 'student' | 'teacher';

export interface CloudProfile {
  id: string;
  displayName: string;
  role: CloudUserRole;
  teacherCode: string | null;
  updatedAt: string;
}

export interface LinkedTeacher {
  linkId: string;
  teacherId: string;
  displayName: string;
  teacherCode: string | null;
  linkedAt: string;
}

export interface StudentChapterProgress {
  chapterId: ChapterId;
  completedChallenges: number;
  totalChallenges: number;
  completedPercent: number;
}

export interface LinkedStudentSummary {
  studentId: string;
  displayName: string;
  currentChapter: ChapterId;
  xp: number;
  streak: number;
  bestStreak: number;
  dailyStreak: number;
  bestDailyStreak: number;
  completedCount: number;
  stampsCount: number;
  masteredVisualCount: number;
  dueSrsCount: number;
  updatedAt: string | null;
  linkedAt: string;
  chapterBreakdown: StudentChapterProgress[];
}

export interface CloudProgressSnapshot {
  progress: UserProgress;
  settings: UserSettings | null;
  updatedAt: string;
}

export type CloudErrorCode =
  | 'not_configured'
  | 'invalid_input'
  | 'not_found'
  | 'self_link'
  | 'unknown';

export type CloudResult<T = void> =
  | { ok: true; data: T }
  | { ok: false; error: string; errorCode?: CloudErrorCode };

interface DailyStreakExtra {
  dailyStreak?: number;
  bestDailyStreak?: number;
  lastStudyDate?: string | null;
  studyDates?: string[];
}

interface ProfileRow {
  id: string;
  display_name: string | null;
  role: string | null;
  teacher_code: string | null;
  updated_at: string | null;
}

interface TeacherLinkRow {
  id: string;
  student_id: string;
  teacher_id: string;
  created_at: string;
}

interface StudentProgressRow {
  user_id: string;
  current_chapter: number | null;
  xp: number | null;
  streak: number | null;
  completed_count: number | null;
  mastered_visual_count: number | null;
  due_srs_count: number | null;
  progress_json: unknown;
  settings_json: unknown;
  updated_at: string | null;
}

/** Excludes visually ambiguous characters 0, O, 1, and I. */
const TEACHER_CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const TEACHER_CODE_LENGTH = 4;
const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const MAX_STUDY_DATES = 90;

const ENDING_TIER_RANK: Record<EndingTier, number> = {
  detour: 1,
  silver: 2,
  gold: 3,
};

function isRecord(val: unknown): val is Record<string, unknown> {
  return typeof val === 'object' && val !== null && !Array.isArray(val);
}

function toNonNegInt(val: unknown, fallback = 0): number {
  return typeof val === 'number' && Number.isFinite(val) && val >= 0
    ? Math.floor(val)
    : fallback;
}

function isValidDateKey(val: unknown): val is string {
  return typeof val === 'string' && ISO_DATE_RE.test(val);
}

function stepBackOneDay(dateKey: string): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d - 1));
  const year = dt.getUTCFullYear();
  const month = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const day = String(dt.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function extractDailyStreakExtra(raw: unknown): {
  hasAny: boolean;
  dailyStreak: number;
  bestDailyStreak: number;
  lastStudyDate: string | null;
  studyDates: string[];
} {
  if (!isRecord(raw)) {
    return {
      hasAny: false,
      dailyStreak: 0,
      bestDailyStreak: 0,
      lastStudyDate: null,
      studyDates: [],
    };
  }

  const hasAny =
    'dailyStreak' in raw ||
    'bestDailyStreak' in raw ||
    'lastStudyDate' in raw ||
    'studyDates' in raw;

  const dailyStreak = toNonNegInt(raw.dailyStreak, 0);
  const bestDailyStreak = Math.max(
    dailyStreak,
    toNonNegInt(raw.bestDailyStreak, 0)
  );
  const lastStudyDate = isValidDateKey(raw.lastStudyDate)
    ? raw.lastStudyDate
    : null;

  const dateSet = new Set<string>();
  if (Array.isArray(raw.studyDates)) {
    for (const entry of raw.studyDates) {
      if (isValidDateKey(entry)) {
        dateSet.add(entry);
      }
    }
  }
  if (lastStudyDate) {
    dateSet.add(lastStudyDate);
  }
  const studyDates = Array.from(dateSet).sort().slice(-MAX_STUDY_DATES);

  return {
    hasAny,
    dailyStreak,
    bestDailyStreak,
    lastStudyDate,
    studyDates,
  };
}

function sanitizeProgressPreservingDaily(raw: unknown): UserProgress {
  const sanitized = sanitizeProgress(raw);
  const extra = extractDailyStreakExtra(raw);
  if (extra.hasAny) {
    const target = sanitized as UserProgress & DailyStreakExtra;
    if (typeof target.dailyStreak !== 'number') {
      target.dailyStreak = extra.dailyStreak;
    }
    if (typeof target.bestDailyStreak !== 'number') {
      target.bestDailyStreak = extra.bestDailyStreak;
    }
    if (target.lastStudyDate === undefined) {
      target.lastStudyDate = extra.lastStudyDate;
    }
    if (!Array.isArray(target.studyDates)) {
      target.studyDates = extra.studyDates;
    }
  }
  return sanitized;
}

function unionStrings(a: readonly string[], b: readonly string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const item of a) {
    if (!seen.has(item)) {
      seen.add(item);
      out.push(item);
    }
  }
  for (const item of b) {
    if (!seen.has(item)) {
      seen.add(item);
      out.push(item);
    }
  }
  return out;
}

function pickBestTier(
  a?: EndingTier,
  b?: EndingTier
): EndingTier | undefined {
  if (!a) return b;
  if (!b) return a;
  return ENDING_TIER_RANK[a] >= ENDING_TIER_RANK[b] ? a : b;
}

function mergeScenarioState(
  local: ScenarioSaveState,
  cloud: ScenarioSaveState
): ScenarioSaveState {
  const bestTier = pickBestTier(local.bestTier, cloud.bestTier);
  return {
    unlockedEndingIds: unionStrings(
      local.unlockedEndingIds,
      cloud.unlockedEndingIds
    ),
    ...(bestTier ? { bestTier } : {}),
    completedInFlow: local.completedInFlow || cloud.completedInFlow,
    completedInPractice: local.completedInPractice || cloud.completedInPractice,
    plays: Math.max(local.plays, cloud.plays),
  };
}

function mergeSrsItem(local: SrsItem, cloud: SrsItem): SrsItem {
  const localRecency = Math.max(local.lastReviewedAt ?? 0, local.savedAt ?? 0);
  const cloudRecency = Math.max(cloud.lastReviewedAt ?? 0, cloud.savedAt ?? 0);

  let winner: SrsItem;
  let other: SrsItem;

  if (localRecency !== cloudRecency) {
    winner = localRecency > cloudRecency ? local : cloud;
    other = localRecency > cloudRecency ? cloud : local;
  } else if (local.box !== cloud.box) {
    winner = local.box > cloud.box ? local : cloud;
    other = local.box > cloud.box ? cloud : local;
  } else if (local.mastered !== cloud.mastered) {
    winner = local.mastered ? local : cloud;
    other = local.mastered ? cloud : local;
  } else {
    winner = local;
    other = cloud;
  }

  return {
    ...winner,
    challengeSnapshot: winner.challengeSnapshot ?? other.challengeSnapshot,
  };
}

/**
 * Generates a readable teacher invite code of the form `MTT-XXXX`,
 * intentionally omitting ambiguous characters (`0`, `O`, `1`, `I`).
 */
export function generateTeacherCode(): string {
  const chars: string[] = [];
  const alphabetLen = TEACHER_CODE_ALPHABET.length;

  if (
    typeof crypto !== 'undefined' &&
    typeof crypto.getRandomValues === 'function'
  ) {
    const bytes = new Uint8Array(TEACHER_CODE_LENGTH);
    crypto.getRandomValues(bytes);
    for (let i = 0; i < TEACHER_CODE_LENGTH; i += 1) {
      chars.push(TEACHER_CODE_ALPHABET[bytes[i] % alphabetLen]);
    }
  } else {
    for (let i = 0; i < TEACHER_CODE_LENGTH; i += 1) {
      const idx = Math.floor(Math.random() * alphabetLen);
      chars.push(TEACHER_CODE_ALPHABET[idx]);
    }
  }

  return `MTT-${chars.join('')}`;
}

/**
 * Normalizes a user-entered teacher invite code (e.g. `mtt482k` -> `MTT-482K`).
 */
export function normalizeTeacherCode(raw: string): string {
  const clean = raw.trim().toUpperCase().replace(/\s+/g, '');
  if (/^MTT[A-Z0-9]{4}$/.test(clean)) {
    return `MTT-${clean.slice(3)}`;
  }
  return clean;
}

/**
 * Conflict-free merge of local and cloud `UserProgress` snapshots.
 * Keeps max numeric milestones, unions completed/discovered/mastered sets,
 * merges encounter save states & SRS items by newest activity/higher Leitner box,
 * and safely merges calendar daily-streak fields when present.
 */
export function mergeUserProgress(
  local: UserProgress,
  cloud: UserProgress
): UserProgress {
  const encounterProgress: Record<string, ScenarioSaveState> = {};
  const scenarioIds = new Set([
    ...Object.keys(cloud.encounterProgress),
    ...Object.keys(local.encounterProgress),
  ]);
  for (const id of scenarioIds) {
    const l = local.encounterProgress[id];
    const c = cloud.encounterProgress[id];
    if (l && c) {
      encounterProgress[id] = mergeScenarioState(l, c);
    } else if (l) {
      encounterProgress[id] = {
        ...l,
        unlockedEndingIds: [...l.unlockedEndingIds],
      };
    } else if (c) {
      encounterProgress[id] = {
        ...c,
        unlockedEndingIds: [...c.unlockedEndingIds],
      };
    }
  }

  const srsItems: Record<string, SrsItem> = {};
  const srsIds = new Set([
    ...Object.keys(cloud.srsItems),
    ...Object.keys(local.srsItems),
  ]);
  for (const id of srsIds) {
    const l = local.srsItems[id];
    const c = cloud.srsItems[id];
    if (l && c) {
      srsItems[id] = mergeSrsItem(l, c);
    } else if (l) {
      srsItems[id] = { ...l };
    } else if (c) {
      srsItems[id] = { ...c };
    }
  }

  const streak = Math.max(local.streak, cloud.streak);
  const bestStreak = Math.max(local.bestStreak, cloud.bestStreak, streak);

  const merged: UserProgress = {
    ...local,
    xp: Math.max(local.xp, cloud.xp),
    streak,
    bestStreak,
    completedChallengeIds: unionStrings(
      local.completedChallengeIds,
      cloud.completedChallengeIds
    ),
    discoveredHotspotIds: unionStrings(
      local.discoveredHotspotIds,
      cloud.discoveredHotspotIds
    ),
    srsItems,
    chosenDesires: {
      ...cloud.chosenDesires,
      ...local.chosenDesires,
    },
    solvedPuzzleIds: unionStrings(local.solvedPuzzleIds, cloud.solvedPuzzleIds),
    stamps: unionStrings(local.stamps, cloud.stamps),
    bestBlitzScore: Math.max(local.bestBlitzScore, cloud.bestBlitzScore),
    goldHankos: unionStrings(local.goldHankos, cloud.goldHankos),
    completedStemIds: unionStrings(
      local.completedStemIds,
      cloud.completedStemIds
    ),
    masteredVisualIds: unionStrings(
      local.masteredVisualIds,
      cloud.masteredVisualIds
    ),
    masteredScriptIds: unionStrings(
      local.masteredScriptIds,
      cloud.masteredScriptIds
    ),
    bestVisualStreak: Math.max(local.bestVisualStreak, cloud.bestVisualStreak),
    encounterProgress,
  };

  // Safely merge optional/upcoming calendar daily-streak fields without tight type coupling
  const localDaily = extractDailyStreakExtra(local);
  const cloudDaily = extractDailyStreakExtra(cloud);

  if (localDaily.hasAny || cloudDaily.hasAny) {
    const dateSet = new Set<string>([
      ...localDaily.studyDates,
      ...cloudDaily.studyDates,
    ]);
    if (localDaily.lastStudyDate) dateSet.add(localDaily.lastStudyDate);
    if (cloudDaily.lastStudyDate) dateSet.add(cloudDaily.lastStudyDate);

    const studyDates = Array.from(dateSet).sort().slice(-MAX_STUDY_DATES);
    const latestFromDates =
      studyDates.length > 0 ? studyDates[studyDates.length - 1] : null;

    const candidates = [
      localDaily.lastStudyDate,
      cloudDaily.lastStudyDate,
      latestFromDates,
    ].filter((d): d is string => d !== null);
    candidates.sort();
    const lastStudyDate =
      candidates.length > 0 ? candidates[candidates.length - 1] : null;

    let trailingConsecutive = 0;
    if (lastStudyDate) {
      let cursor = lastStudyDate;
      while (dateSet.has(cursor)) {
        trailingConsecutive += 1;
        cursor = stepBackOneDay(cursor);
      }
    }

    let baseDailyStreak = 0;
    if (lastStudyDate) {
      const localMatches = localDaily.lastStudyDate === lastStudyDate;
      const cloudMatches = cloudDaily.lastStudyDate === lastStudyDate;
      if (localMatches && cloudMatches) {
        baseDailyStreak = Math.max(
          localDaily.dailyStreak,
          cloudDaily.dailyStreak
        );
      } else if (localMatches) {
        baseDailyStreak = localDaily.dailyStreak;
      } else if (cloudMatches) {
        baseDailyStreak = cloudDaily.dailyStreak;
      }
    }

    const dailyStreak = lastStudyDate
      ? Math.max(baseDailyStreak, trailingConsecutive)
      : 0;
    const bestDailyStreak = Math.max(
      localDaily.bestDailyStreak,
      cloudDaily.bestDailyStreak,
      dailyStreak
    );

    const target = merged as UserProgress & DailyStreakExtra;
    target.dailyStreak = dailyStreak;
    target.bestDailyStreak = bestDailyStreak;
    target.lastStudyDate = lastStudyDate;
    target.studyDates = studyDates;
  }

  return merged;
}

/**
 * Computes per-chapter story challenge completion breakdown from a student's progress.
 */
export function computeChapterBreakdown(
  progress: UserProgress
): StudentChapterProgress[] {
  const completedSet = new Set(progress.completedChallengeIds);

  return ALL_CHAPTERS_LIST.map((chapter) => {
    const activeIds = new Set<string>();
    const extraBranchIds = new Set<string>();

    for (const act of chapter.acts) {
      const activeChallenges = getStoryActChallenges(
        act,
        progress.chosenDesires
      );
      for (const ch of activeChallenges) {
        activeIds.add(ch.id);
      }
      if (act.branchPoint) {
        for (const opt of act.branchPoint.options) {
          if (!activeIds.has(opt.challenge.id)) {
            extraBranchIds.add(opt.challenge.id);
          }
        }
      }
    }

    const totalChallenges = activeIds.size;
    let completedChallenges = 0;
    for (const id of activeIds) {
      if (completedSet.has(id)) {
        completedChallenges += 1;
      }
    }
    if (completedChallenges < totalChallenges) {
      for (const id of extraBranchIds) {
        if (completedSet.has(id)) {
          completedChallenges = Math.min(
            totalChallenges,
            completedChallenges + 1
          );
        }
      }
    }

    const completedPercent =
      totalChallenges > 0
        ? Math.round((completedChallenges / totalChallenges) * 100)
        : 0;

    return {
      chapterId: chapter.id,
      completedChallenges,
      totalChallenges,
      completedPercent,
    };
  });
}

function mapProfileRow(row: ProfileRow): CloudProfile {
  return {
    id: row.id,
    displayName: (row.display_name ?? '').trim(),
    role: row.role === 'teacher' ? 'teacher' : 'student',
    teacherCode: row.teacher_code ? row.teacher_code.trim() : null,
    updatedAt: row.updated_at ?? new Date().toISOString(),
  };
}

export async function sendMagicLink(email: string): Promise<CloudResult> {
  const supabase = getSupabaseClient();
  if (!supabase || !isCloudSyncConfigured) {
    return {
      ok: false,
      error: 'Cloud sync is not configured',
      errorCode: 'not_configured',
    };
  }

  const cleanEmail = email.trim().toLowerCase();
  if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return {
      ok: false,
      error: 'Invalid email address',
      errorCode: 'invalid_input',
    };
  }

  const emailRedirectTo =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : undefined;

  const { error } = await supabase.auth.signInWithOtp({
    email: cleanEmail,
    options: {
      emailRedirectTo,
    },
  });

  if (error) {
    return { ok: false, error: error.message, errorCode: 'unknown' };
  }
  return { ok: true, data: undefined };
}

export async function verifyEmailOtp(
  email: string,
  token: string
): Promise<CloudResult<{ userId: string }>> {
  const supabase = getSupabaseClient();
  if (!supabase || !isCloudSyncConfigured) {
    return {
      ok: false,
      error: 'Cloud sync is not configured',
      errorCode: 'not_configured',
    };
  }

  const cleanEmail = email.trim().toLowerCase();
  const cleanToken = token.replace(/[\s-]+/g, '').trim();

  if (!cleanEmail || !/^\d{6}$/.test(cleanToken)) {
    return {
      ok: false,
      error: 'Please enter a valid 6-digit code',
      errorCode: 'invalid_input',
    };
  }

  const { data, error } = await supabase.auth.verifyOtp({
    email: cleanEmail,
    token: cleanToken,
    type: 'email',
  });

  if (error || !data.user) {
    return {
      ok: false,
      error: error?.message ?? 'Invalid or expired code',
      errorCode: 'unknown',
    };
  }

  return { ok: true, data: { userId: data.user.id } };
}

export async function signOutCloud(): Promise<CloudResult> {
  const supabase = getSupabaseClient();
  if (!supabase || !isCloudSyncConfigured) {
    return { ok: true, data: undefined };
  }

  const { error } = await supabase.auth.signOut();
  if (error) {
    return { ok: false, error: error.message, errorCode: 'unknown' };
  }
  return { ok: true, data: undefined };
}

export async function fetchCloudProfile(
  userId: string
): Promise<CloudResult<CloudProfile | null>> {
  const supabase = getSupabaseClient();
  if (!supabase || !isCloudSyncConfigured) {
    return { ok: true, data: null };
  }

  const { data, error } = await supabase
    .from('profiles')
    .select('id, display_name, role, teacher_code, updated_at')
    .eq('id', userId)
    .maybeSingle();

  if (error) {
    return { ok: false, error: error.message, errorCode: 'unknown' };
  }
  if (!data) {
    return { ok: true, data: null };
  }
  return { ok: true, data: mapProfileRow(data as ProfileRow) };
}

export async function updateDisplayName(
  userId: string,
  name: string
): Promise<CloudResult<CloudProfile>> {
  const supabase = getSupabaseClient();
  if (!supabase || !isCloudSyncConfigured) {
    return {
      ok: false,
      error: 'Cloud sync is not configured',
      errorCode: 'not_configured',
    };
  }

  const cleanName = name.trim().slice(0, 60);
  if (!cleanName) {
    return {
      ok: false,
      error: 'Display name cannot be empty',
      errorCode: 'invalid_input',
    };
  }

  const nowIso = new Date().toISOString();
  const { data, error } = await supabase
    .from('profiles')
    .update({ display_name: cleanName, updated_at: nowIso })
    .eq('id', userId)
    .select('id, display_name, role, teacher_code, updated_at')
    .maybeSingle();

  if (error) {
    return { ok: false, error: error.message, errorCode: 'unknown' };
  }

  if (data) {
    return { ok: true, data: mapProfileRow(data as ProfileRow) };
  }

  // Fallback insert if profile row was missing
  const { data: inserted, error: insertError } = await supabase
    .from('profiles')
    .insert({ id: userId, display_name: cleanName, updated_at: nowIso })
    .select('id, display_name, role, teacher_code, updated_at')
    .single();

  if (insertError || !inserted) {
    return {
      ok: false,
      error: insertError?.message ?? 'Could not save profile',
      errorCode: 'unknown',
    };
  }

  return { ok: true, data: mapProfileRow(inserted as ProfileRow) };
}

export async function toggleTeacherRole(
  userId: string,
  enableTeacher: boolean
): Promise<CloudResult<CloudProfile>> {
  const supabase = getSupabaseClient();
  if (!supabase || !isCloudSyncConfigured) {
    return {
      ok: false,
      error: 'Cloud sync is not configured',
      errorCode: 'not_configured',
    };
  }

  const existing = await fetchCloudProfile(userId);
  const existingCode = existing.ok ? existing.data?.teacherCode ?? null : null;
  const nowIso = new Date().toISOString();

  if (!enableTeacher) {
    const { data, error } = await supabase
      .from('profiles')
      .update({ role: 'student', updated_at: nowIso })
      .eq('id', userId)
      .select('id, display_name, role, teacher_code, updated_at')
      .single();

    if (error || !data) {
      return {
        ok: false,
        error: error?.message ?? 'Could not update role',
        errorCode: 'unknown',
      };
    }
    return { ok: true, data: mapProfileRow(data as ProfileRow) };
  }

  // Enable teacher mode: reuse existing teacher_code or generate a fresh unique MTT-XXXX
  const maxAttempts = 5;
  for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
    const candidateCode =
      attempt === 0 && existingCode ? existingCode : generateTeacherCode();

    const { data, error } = await supabase
      .from('profiles')
      .update({
        role: 'teacher',
        teacher_code: candidateCode,
        updated_at: nowIso,
      })
      .eq('id', userId)
      .select('id, display_name, role, teacher_code, updated_at')
      .single();

    if (!error && data) {
      return { ok: true, data: mapProfileRow(data as ProfileRow) };
    }

    // Retry only on unique constraint violation for teacher_code
    if (error?.code !== '23505') {
      return {
        ok: false,
        error: error?.message ?? 'Could not enable teacher mode',
        errorCode: 'unknown',
      };
    }
  }

  return {
    ok: false,
    error: 'Could not generate a unique teacher code. Please try again.',
    errorCode: 'unknown',
  };
}

export async function linkTeacherByCode(
  code: string
): Promise<CloudResult<{ teacherId: string; teacherName: string }>> {
  const supabase = getSupabaseClient();
  if (!supabase || !isCloudSyncConfigured) {
    return {
      ok: false,
      error: 'Cloud sync is not configured',
      errorCode: 'not_configured',
    };
  }

  const normalized = normalizeTeacherCode(code);
  if (!normalized || normalized.length < 4) {
    return {
      ok: false,
      error: 'Invalid teacher code',
      errorCode: 'invalid_input',
    };
  }

  const { data, error } = await supabase.rpc('link_teacher_by_code', {
    invite_code: normalized,
  });

  if (error) {
    const msg = error.message || 'Could not link teacher';
    if (/not found/i.test(msg)) {
      return { ok: false, error: msg, errorCode: 'not_found' };
    }
    if (/yourself|own teacher/i.test(msg)) {
      return { ok: false, error: msg, errorCode: 'self_link' };
    }
    return { ok: false, error: msg, errorCode: 'unknown' };
  }

  const payload = isRecord(data) ? data : {};
  const teacherId =
    typeof payload.teacher_id === 'string' ? payload.teacher_id : '';
  const teacherName =
    typeof payload.teacher_name === 'string' && payload.teacher_name.trim()
      ? payload.teacher_name.trim()
      : 'Sensei';

  return {
    ok: true,
    data: { teacherId, teacherName },
  };
}

export async function fetchLinkedTeachers(
  studentId: string
): Promise<CloudResult<LinkedTeacher[]>> {
  const supabase = getSupabaseClient();
  if (!supabase || !isCloudSyncConfigured) {
    return { ok: true, data: [] };
  }

  const { data: links, error: linksError } = await supabase
    .from('teacher_links')
    .select('id, student_id, teacher_id, created_at')
    .eq('student_id', studentId)
    .order('created_at', { ascending: false });

  if (linksError) {
    return { ok: false, error: linksError.message, errorCode: 'unknown' };
  }

  const linkRows = (links ?? []) as TeacherLinkRow[];
  if (linkRows.length === 0) {
    return { ok: true, data: [] };
  }

  const teacherIds = Array.from(new Set(linkRows.map((row) => row.teacher_id)));
  const { data: profiles, error: profilesError } = await supabase
    .from('profiles')
    .select('id, display_name, teacher_code')
    .in('id', teacherIds);

  if (profilesError) {
    return { ok: false, error: profilesError.message, errorCode: 'unknown' };
  }

  const profileMap = new Map<
    string,
    { display_name: string | null; teacher_code: string | null }
  >();
  for (const row of (profiles ?? []) as Array<{
    id: string;
    display_name: string | null;
    teacher_code: string | null;
  }>) {
    profileMap.set(row.id, row);
  }

  const result: LinkedTeacher[] = linkRows.map((link) => {
    const profile = profileMap.get(link.teacher_id);
    const displayName = (profile?.display_name ?? '').trim() || 'Sensei';
    return {
      linkId: link.id,
      teacherId: link.teacher_id,
      displayName,
      teacherCode: profile?.teacher_code ?? null,
      linkedAt: link.created_at,
    };
  });

  return { ok: true, data: result };
}

export async function unlinkTeacher(
  studentId: string,
  teacherId: string
): Promise<CloudResult> {
  const supabase = getSupabaseClient();
  if (!supabase || !isCloudSyncConfigured) {
    return { ok: true, data: undefined };
  }

  const { error } = await supabase
    .from('teacher_links')
    .delete()
    .eq('student_id', studentId)
    .eq('teacher_id', teacherId);

  if (error) {
    return { ok: false, error: error.message, errorCode: 'unknown' };
  }
  return { ok: true, data: undefined };
}

export async function fetchLinkedStudents(
  teacherId: string
): Promise<CloudResult<LinkedStudentSummary[]>> {
  const supabase = getSupabaseClient();
  if (!supabase || !isCloudSyncConfigured) {
    return { ok: true, data: [] };
  }

  const { data: links, error: linksError } = await supabase
    .from('teacher_links')
    .select('id, student_id, teacher_id, created_at')
    .eq('teacher_id', teacherId)
    .order('created_at', { ascending: false });

  if (linksError) {
    return { ok: false, error: linksError.message, errorCode: 'unknown' };
  }

  const linkRows = (links ?? []) as TeacherLinkRow[];
  if (linkRows.length === 0) {
    return { ok: true, data: [] };
  }

  const studentIds = Array.from(new Set(linkRows.map((row) => row.student_id)));

  const [profilesRes, progressRes] = await Promise.all([
    supabase
      .from('profiles')
      .select('id, display_name')
      .in('id', studentIds),
    supabase
      .from('student_progress')
      .select(
        'user_id, current_chapter, xp, streak, completed_count, mastered_visual_count, due_srs_count, progress_json, settings_json, updated_at'
      )
      .in('user_id', studentIds),
  ]);

  if (profilesRes.error) {
    return {
      ok: false,
      error: profilesRes.error.message,
      errorCode: 'unknown',
    };
  }
  if (progressRes.error) {
    return {
      ok: false,
      error: progressRes.error.message,
      errorCode: 'unknown',
    };
  }

  const profileMap = new Map<string, string>();
  for (const row of (profilesRes.data ?? []) as Array<{
    id: string;
    display_name: string | null;
  }>) {
    profileMap.set(row.id, (row.display_name ?? '').trim());
  }

  const progressMap = new Map<string, StudentProgressRow>();
  for (const row of (progressRes.data ?? []) as StudentProgressRow[]) {
    progressMap.set(row.user_id, row);
  }

  const now = Date.now();
  const summaries: LinkedStudentSummary[] = linkRows.map((link) => {
    const rawName = profileMap.get(link.student_id) ?? '';
    const progRow = progressMap.get(link.student_id);
    const parsedProgress = sanitizeProgressPreservingDaily(
      progRow?.progress_json
    );
    const dailyExtra = extractDailyStreakExtra(progRow?.progress_json);

    const computedDueSrs = Object.values(parsedProgress.srsItems).filter(
      (item) => isSrsDue(item, now)
    ).length;

    const currentChapter = sanitizeChapterId(progRow?.current_chapter, 1);
    const xp = toNonNegInt(progRow?.xp, parsedProgress.xp);
    const streak = toNonNegInt(progRow?.streak, parsedProgress.streak);
    const completedCount = toNonNegInt(
      progRow?.completed_count,
      parsedProgress.completedChallengeIds.length
    );
    const masteredVisualCount = toNonNegInt(
      progRow?.mastered_visual_count,
      parsedProgress.masteredVisualIds.length
    );
    const dueSrsCount = progRow
      ? Math.max(computedDueSrs, toNonNegInt(progRow.due_srs_count, 0))
      : computedDueSrs;

    return {
      studentId: link.student_id,
      displayName: rawName || 'Learner',
      currentChapter,
      xp,
      streak,
      bestStreak: Math.max(parsedProgress.bestStreak, streak),
      dailyStreak: dailyExtra.dailyStreak,
      bestDailyStreak: dailyExtra.bestDailyStreak,
      completedCount,
      stampsCount: parsedProgress.stamps.length,
      masteredVisualCount,
      dueSrsCount,
      updatedAt: progRow?.updated_at ?? null,
      linkedAt: link.created_at,
      chapterBreakdown: computeChapterBreakdown(parsedProgress),
    };
  });

  // Sort most recently active first, falling back to link date
  summaries.sort((a, b) => {
    const aTime = a.updatedAt ? Date.parse(a.updatedAt) : 0;
    const bTime = b.updatedAt ? Date.parse(b.updatedAt) : 0;
    if (bTime !== aTime) return bTime - aTime;
    return Date.parse(b.linkedAt) - Date.parse(a.linkedAt);
  });

  return { ok: true, data: summaries };
}

export async function pushCloudProgress(
  userId: string,
  progress: UserProgress,
  settings: UserSettings
): Promise<CloudResult<{ updatedAt: string }>> {
  const supabase = getSupabaseClient();
  if (!supabase || !isCloudSyncConfigured) {
    return {
      ok: false,
      error: 'Cloud sync is not configured',
      errorCode: 'not_configured',
    };
  }

  const now = Date.now();
  const updatedAt = new Date(now).toISOString();
  const dueSrsCount = Object.values(progress.srsItems).filter((item) =>
    isSrsDue(item, now)
  ).length;

  const { error } = await supabase.from('student_progress').upsert(
    {
      user_id: userId,
      current_chapter: sanitizeChapterId(settings.currentChapter, 1),
      xp: toNonNegInt(progress.xp, 0),
      streak: toNonNegInt(progress.streak, 0),
      completed_count: progress.completedChallengeIds.length,
      mastered_visual_count: progress.masteredVisualIds.length,
      due_srs_count: dueSrsCount,
      progress_json: progress,
      settings_json: settings,
      updated_at: updatedAt,
    },
    { onConflict: 'user_id' }
  );

  if (error) {
    return { ok: false, error: error.message, errorCode: 'unknown' };
  }

  return { ok: true, data: { updatedAt } };
}

export async function pullCloudProgress(
  userId: string
): Promise<CloudResult<CloudProgressSnapshot | null>> {
  const supabase = getSupabaseClient();
  if (!supabase || !isCloudSyncConfigured) {
    return { ok: true, data: null };
  }

  const { data, error } = await supabase
    .from('student_progress')
    .select('progress_json, settings_json, updated_at')
    .eq('user_id', userId)
    .maybeSingle();

  if (error) {
    return { ok: false, error: error.message, errorCode: 'unknown' };
  }

  if (!data) {
    return { ok: true, data: null };
  }

  const row = data as {
    progress_json: unknown;
    settings_json: unknown;
    updated_at: string | null;
  };

  const progress = sanitizeProgressPreservingDaily(row.progress_json);
  const settings =
    isRecord(row.settings_json) && Object.keys(row.settings_json).length > 0
      ? sanitizeSettings(row.settings_json, true)
      : null;

  return {
    ok: true,
    data: {
      progress,
      settings,
      updatedAt: row.updated_at ?? new Date().toISOString(),
    },
  };
}
