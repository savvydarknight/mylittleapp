import { db as supabase } from "./supabase";

// ─── Categories ───────────────────────────────────────────────────────────────
export async function getCategories() {
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .order("sort_order");
  if (error) throw error;
  return data;
}

// ─── Hero Slides ──────────────────────────────────────────────────────────────
export async function getHeroSlides() {
  const { data, error } = await supabase
    .from("hero_slides")
    .select("*")
    .eq("is_active", true)
    .order("sort_order");
  if (error) throw error;
  return data;
}

// ─── Brands ───────────────────────────────────────────────────────────────────
export async function getBrands() {
  const { data, error } = await supabase.from("brands").select("brand");
  if (error) throw error;
  return data.map((r) => r.brand);
}

// ─── Featured Products (top rated + most reviewed) ───────────────────────────
export async function getFeaturedProducts(limit = 12) {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("is_active", true)
    .order("review_count", { ascending: false })
    .limit(limit);
  if (error) throw error;
  return data;
}

// ─── Top Deals (has original_price, ordered by biggest discount) ──────────────
export async function getTopDeals(limit = 12) {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("is_active", true)
    .not("original_price", "is", null)
    .order("original_price", { ascending: false })
    .limit(limit);
  if (error) throw error;
  return data;
}

// ─── Products by Category ─────────────────────────────────────────────────────
export async function getByCategory(categoryId, limit = 10) {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("is_active", true)
    .eq("category", categoryId)
    .order("review_count", { ascending: false })
    .limit(limit);
  if (error) throw error;
  return data;
}

// ─── Search Suggestions (titles matching query) ───────────────────────────────
export async function getSuggestions(q, limit = 8) {
  const { data, error } = await supabase
    .from("products")
    .select("title")
    .eq("is_active", true)
    .ilike("title", `%${q}%`)
    .limit(limit);
  if (error) throw error;
  return data.map((r) => r.title);
}

// ─── Search Products by title (for Compare page) ─────────────────────────────
export async function searchProducts(q, limit = 5) {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("is_active", true)
    .ilike("title", `%${q}%`)
    .limit(limit);
  if (error) throw error;
  return data;
}

// ─── Wishlist Products (by array of IDs) ──────────────────────────────────────
export async function getProductsByIds(ids) {
  if (!ids.length) return [];
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("is_active", true)
    .in("id", ids);
  if (error) throw error;
  return data;
}
