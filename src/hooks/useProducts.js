import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";

export function useProducts({
  q, category, brand, minPrice, maxPrice, minRating,
  sort = "relevance", page = 1, limit = 24
} = {}) {
  const [data, setData]     = useState({ products: [], total: 0, page: 1, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError]   = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    (async () => {
      try {
        let query = supabase
          .from("products")
          .select("*", { count: "exact" })
          .eq("is_active", true);

        if (category)  query = query.eq("category", category);
        if (brand) {
          const brands = brand.split(",").filter(Boolean);
          query = brands.length > 1 ? query.in("brand", brands) : query.ilike("brand", brands[0]);
        }
        if (minPrice)  query = query.gte("price", minPrice);
        if (maxPrice)  query = query.lte("price", maxPrice);
        if (minRating) query = query.gte("rating", minRating);
        if (q)         query = query.or(`title.ilike.%${q}%,brand.ilike.%${q}%,description.ilike.%${q}%`);

        switch (sort) {
          case "price_asc":  query = query.order("price",          { ascending: true  }); break;
          case "price_desc": query = query.order("price",          { ascending: false }); break;
          case "rating":     query = query.order("rating",         { ascending: false }); break;
          case "newest":     query = query.order("created_at",     { ascending: false }); break;
          case "discount":   query = query.order("original_price", { ascending: false, nullsFirst: false }); break;
          default:           query = query.order("review_count",   { ascending: false });
        }

        const from = (page - 1) * limit;
        query = query.range(from, from + limit - 1);

        const { data: products, count, error: err } = await query;
        if (err) throw err;

        const total      = count || 0;
        const totalPages = Math.max(1, Math.ceil(total / limit));
        setData({ products: products || [], total, page, totalPages, limit });
      } catch (err) {
        console.error("useProducts error:", err.message);
        setError(err.message);
        setData({ products: [], total: 0, page: 1, totalPages: 1 });
      } finally {
        setLoading(false);
      }
    })();
  }, [q, category, brand, minPrice, maxPrice, minRating, sort, page, limit]);

  return { ...data, loading, error };
}

export function useProduct(slug) {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    setError(null);

    supabase
      .from("products")
      .select("*")
      .eq("slug", slug)
      .eq("is_active", true)
      .single()
      .then(({ data, error: err }) => {
        if (err) { setError(err.message); setProduct(null); }
        else setProduct(data ? normalise(data) : null);
        setLoading(false);
      });
  }, [slug]);

  return { product, loading, error };
}

export function useRelated(product, max = 8) {
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!product) return;
    setLoading(true);

    supabase
      .from("products")
      .select("*")
      .eq("category", product.category)
      .neq("id", product.id)
      .eq("is_active", true)
      .order("rating", { ascending: false })
      .limit(max)
      .then(({ data }) => setRelated((data || []).map(normalise)))
      .finally(() => setLoading(false));
  }, [product?.id, max]);

  return { related, loading };
}

function normalise(row) {
  if (!row) return null;
  return {
    ...row,
    originalPrice: row.original_price,
    reviewCount:   row.review_count,
    images:        row.images   || [],
    specs:         row.specs    || {},
    features:      row.features || [],
    tags:          row.tags     || [],
    inBox:         row.in_box   || [],
  };
}
