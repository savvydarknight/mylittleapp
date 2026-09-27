import { useState, useEffect, useMemo, useCallback, useRef } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Grid3X3, List, SlidersHorizontal, X, ChevronDown, Search as SearchIcon, TrendingUp, Clock } from "lucide-react";
import SearchFilters from "../components/search/SearchFilters";
import FilterBottomSheet from "../components/search/FilterBottomSheet";
import ProductCard from "../components/common/ProductCard";
import Pagination from "../components/common/Pagination";
import Shimmer from "../components/common/Shimmer";
import StarRating from "../components/common/StarRating";
import { useProducts } from "../hooks/useProducts";
import { getSuggestions, searchProducts } from "../lib/supabase-queries";
import { formatPrice, cn, debounce, storage } from "../utils";

const SORT_OPTIONS = [
  { value:"relevance",  label:"Relevance"          },
  { value:"popular",    label:"Most Popular"        },
  { value:"rating",     label:"Top Rated"           },
  { value:"price_asc",  label:"Price: Low → High"  },
  { value:"price_desc", label:"Price: High → Low"  },
  { value:"newest",     label:"Newest First"        },
  { value:"discount",   label:"Biggest Discount"   },
];

const TRENDING = ["iPhone 16 Pro","Samsung Galaxy S25","Sony WH-1000XM6","MacBook Pro M4","PlayStation 5","AirPods Pro"];

const PRICE_RANGES = [
  {label:"Under $50",      min:"",     max:"50"  },
  {label:"$50–$200",       min:"50",   max:"200" },
  {label:"$200–$500",      min:"200",  max:"500" },
  {label:"$500–$1,000",    min:"500",  max:"1000"},
  {label:"$1,000–$2,500",  min:"1000", max:"2500"},
  {label:"Over $2,500",    min:"2500", max:""    },
];

export default function Search() {
  const [sp, setSp] = useSearchParams();
  const [viewMode, setViewMode] = useState("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [searchInput, setSearchInput] = useState(sp.get("q") || "");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [preview, setPreview] = useState([]);
  const [headerH, setHeaderH] = useState(0);
  const searchRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const measure = () => {
      const header = document.querySelector("header");
      setHeaderH(header ? header.getBoundingClientRect().height : 0);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // Sync input with URL
  useEffect(() => { setSearchInput(sp.get("q") || ""); }, [sp.get("q")]);

  const recentSearches = storage.get("cictehro_recent_searches", []);
  const saveSearch = (q) => {
    const updated = [q, ...recentSearches.filter(r => r !== q)].slice(0, 6);
    storage.set("cictehro_recent_searches", updated);
  };

  const filters = useMemo(() => ({
    q:         sp.get("q")         || "",
    category:  sp.get("category")  || "",
    brand:     sp.get("brand")     || "",
    minPrice:  sp.get("minPrice")  || "",
    maxPrice:  sp.get("maxPrice")  || "",
    minRating: sp.get("minRating") || "",
    sort:      sp.get("sort")      || "relevance",
    page:      parseInt(sp.get("page") || "1"),
  }), [sp]);

  // Main results via hook
  const { products, total, totalPages, loading } = useProducts({
    q:         filters.q,
    category:  filters.category,
    brand:     filters.brand,
    minPrice:  filters.minPrice,
    maxPrice:  filters.maxPrice,
    minRating: filters.minRating,
    sort:      filters.sort,
    page:      filters.page,
    limit:     24,
  });

  // Preview results — debounced
  const updatePreview = useCallback(debounce(async (q) => {
    if (q.length < 2) { setPreview([]); return; }
    const results = await searchProducts(q, 4);
    setPreview(results);
  }, 250), []);

  // Suggestions — debounced
  const updateSuggestions = useCallback(debounce(async (q) => {
    if (q.length < 2) { setSuggestions([]); return; }
    const results = await getSuggestions(q, 5);
    setSuggestions(results);
  }, 150), []);

  const handleInputChange = (e) => {
    const val = e.target.value;
    setSearchInput(val);
    setShowSuggestions(true);
    updateSuggestions(val);
    updatePreview(val);
  };

  const commitSearch = useCallback((q) => {
    if (!q.trim()) return;
    saveSearch(q.trim());
    setShowSuggestions(false);
    setPreview([]);
    setSuggestions([]);
    const next = new URLSearchParams(sp);
    next.set("q", q.trim());
    next.delete("page");
    setSp(next, { replace: true });
    inputRef.current?.blur();
  }, [sp, setSp]);

  const handleSubmit = (e) => { e.preventDefault(); commitSearch(searchInput); };

  // Close suggestions on outside click
  useEffect(() => {
    const fn = (e) => { if (searchRef.current && !searchRef.current.contains(e.target)) setShowSuggestions(false); };
    document.addEventListener("mousedown", fn);
    return () => document.removeEventListener("mousedown", fn);
  }, []);

  const setFilter = useCallback((updates) => {
    const next = new URLSearchParams(sp);
    Object.entries(updates).forEach(([k, v]) => { if (v) next.set(k, v); else next.delete(k); });
    next.delete("page");
    setSp(next, { replace: true });
  }, [sp, setSp]);

  const handleFilterChange = useCallback((f) => {
    setFilter({
      category:  f.category,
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
  const activeFilterCount = brandCount + [filters.category, filters.minPrice || filters.maxPrice, filters.minRating].filter(Boolean).length;
  const noQuery = !filters.q && !filters.category && !filters.brand;

  return (
    <div className="bg-gray-50 min-h-screen">

      {/* Sticky toolbar */}
      <div className="bg-white border-b border-gray-100 sticky z-30" style={{ top: headerH }}>

        {/* Search refinement */}
        <div className="container-x py-2.5 border-b border-gray-100">
          <div ref={searchRef} className="relative max-w-2xl">
            <form onSubmit={handleSubmit} className="flex h-10 gap-2">
              <div className="relative flex-1">
                <SearchIcon size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"/>
                <input
                  ref={inputRef}
                  value={searchInput}
                  onChange={handleInputChange}
                  onFocus={() => setShowSuggestions(true)}
                  placeholder="Search products, brands…"
                  className="input pl-9 pr-8 h-full text-sm"
                  aria-label="Search"
                />
                {searchInput && (
                  <button type="button" onClick={() => { setSearchInput(""); setSuggestions([]); setPreview([]); }}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 p-0.5">
                    <X size={14}/>
                  </button>
                )}
              </div>
              <button type="submit" className="btn-primary px-4 text-sm shrink-0">Search</button>
            </form>

            {/* Dropdown */}
            {showSuggestions && (
              <>
              <div className="fixed inset-x-0 bottom-0 bg-black/25 z-40" style={{ top: headerH }} onClick={() => setShowSuggestions(false)}/>
              <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-2xl shadow-2xl border border-gray-100 z-50 overflow-hidden">

                {/* Suggestions */}
                {suggestions.length > 0 && (
                  <div>
                    <p className="px-4 pt-3 pb-1 text-[10px] text-gray-400 uppercase tracking-widest font-semibold">Suggestions</p>
                    {suggestions.map((s, i) => (
                      <SuggestionRow key={i} label={s} icon={<SearchIcon size={13} className="text-gray-400"/>}
                        highlight={searchInput} onClick={() => { setSearchInput(s); commitSearch(s); }}/>
                    ))}
                  </div>
                )}

                {/* Product previews */}
                {preview.length > 0 && (
                  <div className="border-t border-gray-100">
                    <p className="px-4 pt-3 pb-1 text-[10px] text-gray-400 uppercase tracking-widest font-semibold">Products</p>
                    {preview.map(p => (
                      <Link key={p.id} to={`/product/${p.slug}`} onClick={() => setShowSuggestions(false)}
                        className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition">
                        <img src={p.images?.[0]} alt={p.title} className="w-10 h-10 object-contain rounded-lg bg-gray-100 p-0.5 shrink-0"/>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-gray-800 line-clamp-1">{p.title}</p>
                          <p className="text-xs text-brand-600 font-semibold">{formatPrice(p.price)}</p>
                        </div>
                        <StarRating rating={p.rating} size={10} className="shrink-0"/>
                      </Link>
                    ))}
                    <button onClick={() => commitSearch(searchInput)}
                      className="w-full text-left px-4 py-3 text-sm text-brand-600 font-semibold hover:bg-brand-50 border-t border-gray-100 transition flex items-center gap-2">
                      <SearchIcon size={13}/> See all results for "<strong>{searchInput}</strong>"
                    </button>
                  </div>
                )}

                {/* Recent */}
                {!searchInput && recentSearches.length > 0 && (
                  <div>
                    <p className="px-4 pt-3 pb-1 text-[10px] text-gray-400 uppercase tracking-widest font-semibold">Recent</p>
                    {recentSearches.map((s, i) => (
                      <SuggestionRow key={i} label={s} icon={<Clock size={13} className="text-gray-400"/>}
                        onClick={() => { setSearchInput(s); commitSearch(s); }}/>
                    ))}
                  </div>
                )}

                {/* Trending */}
                {!searchInput && (
                  <div className="border-t border-gray-100">
                    <p className="px-4 pt-3 pb-1 text-[10px] text-gray-400 uppercase tracking-widest font-semibold">Trending</p>
                    {TRENDING.map((s, i) => (
                      <SuggestionRow key={i} label={s} icon={<TrendingUp size={13} className="text-amber-500"/>}
                        onClick={() => { setSearchInput(s); commitSearch(s); }}/>
                    ))}
                  </div>
                )}
              </div>
              </>
            )}
          </div>
        </div>

        {/* Results count + sort + view */}
        <div className="container-x py-2.5 flex items-center justify-between gap-3 flex-wrap">
          <p className="text-sm text-gray-600">
            <strong className="text-gray-900">{total.toLocaleString()}</strong>
            {filters.q && <> results for "<span className="font-semibold text-gray-900">{filters.q}</span>"</>}
            {!filters.q && noQuery && " products available"}
            {filters.category && <span className="ml-2 badge badge-blue capitalize">{filters.category.replace(/-/g," ")}</span>}
            {filters.brand && <span className="ml-2 badge badge-purple">{filters.brand.split(",").length > 1 ? `${filters.brand.split(",").length} brands` : filters.brand}</span>}
          </p>
          <div className="flex items-center gap-2">
            <div className="relative">
              <select value={filters.sort} onChange={e => setFilter({ sort: e.target.value })}
                className="input text-sm py-1.5 pr-7 appearance-none cursor-pointer h-9 min-w-[150px]">
                {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
              <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"/>
            </div>
            <div className="hidden sm:flex border border-gray-200 rounded-xl overflow-hidden">
              <button onClick={() => setViewMode("grid")}
                className={cn("p-2 transition", viewMode==="grid" ? "bg-brand-600 text-white" : "hover:bg-gray-50 text-gray-500")}>
                <Grid3X3 size={16}/>
              </button>
              <button onClick={() => setViewMode("list")}
                className={cn("p-2 transition", viewMode==="list" ? "bg-brand-600 text-white" : "hover:bg-gray-50 text-gray-500")}>
                <List size={16}/>
              </button>
            </div>
            <button onClick={() => setShowFilters(true)}
              className={cn("lg:hidden flex items-center gap-1.5 text-sm py-1.5 px-3 rounded-xl border font-medium transition",
                activeFilterCount > 0 ? "bg-brand-600 text-white border-brand-600" : "border-gray-200 text-gray-700 hover:bg-gray-50")}>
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

        {/* Active filter chips */}
        {activeFilterCount > 0 && (
          <div className="container-x pb-2.5 flex items-center gap-2 flex-wrap">
            {filters.category && <FilterChipActive label={filters.category.replace(/-/g," ")} onRemove={() => setFilter({category:""})}/>}
            {filters.brand && filters.brand.split(",").filter(Boolean).map(b => (
              <FilterChipActive key={b} label={b}
                onRemove={() => setFilter({ brand: filters.brand.split(",").filter(x => x !== b).join(",") })}/>
            ))}
            {(filters.minPrice||filters.maxPrice) && (
              <FilterChipActive label={`${filters.minPrice?"$"+filters.minPrice:""}–${filters.maxPrice?"$"+filters.maxPrice:""}`} onRemove={() => setFilter({minPrice:"",maxPrice:""})}/>
            )}
            {filters.minRating && <FilterChipActive label={`${filters.minRating}★ & up`} onRemove={() => setFilter({minRating:""})}/>}
            <button onClick={() => handleFilterChange({category:"",brand:"",minPrice:"",maxPrice:"",minRating:""})}
              className="text-xs text-red-500 hover:text-red-700 font-medium ml-1">Clear all</button>
          </div>
        )}
      </div>

      {/* Main layout */}
      <div className="container-x py-5 flex gap-6">

        {/* Desktop sidebar */}
        <aside className="hidden lg:block w-56 shrink-0 sticky top-52 self-start">
          <SearchFilters filters={filters} onChange={handleFilterChange} resultCount={total}/>
        </aside>

        {/* Results grid */}
        <div className="flex-1 min-w-0">
          {noQuery && <EmptySearch onSelect={commitSearch}/>}

          {!noQuery && !loading && total === 0 && (
            <div className="text-center py-20">
              <p className="text-5xl mb-4">😔</p>
              <h2 className="text-xl font-bold text-gray-800 mb-2">No results found</h2>
              <p className="text-gray-500 mb-5">Try different keywords or remove some filters</p>
              <button onClick={() => handleFilterChange({category:"",brand:"",minPrice:"",maxPrice:"",minRating:""})}
                className="btn-secondary">Clear filters</button>
            </div>
          )}

          {loading && (
            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3">
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="bg-white rounded-2xl overflow-hidden border border-gray-100">
                  <Shimmer className="w-full h-44" />
                  <div className="p-3 space-y-2">
                    <Shimmer className="h-3 w-full" />
                    <Shimmer className="h-3 w-3/4" />
                    <Shimmer className="h-5 w-1/2" />
                    <Shimmer className="h-8 w-full" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {!loading && total > 0 && (
            <div className={cn("gap-3", viewMode==="grid"
              ? "grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4"
              : "flex flex-col")}>
              {products.map(p => <ProductCard key={p.id} product={p} viewMode={viewMode}/>)}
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

      {/* Mobile bottom-sheet filters */}
      {showFilters && (
        <FilterBottomSheet
          filters={filters}
          onChange={handleFilterChange}
          onClose={() => setShowFilters(false)}
          sortOptions={SORT_OPTIONS}
        />
      )}
    </div>
  );
}

function SuggestionRow({ label, icon, onClick, highlight }) {
  const parts = highlight
    ? label.split(new RegExp(`(${highlight.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")})`, "gi"))
    : [label];
  return (
    <button onClick={onClick} className="w-full text-left flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition">
      <span className="shrink-0">{icon}</span>
      <span className="text-sm text-gray-800">
        {parts.map((p, i) =>
          highlight && p.toLowerCase() === highlight.toLowerCase()
            ? <strong key={i}>{p}</strong>
            : <span key={i}>{p}</span>
        )}
      </span>
    </button>
  );
}

function FilterChipActive({ label, onRemove }) {
  return (
    <span className="flex items-center gap-1 text-xs bg-brand-50 text-brand-700 border border-brand-200 px-2.5 py-1 rounded-full font-medium capitalize">
      {label}
      <button onClick={onRemove} className="hover:text-brand-900 ml-0.5"><X size={11}/></button>
    </span>
  );
}

function EmptySearch({ onSelect }) {
  return (
    <div className="py-12 text-center">
      <p className="text-4xl mb-3">🔍</p>
      <h2 className="text-xl font-bold text-gray-800 mb-1">Discover Products</h2>
      <p className="text-gray-500 text-sm mb-6">Search for any product, brand, or category</p>
      <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3 flex items-center justify-center gap-1">
        <TrendingUp size={12}/> Trending Searches
      </p>
      <div className="flex flex-wrap gap-2 justify-center">
        {TRENDING.map(t => (
          <button key={t} onClick={() => onSelect(t)}
            className="px-3 py-1.5 bg-white border border-gray-200 hover:border-brand-400 text-sm text-gray-700 rounded-full transition">
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}
