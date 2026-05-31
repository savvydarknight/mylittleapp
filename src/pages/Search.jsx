import { useState, useEffect, useMemo, useCallback, useRef } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Grid3X3, List, SlidersHorizontal, X, ChevronDown, Search as SearchIcon, TrendingUp, Clock } from "lucide-react";
import SearchFilters from "../components/search/SearchFilters";
import ProductCard from "../components/common/ProductCard";
import Pagination from "../components/common/Pagination";
import Shimmer from "../components/common/Shimmer";
import StarRating from "../components/common/StarRating";
// import { getProducts, getSuggestions, CATEGORIES } from "../data/products";
import { formatPrice, cn, debounce, storage } from "../utils";

const SORT_OPTIONS = [
  { value:"relevance",  label:"Relevance" },
  { value:"popular",    label:"Most Popular" },
  { value:"rating",     label:"Top Rated" },
  { value:"price_asc",  label:"Price: Low → High" },
  { value:"price_desc", label:"Price: High → Low" },
  { value:"newest",     label:"Newest First" },
  { value:"discount",   label:"Biggest Discount" },
];

const TRENDING = ["iPhone 16 Pro","Samsung Galaxy S25","Sony WH-1000XM6","MacBook Pro M4","PlayStation 5","AirPods Pro"];

const PRICE_RANGES = [
  {label:"Under $50",min:"",max:"50"},{label:"$50–$200",min:"50",max:"200"},
  {label:"$200–$500",min:"200",max:"500"},{label:"$500–$1,000",min:"500",max:"1000"},
  {label:"$1,000–$2,500",min:"1000",max:"2500"},{label:"Over $2,500",min:"2500",max:""},
];

const TOP_BRANDS = ["Apple","Samsung","Sony","Google","Dell","HP","Lenovo","Asus","Bose","JBL","Razer","LG","Xiaomi","OnePlus","Infinix","Tecno"];

export default function Search() {
  const [sp, setSp] = useSearchParams();
  const [viewMode, setViewMode] = useState("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [searchInput, setSearchInput] = useState(sp.get("q") || "");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [preview, setPreview] = useState([]);
  const searchRef = useRef(null);
  const inputRef = useRef(null);

  // Sync input with URL
  useEffect(() => { setSearchInput(sp.get("q") || ""); }, [sp.get("q")]);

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

  // Main results — memoized, stable
  const result = useMemo(() => getProducts({
    q: filters.q, category: filters.category, brand: filters.brand,
    minPrice: filters.minPrice, maxPrice: filters.maxPrice,
    minRating: filters.minRating, sort: filters.sort, page: filters.page, limit: 24,
  }), [filters]);

  // Preview results — run in effect not in render, debounced
  const updatePreview = useCallback(debounce((q) => {
    if (q.length < 2) { setPreview([]); return; }
    const r = getProducts({ q, limit: 4 });
    setPreview(r.products);
  }, 250), []);

  // Suggestions — debounced
  const updateSuggestions = useCallback(debounce((q) => {
    if (q.length < 2) { setSuggestions([]); return; }
    setSuggestions(getSuggestions(q, 5));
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
      category: f.category, brand: f.brand,
      minPrice: f.minPrice, maxPrice: f.maxPrice, minRating: f.minRating,
    });
  }, [setFilter]);

  const setPage = (p) => {
    const next = new URLSearchParams(sp);
    next.set("page", p);
    setSp(next, { replace: true });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const activeFilterCount = [filters.category, filters.brand, filters.minPrice||filters.maxPrice, filters.minRating].filter(Boolean).length;
  const noQuery = !filters.q && !filters.category && !filters.brand;

  return (
    <div className="bg-gray-50 min-h-screen">

      {/* Sticky toolbar */}
      <div className="bg-white border-b border-gray-100 sticky top-[108px] z-30">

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
            )}
          </div>
        </div>

        {/* Results count + sort + view */}
        <div className="container-x py-2.5 flex items-center justify-between gap-3 flex-wrap">
          <p className="text-sm text-gray-600">
            <strong className="text-gray-900">{result.total.toLocaleString()}</strong>
            {filters.q && <> results for "<span className="font-semibold text-gray-900">{filters.q}</span>"</>}
            {!filters.q && noQuery && " products available"}
            {filters.category && <span className="ml-2 badge badge-blue capitalize">{filters.category.replace(/-/g," ")}</span>}
            {filters.brand && <span className="ml-2 badge badge-purple">{filters.brand}</span>}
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
            {filters.brand && <FilterChipActive label={filters.brand} onRemove={() => setFilter({brand:""})}/>}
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
          <SearchFilters filters={filters} onChange={handleFilterChange} resultCount={result.total}/>
        </aside>

        {/* Results grid */}
        <div className="flex-1 min-w-0">
          {noQuery && <EmptySearch onSelect={commitSearch}/>}

          {!noQuery && result.total === 0 && (
            <div className="text-center py-20">
              <p className="text-5xl mb-4">😔</p>
              <h2 className="text-xl font-bold text-gray-800 mb-2">No results found</h2>
              <p className="text-gray-500 mb-5">Try different keywords or remove some filters</p>
              <button onClick={() => handleFilterChange({category:"",brand:"",minPrice:"",maxPrice:"",minRating:""})}
                className="btn-secondary">Clear filters</button>
            </div>
          )}

          {result.total > 0 && (
            <div className={cn("gap-3", viewMode==="grid"
              ? "grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4"
              : "flex flex-col")}>
              {result.products.map(p => <ProductCard key={p.id} product={p} viewMode={viewMode}/>)}
            </div>
          )}

          <Pagination page={filters.page} totalPages={result.totalPages} onChange={setPage}/>
          {result.totalPages > 1 && (
            <p className="text-center text-xs text-gray-400 -mt-4 pb-4">
              Page {filters.page} of {result.totalPages} · {result.total.toLocaleString()} products
            </p>
          )}
        </div>
      </div>

      {/* Mobile bottom-sheet filters */}
      {showFilters && (
        <BottomSheetFilters
          filters={filters}
          onChange={handleFilterChange}
          onClose={() => setShowFilters(false)}
        />
      )}
    </div>
  );
}

/* ── Bottom sheet ──────────────────────────────────────────────────────────── */
function BottomSheetFilters({ filters, onChange, onClose }) {
  const [closing, setClosing] = useState(false);
  const [local, setLocal] = useState({
    brand: filters.brand,
    minPrice: filters.minPrice,
    maxPrice: filters.maxPrice,
    minRating: filters.minRating,
  });
  const dragStartY = useRef(0);
  const sheetRef = useRef(null);

  const dismiss = useCallback(() => {
    setClosing(true);
    setTimeout(onClose, 330);
  }, [onClose]);

  const apply = () => { onChange({ ...filters, ...local }); dismiss(); };
  const clearAll = () => setLocal({ brand:"", minPrice:"", maxPrice:"", minRating:"" });
  const toggleLocal = (key, val) => setLocal(f => ({ ...f, [key]: f[key]===val ? "" : val }));
  const togglePrice = (min, max) => setLocal(f => ({
    ...f,
    minPrice: f.minPrice===min && f.maxPrice===max ? "" : min,
    maxPrice: f.minPrice===min && f.maxPrice===max ? "" : max,
  }));

  // Derive brands actually present in current results (smarter filtering)
  const resultBrands = useMemo(() => {
    const base = getProducts({ q: filters.q, category: filters.category, limit: 999 });
    const counts = {};
    base.products.forEach(p => { counts[p.brand] = (counts[p.brand]||0)+1; });
    return Object.entries(counts).sort((a,b)=>b[1]-a[1]).map(([brand,count])=>({ brand, count }));
  }, [filters.q, filters.category]);

  // Derive price spread from results
  const priceStats = useMemo(() => {
    const base = getProducts({ q: filters.q, category: filters.category, limit: 999 });
    const prices = base.products.map(p=>p.price);
    if (!prices.length) return null;
    const min = Math.min(...prices), max = Math.max(...prices);
    // Build smart price buckets from actual data
    const range = max - min;
    const buckets = [];
    if (min < 50)   buckets.push({ label:"Under $50",   min:"", max:"50" });
    if (range > 100) buckets.push({ label:"$50–$200",   min:"50",  max:"200" });
    if (max > 200)  buckets.push({ label:"$200–$500",   min:"200", max:"500" });
    if (max > 500)  buckets.push({ label:"$500–$1,000", min:"500", max:"1000" });
    if (max > 1000) buckets.push({ label:"$1,000–$2,500",min:"1000",max:"2500" });
    if (max > 2500) buckets.push({ label:"Over $2,500", min:"2500",max:"" });
    return { min, max, buckets };
  }, [filters.q, filters.category]);

  const localActiveCount = [local.brand, local.minPrice||local.maxPrice, local.minRating].filter(Boolean).length;

  const onHandleTouchStart = (e) => { dragStartY.current = e.touches[0].clientY; };
  const onHandleTouchMove  = (e) => { if (e.touches[0].clientY - dragStartY.current > 80) dismiss(); };

  return (
    <>
      {/* Backdrop */}
      <div
        className={cn(
          "fixed inset-0 bg-black/50 z-[80] lg:hidden transition-opacity duration-320",
          closing ? "opacity-0" : "opacity-100"
        )}
        onClick={dismiss}
      />

      {/* Sheet — capped so the toolbar above stays visible (~72vh keeps ~2 rows of header visible) */}
      <div
        ref={sheetRef}
        className={cn(
          "fixed bottom-0 left-0 right-0 z-[81] lg:hidden bg-white rounded-t-3xl shadow-2xl flex flex-col",
          "max-h-[72vh]",
          closing ? "slide-down-sheet" : "slide-up-sheet"
        )}
      >
        {/* Drag pill */}
        <div
          className="flex justify-center pt-3 pb-1 shrink-0 touch-none"
          onTouchStart={onHandleTouchStart}
          onTouchMove={onHandleTouchMove}
        >
          <div className="w-12 h-1.5 bg-gray-200 rounded-full"/>
        </div>

        {/* Sheet header */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100 shrink-0">
          <div className="flex items-center gap-2">
            <span className="font-bold text-base text-gray-900">Refine Results</span>
            {localActiveCount > 0 && (
              <span className="text-xs font-bold text-white bg-brand-600 px-2 py-0.5 rounded-full">{localActiveCount}</span>
            )}
          </div>
          <div className="flex items-center gap-3">
            {localActiveCount > 0 && (
              <button onClick={clearAll} className="text-sm text-red-500 font-medium hover:text-red-700">Reset</button>
            )}
            <button onClick={dismiss} className="p-1.5 rounded-xl hover:bg-gray-100 transition"><X size={18}/></button>
          </div>
        </div>

        {/* Scrollable filter body */}
        <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-1 divide-y divide-gray-100">

          {/* Sort (inline in sheet on mobile) */}
          <SheetSection title="Sort by" defaultOpen>
            <div className="grid grid-cols-2 gap-2">
              {SORT_OPTIONS.map(o => (
                <SheetChip key={o.value}
                  active={filters.sort===o.value}
                  onClick={() => { onChange({...filters,...local,sort:o.value}); dismiss(); }}>
                  {o.label}
                </SheetChip>
              ))}
            </div>
          </SheetSection>

          {/* Price — only buckets that exist in results */}
          {priceStats && (
            <SheetSection title={`Price  ·  $${Math.round(priceStats.min).toLocaleString()} – $${Math.round(priceStats.max).toLocaleString()}`}>
              <div className="grid grid-cols-2 gap-2 mb-3">
                {priceStats.buckets.map(r => (
                  <SheetChip key={r.label}
                    active={local.minPrice===r.min && local.maxPrice===r.max}
                    onClick={() => togglePrice(r.min, r.max)}>
                    {r.label}
                  </SheetChip>
                ))}
              </div>
              <div className="flex gap-2">
                <input type="number" placeholder={`Min $${Math.round(priceStats.min)}`}
                  value={local.minPrice}
                  onChange={e => setLocal(f=>({...f,minPrice:e.target.value}))}
                  className="input text-sm py-2 h-9"/>
                <input type="number" placeholder={`Max $${Math.round(priceStats.max)}`}
                  value={local.maxPrice}
                  onChange={e => setLocal(f=>({...f,maxPrice:e.target.value}))}
                  className="input text-sm py-2 h-9"/>
              </div>
            </SheetSection>
          )}

          {/* Brand — only brands present in results, with counts */}
          {resultBrands.length > 0 && (
            <SheetSection title="Brand">
              <div className="grid grid-cols-3 gap-2">
                {resultBrands.map(({ brand, count }) => (
                  <SheetChip key={brand} active={local.brand===brand} onClick={() => toggleLocal("brand", brand)}>
                    <span className="block truncate">{brand}</span>
                    <span className={cn("text-[10px] mt-0.5 block", local.brand===brand ? "text-white/70" : "text-gray-400")}>{count} item{count!==1?"s":""}</span>
                  </SheetChip>
                ))}
              </div>
            </SheetSection>
          )}

          {/* Customer Rating */}
          <SheetSection title="Customer Rating">
            <div className="space-y-2">
              {[4,3,2].map(r => {
                const label = ["Excellent","Good","Average"][4-r-1] || "";
                return (
                  <button key={r}
                    onClick={() => toggleLocal("minRating", String(r))}
                    className={cn(
                      "w-full flex items-center justify-between px-4 py-3 rounded-2xl border-2 transition",
                      local.minRating===String(r)
                        ? "border-brand-600 bg-brand-50"
                        : "border-gray-100 bg-gray-50 hover:border-brand-300"
                    )}>
                    <div className="flex items-center gap-2">
                      <div className="flex">
                        {[1,2,3,4,5].map(s=>(
                          <svg key={s} className={cn("w-4 h-4", s<=r?"text-amber-400":"text-gray-300")} fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                          </svg>
                        ))}
                      </div>
                      <span className={cn("text-sm font-semibold", local.minRating===String(r)?"text-brand-700":"text-gray-700")}>& up</span>
                      <span className="text-xs text-gray-400">{label}</span>
                    </div>
                    <div className={cn(
                      "w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition",
                      local.minRating===String(r) ? "border-brand-600 bg-brand-600" : "border-gray-300"
                    )}>
                      {local.minRating===String(r) && (
                        <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/>
                        </svg>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </SheetSection>
        </div>

        {/* Apply footer */}
        <div className="px-5 py-4 border-t border-gray-100 shrink-0 bg-white">
          <button onClick={apply}
            className="w-full py-3.5 rounded-2xl text-base font-bold bg-brand-600 hover:bg-brand-700 text-white transition flex items-center justify-center gap-2">
            {localActiveCount > 0 ? `Show Results · ${localActiveCount} filter${localActiveCount>1?"s":""}` : "Show All Results"}
          </button>
        </div>
      </div>
    </>
  );
}

function SheetSection({ title, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen !== false ? true : true);
  return (
    <div className="py-4">
      <button onClick={() => setOpen(v=>!v)}
        className="w-full flex items-center justify-between mb-3 group">
        <span className="font-semibold text-sm text-gray-900 group-hover:text-brand-600 transition">{title}</span>
        <ChevronDown size={16} className={cn("text-gray-400 transition-transform duration-200 shrink-0", open && "rotate-180")}/>
      </button>
      {open && children}
    </div>
  );
}

function SheetChip({ active, onClick, children }) {
  return (
    <button onClick={onClick}
      className={cn(
        "px-3 py-2.5 rounded-xl text-xs font-medium border-2 transition text-left leading-tight",
        active
          ? "bg-brand-600 text-white border-brand-600 shadow-sm"
          : "bg-white text-gray-700 border-gray-150 hover:border-brand-400 hover:bg-brand-50"
      )}>
      {children}
    </button>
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
