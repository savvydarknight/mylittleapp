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

export const safeSupabase = supabase ?? {
  from: () => ({ select: () => Promise.resolve({ data: [], error: null, count: 0 }) }),
  auth: { getSession: () => Promise.resolve({ data: { session: null } }) },
};
