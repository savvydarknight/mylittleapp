import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { supabase, isSupabaseReady } from "../lib/supabase";
import { storage } from "../utils";

const AuthContext = createContext(null);

const DEMO_USERS = [
  { id:"demo-1", name:"Alex Johnson", email:"alex@demo.com", password:"Demo1234" },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    if (!isSupabaseReady) {
      const saved = storage.get("cictehro_user");
      const wl    = storage.get("cictehro_wishlist", []);
      if (saved) { setUser(saved); setProfile(saved); }
      setWishlist(wl);
      setLoading(false);
      return;
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUser(session.user);
        fetchProfile(session.user.id);
        fetchWishlist(session.user.id);
      }
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUser(session.user);
        fetchProfile(session.user.id);
        fetchWishlist(session.user.id);
      } else {
        setUser(null); setProfile(null); setWishlist([]);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchProfile = async (userId) => {
    const { data } = await supabase.from("profiles").select("*").eq("id", userId).single();
    if (data) setProfile(data);
  };

  const fetchWishlist = async (userId) => {
    const { data } = await supabase.from("wishlist").select("product_id").eq("user_id", userId);
    if (data) setWishlist(data.map(w => w.product_id));
  };

  const signIn = useCallback(async (email, password) => {
    if (!isSupabaseReady) {
      await new Promise(r => setTimeout(r, 500));
      const found = DEMO_USERS.find(u => u.email === email && u.password === password);
      if (!found) throw new Error("Invalid email or password");
      const { password: _, ...safe } = found;
      setUser(safe); setProfile(safe);
      storage.set("cictehro_user", safe);
      return safe;
    }
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw new Error(error.message);
    return data.user;
  }, []);

  const signUp = useCallback(async ({ name, email, password }) => {
    if (!isSupabaseReady) {
      await new Promise(r => setTimeout(r, 600));
      if (DEMO_USERS.find(u => u.email === email)) throw new Error("Email already registered");
      const newUser = { id: crypto.randomUUID(), name, email };
      DEMO_USERS.push({ ...newUser, password });
      setUser(newUser); setProfile(newUser);
      storage.set("cictehro_user", newUser);
      return newUser;
    }
    const { data, error } = await supabase.auth.signUp({
      email, password,
      options: { data: { name } },
    });
    if (error) throw new Error(error.message);
    return data.user;
  }, []);

  const signOut = useCallback(async () => {
    if (!isSupabaseReady) {
      setUser(null); setProfile(null); setWishlist([]);
      storage.remove("cictehro_user");
      return;
    }
    await supabase.auth.signOut();
    setUser(null); setProfile(null); setWishlist([]);
  }, []);

  const updateProfile = useCallback(async (updates) => {
    if (!isSupabaseReady) {
      const updated = { ...profile, ...updates };
      setProfile(updated);
      storage.set("cictehro_user", updated);
      return;
    }
    const { data } = await supabase.from("profiles").update(updates).eq("id", user.id).select().single();
    if (data) setProfile(data);
  }, [user, profile]);

  const toggleWishlist = useCallback(async (productId) => {
    const isIn = wishlist.includes(productId);
    setWishlist(prev => isIn ? prev.filter(i => i !== productId) : [...prev, productId]);
    if (!isSupabaseReady || !user) {
      const next = isIn ? wishlist.filter(i => i !== productId) : [...wishlist, productId];
      storage.set("cictehro_wishlist", next);
      return;
    }
    if (isIn) {
      await supabase.from("wishlist").delete().eq("user_id", user.id).eq("product_id", productId);
    } else {
      await supabase.from("wishlist").insert({ user_id: user.id, product_id: productId });
    }
  }, [user, wishlist]);

  const isWishlisted = useCallback((id) => wishlist.includes(id), [wishlist]);

  return (
    <AuthContext.Provider value={{
      user, profile, loading,
      signIn, signUp, signOut, updateProfile,
      wishlist, toggleWishlist, isWishlisted,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be inside AuthProvider");
  return ctx;
};