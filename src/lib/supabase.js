import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = SUPABASE_URL
  ? createClient(SUPABASE_URL, SUPABASE_ANON, {
      auth: {
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true,
      },
    })
  : null;

export const isSupabaseReady = !!supabase;

// Null-safe wrapper — callers can use this instead of supabase directly
// to avoid "Cannot read properties of null" when env vars are missing.
export const db = supabase ?? {
  from: () => ({
    select:  () => Promise.resolve({ data: [], error: null, count: 0 }),
    upsert:  () => Promise.resolve({ data: null, error: null }),
    delete:  () => ({ eq: () => Promise.resolve({ error: null }) }),
  }),
  auth: {
    getSession: () => Promise.resolve({ data: { session: null }, error: null }),
    onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
  },
};
