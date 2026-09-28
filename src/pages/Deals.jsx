import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { Zap, ChevronDown, Clock, Tag, TrendingDown } from "lucide-react";
import ProductCard from "../components/common/ProductCard";
import Shimmer from "../components/common/Shimmer";
import ProductCardSkeleton from "../components/common/ProductCardSkeleton";
import { supabase } from "../lib/supabase";
import { formatPrice, getDiscount, cn } from "../utils";

const SORT_OPTIONS = [
  { value: "discount",    label: "Biggest Discount"   },
  { value: "price_asc",   label: "Price: Low → High"  },
  { value: "price_desc",  label: "Price: High → Low"  },
  { value: "popular",     label: "Most Popular"        },
  { value: "rating",      label: "Top Rated"           },
];

const CATEGORIES = [
  { id: "all",          label: "All Deals"     },
  { id: "smartphones",  label: "Smartphones"   },
  { id: "laptops",      label: "Laptops"       },
  { id: "audio",        label: "Audio"         },
  { id: "tablets",      label: "Tablets"       },
  { id: "tvs",          label: "TVs"           },
  { id: "monitors",     label: "Monitors"      },
  { id: "cameras",      label: "Cameras"       },
  { id: "gaming",       label: "Gaming"        },
  { id: "wearables",    label: "Wearables"     },
  { id: "accessories",  label: "Accessories"   },
];

const PAGE_SIZE = 24;

export default function Deals() {
  const [products, setProducts]       = useState([]);
  const [loading, setLoading]         = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [total, setTotal]             = useState(0);
  const [page, setPage]               = useState(1);
  const [sort, setSort]               = useState("discount");
  const [activeCategory, setActiveCategory] = useState("all");

  const fetchDeals = useCallback(async (pg = 1, replace = true) => {
    if (pg === 1) setLoading(true); else setLoadingMore(true);

    let query = supabase
      .from("products")
      .select("*", { count: "exact" })
      .eq("is_active", true)
      .not("original_price", "is", null);

    if (activeCategory !== "all") query = query.eq("category", activeCategory);

    switch (sort) {
      case "discount":    query = query.order("original_price", { ascending: false }); break;
      case "price_asc":   query = query.order("price",          { ascending: true  }); break;
      case "price_desc":  query = query.order("price",          { ascending: false }); break;
      case "popular":     query = query.order("review_count",   { ascending: false }); break;
      case "rating":      query = query.order("rating",         { ascending: false }); break;
      default: break;
    }

    const from = (pg - 1) * PAGE_SIZE;
    query = query.range(from, from + PAGE_SIZE - 1);

    const { data, count, error } = await query;
    if (!error) {
      setProducts(prev => replace ? (data || []) : [...prev, ...(data || [])]);
      setTotal(count || 0);
    }

    if (pg === 1) setLoading(false); else setLoadingMore(false);
  }, [sort, activeCategory]);

  useEffect(() => {
    setPage(1);
    fetchDeals(1, true);
  }, [sort, activeCategory]);

  const loadMore = () => {
    const next = page + 1;
    setPage(next);
    fetchDeals(next, false);
  };

  const hasMore = products.length < total;

  // Top 4 deals for the hero strip
  const heroDeals = products.slice(0, 4);

  return (
    <div className="bg-gray-50 min-h-screen">

      {/* Hero banner */}
      <div className="bg-gradient-to-r from-red-700 via-brand-800 to-brand-600 text-white py-10">
        <div className="container-x">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-amber-400 text-brand-900 p-2 rounded-xl">
              <Zap size={22} className="fill-brand-900"/>
            </div>
            <div>
              <h1 className="font-display font-black text-3xl sm:text-4xl leading-none">Flash Deals</h1>
              <p className="text-brand-200 text-sm mt-0.5">Up to 70% off — limited time only</p>
            </div>
          </div>

          {loading && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="bg-white/10 rounded-2xl p-3">
                  <Shimmer tone="dark" className="w-full h-24 rounded-xl mb-2"/>
                  <Shimmer tone="dark" className="h-3 w-full mb-1.5"/>
                  <Shimmer tone="dark" className="h-3 w-2/3 mb-2"/>
                  <div className="flex items-center gap-2">
                    <Shimmer tone="dark" className="h-4 w-14"/>
                    <Shimmer tone="dark" className="h-4 w-9 rounded-full"/>
                  </div>
                  <Shimmer tone="dark" className="h-3 w-12 mt-1.5"/>
                </div>
              ))}
            </div>
          )}

          {!loading && heroDeals.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
              {heroDeals.map(p => (
                <Link key={p.id} to={`/product/${p.slug}`}
                  className="bg-white/10 hover:bg-white/20 rounded-2xl p-3 transition group">
                  <div className="w-full h-24 rounded-xl bg-white/10 overflow-hidden flex items-center justify-center mb-2">
                    <img
                      src={p.images?.[0]}
                      alt={p.title}
                      className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                      onError={e => { e.currentTarget.style.opacity = "0.3"; }}
                    />
                  </div>
                  <p className="text-xs font-medium text-white/90 line-clamp-2 leading-snug mb-1">{p.title}</p>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-amber-300 text-sm">{formatPrice(p.price)}</span>
                    <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                      -{getDiscount(p)}%
                    </span>
                  </div>
                  {p.original_price && (
                    <span className="text-xs text-white/50 line-through">{formatPrice(p.original_price)}</span>
                  )}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Stats bar */}
      <div className="bg-white border-b border-gray-100">
        <div className="container-x py-3 flex items-center gap-6 flex-wrap text-sm">
          <div className="flex items-center gap-2 text-gray-700">
            <Tag size={14} className="text-brand-600"/>
            <span><strong className="text-gray-900">{total.toLocaleString()}</strong> deals available</span>
          </div>
          <div className="flex items-center gap-2 text-gray-700">
            <TrendingDown size={14} className="text-green-600"/>
            <span>Prices updated daily</span>
          </div>
          <div className="flex items-center gap-2 text-gray-500 ml-auto">
            <Clock size={13}/>
            <span className="text-xs">Sale ends midnight</span>
          </div>
        </div>
      </div>

      <div className="container-x py-5">

        {/* Controls */}
        <div className="flex items-center justify-between gap-3 mb-5 flex-wrap">
          {/* Category tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 flex-1 min-w-0">
            {CATEGORIES.map(c => (
              <button
                key={c.id}
                onClick={() => setActiveCategory(c.id)}
                className={cn(
                  "shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold transition whitespace-nowrap",
                  activeCategory === c.id
                    ? "bg-brand-600 text-white"
                    : "bg-white border border-gray-200 text-gray-700 hover:border-brand-400"
                )}>
                {c.label}
              </button>
            ))}
          </div>

          {/* Sort */}
          <div className="relative shrink-0">
            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
              className="input text-sm py-1.5 pr-7 appearance-none cursor-pointer h-9 min-w-[160px]">
              {SORT_OPTIONS.map(o => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
            <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"/>
          </div>
        </div>

        {/* Skeletons */}
        {loading && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
            {Array.from({ length: 20 }).map((_, i) => <ProductCardSkeleton key={i}/>)}
          </div>
        )}

        {/* Empty */}
        {!loading && total === 0 && (
          <div className="text-center py-20">
            <p className="text-5xl mb-4">🏷️</p>
            <h2 className="text-xl font-bold text-gray-800 mb-2">No deals in this category</h2>
            <p className="text-gray-500 mb-5">Check back soon or browse all deals</p>
            <button onClick={() => setActiveCategory("all")} className="btn-primary">View All Deals</button>
          </div>
        )}

        {/* Grid */}
        {!loading && total > 0 && (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
              {products.map(p => (
                <ProductCard key={p.id} product={p}/>
              ))}
            </div>

            {/* Load more */}
            {hasMore && (
              <div className="flex justify-center mt-8">
                <button
                  onClick={loadMore}
                  disabled={loadingMore}
                  className="btn-secondary px-8 py-3 text-sm font-semibold disabled:opacity-60">
                  {loadingMore ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"/>
                      Loading…
                    </span>
                  ) : (
                    `Load More (${total - products.length} remaining)`
                  )}
                </button>
              </div>
            )}

            {!hasMore && total > PAGE_SIZE && (
              <p className="text-center text-sm text-gray-400 mt-8">
                All {total.toLocaleString()} deals shown
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}
