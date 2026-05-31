import { useParams, Link } from "react-router-dom";
import { useState, useMemo } from "react";
import { Grid3X3, List, SlidersHorizontal, X, ChevronDown } from "lucide-react";
// import { CATEGORIES, getProducts } from "../data/products";
import ProductCard from "../components/common/ProductCard";
import SearchFilters from "../components/search/SearchFilters";
import Pagination from "../components/common/Pagination";
import { cn } from "../utils";

const SORT_OPTIONS = [
  {value:"popular",label:"Most Popular"},{value:"rating",label:"Top Rated"},
  {value:"price_asc",label:"Price: Low → High"},{value:"price_desc",label:"Price: High → Low"},
  {value:"discount",label:"Biggest Discount"},{value:"newest",label:"Newest"},
];

export default function CategoryPage() {
  const { id } = useParams();
  const cat = CATEGORIES.find(c => c.id === id);
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState("popular");
  const [viewMode, setViewMode] = useState("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({ category:id, brand:"", minPrice:"", maxPrice:"", minRating:"" });

  const result = useMemo(() => getProducts({ ...filters, category:id, sort, page, limit:24 }), [filters, id, sort, page]);

  const handleFilter = (f) => { setFilters(f); setPage(1); };

  if (!cat) return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <p className="text-5xl mb-4">📦</p>
        <h2 className="font-display font-bold text-2xl mb-2">Category not found</h2>
        <Link to="/" className="btn-primary">Go Home</Link>
      </div>
    </div>
  );

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Category hero */}
      <div className="bg-gradient-to-r from-brand-800 to-brand-600 text-white">
        <div className="container-x py-10 flex items-center gap-6">
          <div className="text-6xl">{cat.icon}</div>
          <div>
            <nav className="text-xs text-brand-300 mb-1 flex items-center gap-1.5">
              <Link to="/" className="hover:text-white">Home</Link> › <span>{cat.label}</span>
            </nav>
            <h1 className="font-display font-black text-3xl">{cat.label}</h1>
            <p className="text-brand-200 mt-1 text-sm">{cat.description} · <strong>{result.total}</strong> products</p>
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-white border-b border-gray-100 sticky top-[var(--header-h,120px)] z-30">
        <div className="container-x py-3 flex items-center justify-between gap-3 flex-wrap">
          <p className="text-sm text-gray-600"><strong>{result.total.toLocaleString()}</strong> products found</p>
          <div className="flex items-center gap-2">
            <div className="relative">
              <select value={sort} onChange={e=>{setSort(e.target.value);setPage(1);}}
                className="input text-sm py-2 pr-8 appearance-none cursor-pointer">
                {SORT_OPTIONS.map(o=><option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"/>
            </div>
            <div className="hidden sm:flex border border-gray-200 rounded-xl overflow-hidden">
              {["grid","list"].map(m => (
                <button key={m} onClick={()=>setViewMode(m)} className={cn("p-2 transition", viewMode===m?"bg-brand-600 text-white":"hover:bg-gray-50 text-gray-500")}>
                  {m==="grid"?<Grid3X3 size={16}/>:<List size={16}/>}
                </button>
              ))}
            </div>
            <button onClick={()=>setShowFilters(true)} className="lg:hidden btn-secondary text-sm py-2">
              <SlidersHorizontal size={14}/> Filters
            </button>
          </div>
        </div>
      </div>

      <div className="container-x py-6 flex gap-6">
        <aside className="hidden lg:block w-56 shrink-0 sticky top-40 self-start">
          <SearchFilters filters={{...filters,category:id}} onChange={handleFilter} resultCount={result.total}/>
        </aside>
        {showFilters && (
          <CategoryFilterSheet
            filters={{...filters,category:id}}
            onChange={(f)=>{handleFilter(f);}}
            onClose={()=>setShowFilters(false)}
          />
        )}
        <div className="flex-1 min-w-0">
          <div className={cn("gap-3", viewMode==="grid"?"grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4":"flex flex-col")}>
            {result.products.map(p=><ProductCard key={p.id} product={p} viewMode={viewMode}/>)}
          </div>
          {result.products.length === 0 && (
            <div className="text-center py-16"><p className="text-4xl mb-3">🔍</p><p className="text-gray-500">No products match your filters.</p></div>
          )}
          <Pagination page={page} totalPages={result.totalPages} onChange={(p)=>{setPage(p);window.scrollTo({top:0,behavior:"smooth"});}}/>
        </div>
      </div>
    </div>
  );
}

// Inline bottom sheet for CategoryPage (same pattern as Search)
function CategoryFilterSheet({ filters, onChange, onClose }) {
  const [closing, setClosing] = useState(false);
  const dismiss = () => { setClosing(true); setTimeout(onClose, 280); };
  const apply = (f) => { onChange(f); dismiss(); };

  return (
    <>
      <div
        className={cn("fixed inset-0 bg-black/50 z-[80] lg:hidden transition-opacity duration-280", closing?"opacity-0":"opacity-100")}
        onClick={dismiss}
      />
      <div className={cn(
        "fixed bottom-0 left-0 right-0 z-[81] lg:hidden bg-white rounded-t-3xl shadow-2xl flex flex-col max-h-[80vh]",
        closing ? "slide-down-sheet" : "slide-up-sheet"
      )}>
        <div className="flex justify-center pt-3 pb-1 shrink-0">
          <div className="w-10 h-1 bg-gray-300 rounded-full"/>
        </div>
        <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100 shrink-0">
          <span className="font-bold text-gray-900">Filters</span>
          <button onClick={dismiss} className="p-1.5 rounded-xl hover:bg-gray-100"><X size={18}/></button>
        </div>
        <div className="flex-1 overflow-y-auto">
          <SearchFilters filters={filters} onChange={apply} resultCount={null}/>
        </div>
      </div>
    </>
  );
}
