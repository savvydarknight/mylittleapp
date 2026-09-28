import { useState, useEffect, useCallback } from "react";
import { useParams, Link, useSearchParams } from "react-router-dom";
import { SlidersHorizontal, ChevronDown, Grid3X3, List, ChevronRight } from "lucide-react";
import ProductCard from "../components/common/ProductCard";
import SearchFilters from "../components/search/SearchFilters";
import FilterBottomSheet from "../components/search/FilterBottomSheet";
import Pagination from "../components/common/Pagination";
import Shimmer from "../components/common/Shimmer";
import ProductCardSkeleton from "../components/common/ProductCardSkeleton";
import { useProducts } from "../hooks/useProducts";
import { getCategories } from "../lib/supabase-queries";
import { cn } from "../utils";

const SORT_OPTIONS = [
  { value: "relevance",  label: "Featured"           },
  { value: "popular",    label: "Most Popular"        },
  { value: "rating",     label: "Top Rated"           },
  { value: "price_asc",  label: "Price: Low → High"  },
  { value: "price_desc", label: "Price: High → Low"  },
  { value: "newest",     label: "Newest First"        },
  { value: "discount",   label: "Biggest Discount"    },
];

export default function CategoryPage() {
  const { id: categoryId } = useParams();
  const [sp, setSp] = useSearchParams();

  const [category, setCategory]     = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode]     = useState("grid");
  const [headerH, setHeaderH]       = useState(0);

  useEffect(() => {
    const measure = () => {
      const header = document.querySelector("header");
      setHeaderH(header ? header.getBoundingClientRect().height : 0);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const filters = {
    category:  categoryId,
    brand:     sp.get("brand")     || "",
    minPrice:  sp.get("minPrice")  || "",
    maxPrice:  sp.get("maxPrice")  || "",
    minRating: sp.get("minRating") || "",
    sort:      sp.get("sort")      || "relevance",
    page:      parseInt(sp.get("page") || "1"),
  };

  const { products, total, totalPages, loading } = useProducts({
    ...filters,
    limit: 24,
  });

  useEffect(() => {
    getCategories()
      .then(cats => setCategory(cats.find(c => c.id === categoryId) || null))
      .catch(console.error);
  }, [categoryId]);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [categoryId]);

  const setFilter = useCallback((updates) => {
    const next = new URLSearchParams(sp);
    Object.entries(updates).forEach(([k, v]) => {
      if (v) next.set(k, v); else next.delete(k);
    });
    next.delete("page");
    setSp(next, { replace: true });
  }, [sp, setSp]);

  const handleFilterChange = useCallback((f) => {
    setFilter({
      brand:     f.brand,
      minPrice:  f.minPrice,
      maxPrice:  f.maxPrice,
      minRating: f.minRating,
    });
  }, [setFilter]);

  const setPage = (p) => {
    const next = new URLSearchParams(sp);
    next.set("page", p);
    setSp(next, { replace: true });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const brandCount = filters.brand ? filters.brand.split(",").filter(Boolean).length : 0;
  const activeFilterCount = brandCount + [filters.minPrice || filters.maxPrice, filters.minRating].filter(Boolean).length;

  return (
    <div className="bg-gray-50 min-h-screen">

      {/* Category hero */}
      <div className="bg-gradient-to-r from-brand-800 to-brand-600 text-white py-8">
        <div className="container-x">
          <nav className="flex items-center gap-1.5 text-xs text-brand-200 mb-3 h-4">
            <Link to="/" className="hover:text-white transition">Home</Link>
            <ChevronRight size={11} className="text-brand-300 shrink-0"/>
            {category
              ? <span className="text-white font-medium">{category.label}</span>
              : <Shimmer tone="dark" className="h-3 w-20 rounded-md"/>}
          </nav>
          <div className="flex items-center gap-4">
            {!category ? (
              <>
                <Shimmer tone="dark" className="w-14 h-14 rounded-2xl shrink-0"/>
                <div className="flex-1 space-y-2">
                  <Shimmer tone="dark" className="h-7 sm:h-8 w-40 sm:w-56"/>
                  <Shimmer tone="dark" className="h-3.5 w-52 sm:w-72 max-w-full"/>
                  <Shimmer tone="dark" className="h-3 w-28"/>
                </div>
              </>
            ) : (
              <>
                {category.icon && (
                  <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-3xl shrink-0">
                    {category.icon}
                  </div>
                )}
                <div>
                  <h1 className="font-display font-black text-2xl sm:text-3xl leading-tight">
                    {category.label}
                  </h1>
                  {category.description && (
                    <p className="text-brand-200 text-sm mt-1">{category.description}</p>
                  )}
                  {loading
                    ? <Shimmer tone="dark" className="h-3 w-28 mt-2"/>
                    : <p className="text-brand-300 text-xs mt-1">{total.toLocaleString()} products available</p>}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-white border-b border-gray-100 sticky z-30" style={{ top: headerH }}>
        <div className="container-x py-2.5 flex items-center justify-between gap-3 flex-wrap">
          <p className="text-sm text-gray-600">
            {loading
              ? <Shimmer className="h-5 w-28 inline-block align-middle"/>
              : <><strong className="text-gray-900">{total.toLocaleString()}</strong> products</>
            }
          </p>
          <div className="flex items-center gap-2">
            <div className="relative">
              <select
                value={filters.sort}
                onChange={e => setFilter({ sort: e.target.value })}
                className="input text-sm py-1.5 pr-7 appearance-none cursor-pointer h-9 min-w-[150px]"
              >
                {SORT_OPTIONS.map(o => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
              <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"/>
            </div>
            <div className="hidden sm:flex border border-gray-200 rounded-xl overflow-hidden">
              <button
                onClick={() => setViewMode("grid")}
                className={cn("p-2 transition", viewMode === "grid" ? "bg-brand-600 text-white" : "hover:bg-gray-50 text-gray-500")}>
                <Grid3X3 size={16}/>
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={cn("p-2 transition", viewMode === "list" ? "bg-brand-600 text-white" : "hover:bg-gray-50 text-gray-500")}>
                <List size={16}/>
              </button>
            </div>
            <button
              onClick={() => setShowFilters(v => !v)}
              className={cn(
                "lg:hidden flex items-center gap-1.5 text-sm py-1.5 px-3 rounded-xl border font-medium transition",
                activeFilterCount > 0
                  ? "bg-brand-600 text-white border-brand-600"
                  : "border-gray-200 text-gray-700 hover:bg-gray-50"
              )}>
              <SlidersHorizontal size={14}/>
              Filters
              {activeFilterCount > 0 && (
                <span className="bg-white text-brand-600 text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Layout */}
      <div className="container-x py-5 flex gap-6">

        {/* Desktop sidebar */}
        <aside className="hidden lg:block w-56 shrink-0 sticky top-52 self-start">
          <SearchFilters
            filters={filters}
            onChange={handleFilterChange}
            resultCount={total}
            hideCategory
          />
        </aside>

        {/* Products */}
        <div className="flex-1 min-w-0">

          {loading && products.length === 0 && (
            <div className={cn(
              "gap-3",
              viewMode === "grid"
                ? "grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4"
                : "flex flex-col"
            )}>
              {Array.from({ length: 12 }).map((_, i) => (
                <ProductCardSkeleton key={i} viewMode={viewMode}/>
              ))}
            </div>
          )}

          {!loading && total === 0 && (
            <div className="text-center py-20">
              <p className="text-5xl mb-4">😔</p>
              <h2 className="text-xl font-bold text-gray-800 mb-2">No products found</h2>
              <p className="text-gray-500 mb-5">Try adjusting or clearing your filters</p>
              <button
                onClick={() => handleFilterChange({ brand:"", minPrice:"", maxPrice:"", minRating:"" })}
                className="btn-secondary">
                Clear filters
              </button>
            </div>
          )}

          {products.length > 0 && (
            <div className={cn(
              "gap-3 transition-opacity duration-150",
              loading && "opacity-50 pointer-events-none",
              viewMode === "grid"
                ? "grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4"
                : "flex flex-col"
            )}>
              {products.map(p => (
                <ProductCard key={p.id} product={p} viewMode={viewMode}/>
              ))}
            </div>
          )}

          <Pagination page={filters.page} totalPages={totalPages} onChange={setPage}/>
          {totalPages > 1 && (
            <p className="text-center text-xs text-gray-400 -mt-4 pb-4">
              Page {filters.page} of {totalPages} · {total.toLocaleString()} products
            </p>
          )}
        </div>
      </div>

      {showFilters && (
        <FilterBottomSheet
          filters={filters}
          onChange={handleFilterChange}
          onClose={() => setShowFilters(false)}
        />
      )}
    </div>
  );
}
