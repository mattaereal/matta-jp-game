import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL ?? '').trim();
const SUPABASE_ANON_KEY = (import.meta.env.VITE_SUPABASE_ANON_KEY ?? '').trim();

/**
 * True only when both build-time Supabase env variables are provided.
 * When false, Matta runs 100% offline with localStorage, making zero network calls.
 */
export const isCloudSyncConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

let cachedClient: SupabaseClient | null = null;

/**
 * Lazily returns the shared Supabase browser client, or `null` when cloud sync
 * is not configured so offline builds make zero network requests and log zero errors.
 */
export function getSupabaseClient(): SupabaseClient | null {
  if (!isCloudSyncConfigured) {
    return null;
  }
  if (cachedClient) {
    return cachedClient;
  }

  try {
    cachedClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    });
    return cachedClient;
  } catch {
    return null;
  }
}
