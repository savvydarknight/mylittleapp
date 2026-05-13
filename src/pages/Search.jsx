import { useState, useEffect, useMemo, useCallback, useRef } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Grid3X3, List, SlidersHorizontal, X, ChevronDown, Search as SearchIcon, Star, TrendingUp, Clock } from "lucide-react";
import SearchFilters from "../components/search/SearchFilters";
import ProductCard from "../components/common/ProductCard";
import Pagination from "../components/common/Pagination";
import Shimmer from "../components/common/Shimmer";
import StarRating from "../components/common/StarRating";
import { getProducts, getSuggestions, ALL_PRODUCTS, CATEGORIES } from "../data/products";
import { formatPrice, getDiscount, cn, debounce, storage } from "../utils";

const SORT_OPTIONS = [
  { value:"relevance",  label:"Relevance" },
  { value:"popular",    label:"Most Popular" },
  { value:"rating",     label:"Top Rated" },
  { value:"price_asc",  label:"Price: Low → High" },
  { value:"price_desc", label:"Price: High → Low" },
  { value:"newest",     label:"Newest First" },
  { value:"discount",   label:"Biggest Discount" },
];

const TRENDING = ["iPhone 16 Pro", "Samsung Galaxy S25", "Sony WH-1000XM6", "MacBook Pro M4", "PlayStation 5", "AirPods Pro"];

export default function Search() {
  const [sp, setSp] = useSearchParams();
  const [viewMode, setViewMode] = useState("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [loading, setLoading] = useState(false);
  const [searchInput, setSearchInput] = useState(sp.get("q") || "");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchRef = useRef(null);
  const inputRef = useRef(null);

  // Keep input in sync when URL changes externally
  useEffect(() => { setSearchInput(sp.get("q") || ""); }, [sp.get("q")]);

  // Recent searches from localStorage
  const recentSearches = storage.get("cictehro_recent_searches", []);
  const saveSearch = (q) => {
    const updated = [q, ...recentSearches.filter(r => r !== q)].slice(0, 6);
    storage.set("cictehro_recent_searches", updated);
  };

  const filters = useMemo(() => ({
    q:         sp.get("q") || "",
    category:  sp.get("category") || "",
    brand:     sp.get("brand") || "",
    minPrice:  sp.get("minPrice") || "",
    maxPrice:  sp.get("maxPrice") || "",
    minRating: sp.get("minRating") || "",
    sort:      sp.get("sort") || "relevance",
    page:      parseInt(sp.get("page") || "1"),
  }), [sp]);

  const result = useMemo(() => getProducts({
    q: filters.q, category: filters.category, brand: filters.brand,
    minPrice: filters.minPrice, maxPrice: filters.maxPrice,
    minRating: filters.minRating, sort: filters.sort, page: filters.page, limit: 24,
  }), [filters]);

  // Simulate loading flash
  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 120);
    return () => clearTimeout(t);
  }, [filters]);

  // Live suggestions as user types
  const fetchSuggestions = useCallback(debounce((val) => {
    if (val.length < 2) { setSuggestions([]); return; }
    const s = getSuggestions(val, 6);
    setSuggestions(s);
  }, 180), []);

  const handleInputChange = (e) => {
    setSearchInput(e.target.value);
    fetchSuggestions(e.target.value);
    setShowSuggestions(true);
  };

  const commitSearch = (q) => {
    if (!q.trim()) return;
    saveSearch(q.trim());
    setShowSuggestions(false);
    const next = new URLSearchParams(sp);
    next.set("q", q.trim());
    next.delete("page");
    setSp(next, { replace: true });
    inputRef.current?.blur();
  };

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

  const setPage = (p) => {
    const next = new URLSearchParams(sp);
    next.set("page", p);
    setSp(next, { replace: true });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleFilterChange = (f) => {
    setFilter({ category: f.category, brand: f.brand, minPrice: f.minPrice, maxPrice: f.maxPrice, minRating: f.minRating });
  };

  const activeFilterCount = [filters.category, filters.brand, filters.minPrice || filters.maxPrice, filters.minRating].filter(Boolean).length;
  const noQuery = !filters.q && !filters.category && !filters.brand;

  return (
    <div className="bg-gray-50 min-h-screen">

      {/* ── Smart search bar + results bar ── */}
      <div className="bg-white border-b border-gray-100 sticky top-[var(--header-h,108px)] z-30">
        {/* Inline search refinement bar */}
        <div className="container-x py-2.5 border-b border-gray-100">
          <div ref={searchRef} className="relative max-w-2xl">
            <form onSubmit={handleSubmit} className="flex h-10 gap-2">
              <div className="relative flex-1">
                <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"/>
                <input
                  ref={inputRef}
                  value={searchInput}
                  onChange={handleInputChange}
                  onFocus={() => setShowSuggestions(true)}
                  placeholder={filters.q ? `Refine: ${filters.q}` : "Search products, brands…"}
                  className="input pl-9 pr-8 h-full text-sm"
                  aria-label="Refine search"
                />
                {searchInput && (
                  <button type="button" onClick={() => { setSearchInput(""); setSuggestions([]); }}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 p-0.5">
                    <X size={14}/>
                  </button>
                )}
              </div>
              <button type="submit" className="btn-primary px-4 text-sm shrink-0">Search</button>
            </form>

            {/* Suggestions / recent / trending dropdown */}
            {showSuggestions && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-2xl shadow-2xl border border-gray-100 z-50 overflow-hidden animate-fade-in">
                {/* Live suggestions */}
                {suggestions.length > 0 && (
                  <div>
                    <p className="px-4 pt-3 pb-1 text-[10px] text-gray-400 uppercase tracking-widest font-semibold">Suggestions</p>
                    {suggestions.map((s, i) => (
                      <SuggestionRow key={i} label={s} icon={<Search size={13} className="text-gray-400"/>}
                        highlight={searchInput}
                        onClick={() => { setSearchInput(s); commitSearch(s); }}/>
                    ))}
                  </div>
                )}

                {/* Live product previews */}
                {searchInput.length >= 2 && (() => {
                  const preview = getProducts({ q: searchInput, limit: 3 }).products;
                  if (!preview.length) return null;
                  return (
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
                        <Search size={13}/> See all results for "<strong>{searchInput}</strong>"
                      </button>
                    </div>
                  );
                })()}

                {/* Recent searches */}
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
            )}
          </div>
        </div>

        {/* Results info + controls */}
        <div className="container-x py-2.5 flex items-center justify-between gap-3 flex-wrap">
          <p className="text-sm text-gray-600">
            {loading
              ? <span className="text-gray-400 animate-pulse">Searching…</span>
              : noQuery
              ? <span><strong className="text-gray-900">{result.total.toLocaleString()}</strong> products available</span>
              : <><strong className="text-gray-900">{result.total.toLocaleString()}</strong> results{filters.q && <> for "<em className="not-italic font-semibold text-gray-900">{filters.q}</em>"</>}</>
            }
            {filters.category && <span className="ml-2 badge badge-blue capitalize">{filters.category.replace(/-/g," ")}</span>}
            {filters.brand && <span className="ml-2 badge badge-purple">{filters.brand}</span>}
          </p>
          <div className="flex items-center gap-2">
            <div className="relative">
              <select value={filters.sort} onChange={e => setFilter({ sort: e.target.value })}
                className="input text-sm py-1.5 pr-7 appearance-none cursor-pointer min-w-[150px] h-9">
                {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
              <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"/>
            </div>
            <div className="hidden sm:flex border border-gray-200 rounded-xl overflow-hidden">
              <button onClick={() => setViewMode("grid")} aria-label="Grid"
                className={cn("p-2 transition", viewMode==="grid" ? "bg-brand-600 text-white" : "hover:bg-gray-50 text-gray-500")}>
                <Grid3X3 size={16}/>
              </button>
              <button onClick={() => setViewMode("list")} aria-label="List"
                className={cn("p-2 transition", viewMode==="list" ? "bg-brand-600 text-white" : "hover:bg-gray-50 text-gray-500")}>
                <List size={16}/>
              </button>
            </div>
            <button onClick={() => setShowFilters(true)}
              className={cn("lg:hidden flex items-center gap-1.5 text-sm py-1.5 px-3 rounded-xl border font-medium transition",
                activeFilterCount > 0
                  ? "bg-brand-600 text-white border-brand-600"
                  : "border-gray-200 text-gray-700 hover:bg-gray-50")}>
              <SlidersHorizontal size={14}/>
              Filters
              {activeFilterCount > 0 && <span className="bg-white text-brand-600 text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">{activeFilterCount}</span>}
            </button>
          </div>
        </div>

        {/* Active filter chips */}
        {activeFilterCount > 0 && (
          <div className="container-x pb-2.5 flex items-center gap-2 flex-wrap">
            {filters.category && <FilterChipActive label={filters.category.replace(/-/g," ")} onRemove={() => setFilter({category:""})} />}
            {filters.brand && <FilterChipActive label={filters.brand} onRemove={() => setFilter({brand:""})} />}
            {(filters.minPrice || filters.maxPrice) && (
              <FilterChipActive
                label={`${filters.minPrice?`$${filters.minPrice}`:""}–${filters.maxPrice?`$${filters.maxPrice}`:""}`}
                onRemove={() => setFilter({minPrice:"",maxPrice:""})}
              />
            )}
            {filters.minRating && <FilterChipActive label={`${filters.minRating}★ & up`} onRemove={() => setFilter({minRating:""})} />}
            <button onClick={() => handleFilterChange({category:"",brand:"",minPrice:"",maxPrice:"",minRating:""})}
              className="text-xs text-red-500 hover:text-red-700 font-medium">Clear all</button>
          </div>
        )}
      </div>

      {/* ── Layout ── */}
      <div className="container-x py-5 flex gap-6">

        {/* Desktop sidebar */}
        <aside className="hidden lg:block w-56 shrink-0 sticky top-52 self-start">
          <SearchFilters filters={filters} onChange={handleFilterChange} resultCount={result.total}/>
        </aside>

        {/* Results */}
        <div className="flex-1 min-w-0">
          {noQuery && !loading && <EmptySearch onTrending={commitSearch}/>}

          {!noQuery && !loading && result.total === 0 && (
            <div className="text-center py-20">
              <p className="text-5xl mb-4">😔</p>
              <h2 className="text-xl font-bold text-gray-800 mb-2">No results found</h2>
              <p className="text-gray-500 mb-5">Try different keywords or remove some filters</p>
              <button onClick={() => handleFilterChange({category:"",brand:"",minPrice:"",maxPrice:"",minRating:""})}
                className="btn-secondary">Clear filters</button>
            </div>
          )}

          {loading ? (
            <SkeletonGrid viewMode={viewMode}/>
          ) : (
            <div className={cn("gap-3", viewMode==="grid"
              ? "grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4"
              : "flex flex-col")}>
              {result.products.map(p => <ProductCard key={p.id} product={p} viewMode={viewMode}/>)}
            </div>
          )}

          <Pagination page={filters.page} totalPages={result.totalPages}
            onChange={(p) => { setPage(p); window.scrollTo({top:0,behavior:"smooth"}); }}/>
          {result.totalPages > 1 && !loading && (
            <p className="text-center text-xs text-gray-400 -mt-4 pb-4">
              Page {filters.page} of {result.totalPages} · {result.total.toLocaleString()} products
            </p>
          )}
        </div>
      </div>

      {/* ── Mobile bottom-sheet filter drawer ── */}
      {showFilters && <BottomSheetFilters filters={filters} onChange={handleFilterChange} activeCount={activeFilterCount} onClose={() => setShowFilters(false)}/>}
    </div>
  );
}

/* ── Bottom sheet filter drawer (Amazon-style) ──────────────────────────── */
function BottomSheetFilters({ filters, onChange, activeCount, onClose }) {
  const [closing, setClosing] = useState(false);
  const [localFilters, setLocalFilters] = useState(filters);
  const dragY = useRef(0);
  const dragging = useRef(false);

  const dismiss = () => {
    setClosing(true);
    setTimeout(onClose, 280);
  };

  const apply = () => {
    onChange(localFilters);
    dismiss();
  };

  const clearAll = () => setLocalFilters(f => ({ ...f, brand:"", minPrice:"", maxPrice:"", minRating:"", category:"" }));

  const localActiveCount = [localFilters.category, localFilters.brand, localFilters.minPrice||localFilters.maxPrice, localFilters.minRating].filter(Boolean).length;

  // Drag-to-dismiss handle
  const onHandleTouchStart = (e) => { dragY.current = e.touches[0].clientY; dragging.current = true; };
  const onHandleTouchMove = (e) => {
    if (!dragging.current) return;
    if (e.touches[0].clientY - dragY.current > 80) dismiss();
  };
  const onHandleTouchEnd = () => { dragging.current = false; };

  return (
    <>
      {/* Backdrop */}
      <div
        className={cn("fixed inset-0 bg-black/50 z-[80] lg:hidden transition-opacity duration-280",
          closing ? "opacity-0" : "opacity-100 fade-backdrop")}
        onClick={dismiss}
      />

      {/* Sheet — slides up from just below the sticky header */}
      <div className={cn(
        "fixed bottom-0 left-0 right-0 z-[81] lg:hidden bg-white rounded-t-3xl shadow-2xl flex flex-col",
        "max-h-[82vh]",
        closing ? "translate-y-full transition-transform duration-280" : "translate-y-0 slide-up-sheet"
      )}>
        {/* Drag handle */}
        <div
          className="flex justify-center pt-3 pb-1 cursor-grab active:cursor-grabbing shrink-0"
          onTouchStart={onHandleTouchStart}
          onTouchMove={onHandleTouchMove}
          onTouchEnd={onHandleTouchEnd}
        >
          <div className="w-10 h-1 bg-gray-300 rounded-full"/>
        </div>

        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100 shrink-0">
          <div className="flex items-center gap-2">
            <h3 className="font-bold text-gray-900 text-base">Filters</h3>
            {localActiveCount > 0 && <span className="badge badge-blue text-xs">{localActiveCount} active</span>}
          </div>
          <div className="flex items-center gap-3">
            {localActiveCount > 0 && (
              <button onClick={clearAll} className="text-sm text-red-500 font-medium hover:text-red-700">Clear all</button>
            )}
            <button onClick={dismiss} className="p-1.5 rounded-xl hover:bg-gray-100 transition"><X size={18}/></button>
          </div>
        </div>

        {/* Scrollable filter body */}
        <div className="flex-1 overflow-y-auto">
          <BottomSheetFiltersBody filters={localFilters} onChange={setLocalFilters}/>
        </div>

        {/* Apply button — always visible at bottom */}
        <div className="px-5 py-4 border-t border-gray-100 shrink-0 bg-white">
          <button onClick={apply} className="btn-primary w-full justify-center py-3 text-base font-bold">
            {localActiveCount > 0 ? `Apply ${localActiveCount} Filter${localActiveCount>1?"s":""}` : "View All Results"}
          </button>
        </div>
      </div>
    </>
  );
}

function BottomSheetFiltersBody({ filters, onChange }) {
  const set = (key, val) => onChange(f => ({ ...f, [key]: f[key]===val ? "" : val }));
  const setPrice = (min, max) => onChange(f => ({ ...f, minPrice: f.minPrice===min&&f.maxPrice===max ? "" : min, maxPrice: f.minPrice===min&&f.maxPrice===max ? "" : max }));

  const PRICE_RANGES = [
    {label:"Under $50",min:"",max:"50"},{label:"$50–$200",min:"50",max:"200"},
    {label:"$200–$500",min:"200",max:"500"},{label:"$500–$1,000",min:"500",max:"1000"},
    {label:"$1,000–$2,500",min:"1000",max:"2500"},{label:"Over $2,500",min:"2500",max:""},
  ];

  const TOP_BRANDS = ["Apple","Samsung","Sony","Google","Dell","HP","Lenovo","Asus","Bose","JBL","Razer","LG","Xiaomi","OnePlus"];

  return (
    <div className="px-5 py-2 space-y-0 divide-y divide-gray-100">
      {/* Category */}
      <SheetSection title="Category">
        <div className="grid grid-cols-2 gap-2">
          {CATEGORIES.map(c => (
            <SheetChip key={c.id} active={filters.category===c.id} onClick={() => set("category",c.id)}>
              <span className="mr-1.5">{c.icon}</span>{c.label}
            </SheetChip>
          ))}
        </div>
      </SheetSection>

      {/* Price */}
      <SheetSection title="Price Range">
        <div className="grid grid-cols-2 gap-2 mb-3">
          {PRICE_RANGES.map(r => (
            <SheetChip key={r.label} active={filters.minPrice===r.min&&filters.maxPrice===r.max} onClick={() => setPrice(r.min,r.max)}>
              {r.label}
            </SheetChip>
          ))}
        </div>
        <div className="flex gap-2">
          <input type="number" placeholder="Min $" value={filters.minPrice}
            onChange={e => onChange(f=>({...f,minPrice:e.target.value}))}
            className="input text-sm py-2 h-9"/>
          <input type="number" placeholder="Max $" value={filters.maxPrice}
            onChange={e => onChange(f=>({...f,maxPrice:e.target.value}))}
            className="input text-sm py-2 h-9"/>
        </div>
      </SheetSection>

      {/* Brand */}
      <SheetSection title="Brand">
        <div className="grid grid-cols-3 gap-2">
          {TOP_BRANDS.map(b => (
            <SheetChip key={b} active={filters.brand===b} onClick={() => set("brand",b)}>{b}</SheetChip>
          ))}
        </div>
      </SheetSection>

      {/* Rating */}
      <SheetSection title="Minimum Rating">
        <div className="flex gap-2 flex-wrap">
          {[4,3,2].map(r => (
            <SheetChip key={r} active={filters.minRating===String(r)} onClick={() => set("minRating",String(r))}>
              {"★".repeat(r)}{"☆".repeat(5-r)} & up
            </SheetChip>
          ))}
        </div>
      </SheetSection>
    </div>
  );
}

function SheetSection({ title, children }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="py-4">
      <button onClick={() => setOpen(v=>!v)} className="w-full flex items-center justify-between mb-3">
        <span className="font-semibold text-sm text-gray-900">{title}</span>
        <ChevronDown size={16} className={cn("text-gray-400 transition-transform", open && "rotate-180")}/>
      </button>
      {open && children}
    </div>
  );
}

function SheetChip({ active, onClick, children }) {
  return (
    <button onClick={onClick}
      className={cn(
        "px-3 py-2 rounded-xl text-xs font-medium border transition text-left",
        active
          ? "bg-brand-600 text-white border-brand-600"
          : "bg-white text-gray-700 border-gray-200 hover:border-brand-400"
      )}>
      {children}
    </button>
  );
}

/* ── Helper components ──────────────────────────────────────────────────── */
function SuggestionRow({ label, icon, onClick, highlight }) {
  const parts = highlight
    ? label.split(new RegExp(`(${highlight.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")})`, "gi"))
    : [label];
  return (
    <button onClick={onClick}
      className="w-full text-left flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition">
      <span className="shrink-0">{icon}</span>
      <span className="text-sm text-gray-800">
        {parts.map((p, i) =>
          p.toLowerCase() === highlight?.toLowerCase()
            ? <strong key={i}>{p}</strong>
            : p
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

function EmptySearch({ onTrending }) {
  return (
    <div className="py-12 text-center">
      <p className="text-4xl mb-3">🔍</p>
      <h2 className="text-xl font-bold text-gray-800 mb-1">Discover Products</h2>
      <p className="text-gray-500 text-sm mb-6">Search for any product, brand, or category</p>
      <div>
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-3 flex items-center justify-center gap-1">
          <TrendingUp size={12}/> Trending Searches
        </p>
        <div className="flex flex-wrap gap-2 justify-center">
          {TRENDING.map(t => (
            <button key={t} onClick={() => onTrending(t)}
              className="px-3 py-1.5 bg-white border border-gray-200 hover:border-brand-400 text-sm text-gray-700 rounded-full transition">
              {t}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function SkeletonGrid({ viewMode }) {
  return (
    <div className={cn("gap-3", viewMode==="grid" ? "grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4" : "flex flex-col")}>
      {Array.from({length:12}).map((_,i) => (
        <div key={i} className="bg-white rounded-2xl overflow-hidden border border-gray-100">
          <Shimmer className="w-full h-44"/>
          <div className="p-3 space-y-2">
            <Shimmer className="h-3 w-full"/><Shimmer className="h-3 w-3/4"/><Shimmer className="h-5 w-1/2"/>
          </div>
        </div>
      ))}
    </div>
  );
}

