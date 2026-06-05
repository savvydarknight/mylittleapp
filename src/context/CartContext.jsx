import { createContext, useContext, useReducer, useEffect, useCallback, useState } from "react";
import { supabase, isSupabaseReady } from "../lib/supabase";
import { storage, uuid } from "../utils";
import { useAuth } from "./AuthContext";

const CartContext = createContext(null);

function reducer(state, action) {
  switch (action.type) {
    case "INIT": return action.items;
    case "ADD": {
      const key = action.item.id;
      const ex = state.find(i => i.id === key);
      if (ex) return state.map(i => i.id === key ? { ...i, qty: i.qty + (action.item.qty || 1) } : i);
      return [...state, { ...action.item, qty: action.item.qty || 1, cartId: uuid() }];
    }
    case "REMOVE":     return state.filter(i => i.cartId !== action.cartId);
    case "UPDATE_QTY": return state.map(i => i.cartId === action.cartId ? { ...i, qty: Math.max(1, action.qty) } : i);
    case "CLEAR":      return [];
    default:           return state;
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, []);
  const [open, setOpen] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    if (isSupabaseReady && user) {
      supabase
        .from("cart_with_products")
        .select("*")
        .eq("user_id", user.id)
        .then(({ data }) => {
          if (data?.length) {
            dispatch({
              type: "INIT",
              items: data.map(row => ({
                id: row.product_id, cartId: row.id,
                title: row.title, brand: row.brand,
                price: Number(row.price),
                originalPrice: row.original_price ? Number(row.original_price) : undefined,
                img: row.images?.[0], slug: row.slug, qty: row.qty,
              })),
            });
          }
        });
    } else {
      const saved = storage.get("cictehro_cart", []);
      if (saved.length) dispatch({ type: "INIT", items: saved });
    }
  }, [user]);

  useEffect(() => {
    if (!isSupabaseReady || !user) {
      storage.set("cictehro_cart", items);
    }
  }, [items, user]);

  const syncToSupabase = useCallback(async (item, qty) => {
    if (!isSupabaseReady || !user) return;
    await supabase.from("cart_items").upsert(
      { user_id: user.id, product_id: item.id, qty },
      { onConflict: "user_id,product_id" }
    );
  }, [user]);

  const removeFromSupabase = useCallback(async (productId) => {
    if (!isSupabaseReady || !user) return;
    await supabase.from("cart_items").delete().eq("user_id", user.id).eq("product_id", productId);
  }, [user]);

  const add = useCallback((item, openDrawer = true) => {
    dispatch({ type: "ADD", item });
    if (openDrawer) setOpen(true);
    syncToSupabase(item, (items.find(i => i.id === item.id)?.qty || 0) + (item.qty || 1));
  }, [items, syncToSupabase]);

  const remove = useCallback((cartId) => {
    const item = items.find(i => i.cartId === cartId);
    dispatch({ type: "REMOVE", cartId });
    if (item) removeFromSupabase(item.id);
  }, [items, removeFromSupabase]);

  const updateQty = useCallback((cartId, qty) => {
    dispatch({ type: "UPDATE_QTY", cartId, qty });
    const item = items.find(i => i.cartId === cartId);
    if (item) syncToSupabase(item, qty);
  }, [items, syncToSupabase]);

  const clear = useCallback(() => {
    dispatch({ type: "CLEAR" });
    if (isSupabaseReady && user) {
      supabase.from("cart_items").delete().eq("user_id", user.id);
    }
  }, [user]);

  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const count    = items.reduce((s, i) => s + i.qty, 0);
  const shipping = subtotal >= 50 ? 0 : 5.99;
  const total    = subtotal + shipping;
  const savings  = items.reduce((s, i) => s + (i.originalPrice ? (i.originalPrice - i.price) * i.qty : 0), 0);

  return (
    <CartContext.Provider value={{ items, add, remove, updateQty, clear, subtotal, total, shipping, count, savings, open, setOpen }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be inside CartProvider");
  return ctx;
};
