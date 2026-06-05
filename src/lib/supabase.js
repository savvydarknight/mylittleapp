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

// Chainable null-safe proxy — handles any depth of .from().select().eq().order().limit() etc.
// Resolves to { data: [], error: null, count: 0 } for any terminal await.
function makeChain() {
  const EMPTY = { data: [], error: null, count: 0 };

  const thenable = {
    then(resolve) { return Promise.resolve(EMPTY).then(resolve); },
    catch(reject) { return Promise.resolve(EMPTY).catch(reject); },
  };

  return new Proxy(thenable, {
    get(target, prop) {
      if (prop === "then" || prop === "catch") return target[prop];
      // Any method call returns another chainable proxy
      return () => makeChain();
    },
  });
}

export const db = supabase ?? {
  from: () => makeChain(),
  auth: {
    getSession:          () => Promise.resolve({ data: { session: null }, error: null }),
    onAuthStateChange:   ()  => ({ data: { subscription: { unsubscribe: () => {} } } }),
    signInWithPassword:  () => Promise.resolve({ data: null, error: { message: "Supabase not configured" } }),
    signUp:              () => Promise.resolve({ data: null, error: { message: "Supabase not configured" } }),
    signOut:             () => Promise.resolve({ error: null }),
  },
};
