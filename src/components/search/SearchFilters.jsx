import { useState, useEffect } from "react";
import { X, ChevronDown, Check } from "lucide-react";
import { getCategories, getBrands } from "../../lib/supabase-queries";
import Shimmer from "../common/Shimmer";
import { cn } from "../../utils";

const PRICE_RANGES = [
  { label: "Under $50",       min: "",     max: "50"   },
  { label: "$50 – $200",      min: "50",   max: "200"  },
  { label: "$200 – $500",     min: "200",  max: "500"  },
  { label: "$500 – $1,000",   min: "500",  max: "1000" },
  { label: "$1,000 – $2,500", min: "1000", max: "2500" },
  { label: "Over $2,500",     min: "2500", max: ""     },
];

const RATINGS = [4, 3, 2];

export default function SearchFilters({ filters, onChange, onClose, resultCount, hideCategory }) {
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [catsLoading, setCatsLoading] = useState(true);
  const [brandsLoading, setBrandsLoading] = useState(true);

  useEffect(() => {
    getCategories().then(setCategories).catch(console.error).finally(() => setCatsLoading(false));
    getBrands().then(setBrands).catch(console.error).finally(() => setBrandsLoading(false));
  }, []);

  const update = (key, val) => onChange({ ...filters, [key]: val === filters[key] ? "" : val });
  const clear = () => onChange({ category: filters.category || "", brand: "", minPrice: "", maxPrice: "", minRating: "", sort: filters.sort || "relevance" });

  const selectedBrands = filters.brand ? filters.brand.split(",").filter(Boolean) : [];
  const toggleBrand = (b) => {
    const next = selectedBrands.includes(b) ? selectedBrands.filter(x => x !== b) : [...selectedBrands, b];
    onChange({ ...filters, brand: next.join(",") });
  };

  const activeCount = selectedBrands.length + [filters.minPrice || filters.maxPrice, filters.minRating].filter(Boolean).length;
  const priceActive = (r) => filters.minPrice === r.min && filters.maxPrice === r.max;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3.5 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <span className="font-bold text-sm text-gray-900">Filters</span>
          {activeCount > 0 && (
            <span className="text-[11px] font-bold text-white bg-brand-600 w-5 h-5 rounded-full flex items-center justify-center">
              {activeCount}
            </span>
          )}
        </div>
        <div className="flex items-center gap-3">
          {activeCount > 0 && (
            <button onClick={clear} className="text-xs text-brand-600 hover:text-brand-700 font-semibold">Clear all</button>
          )}
          {onClose && (
            <button onClick={onClose} className="p-1 rounded-lg hover:bg-gray-100 lg:hidden"><X size={16} /></button>
          )}
        </div>
      </div>

      {resultCount !== undefined && (
        <p className="px-4 pt-3 text-xs text-gray-400 font-medium">{resultCount.toLocaleString()} results</p>
      )}

      <div className="px-4 pb-2">
        {!hideCategory && (
          <FilterSection title="Category">
            <div className="space-y-1 max-h-48 overflow-y-auto scrollbar-thin -mx-1 px-1">
              {catsLoading
                ? <FilterRowsSkeleton count={6}/>
                : categories.map(c => (
                  <FilterChip key={c.id} label={c.label} icon={c.icon} active={filters.category === c.id}
                    onClick={() => update("category", c.id)} />
                ))}
            </div>
          </FilterSection>
        )}

        <FilterSection title="Price Range">
          <div className="grid grid-cols-2 gap-1.5">
            {PRICE_RANGES.map(r => (
              <button key={r.label} onClick={() => onChange({
                  ...filters,
                  minPrice: priceActive(r) ? "" : r.min,
                  maxPrice: priceActive(r) ? "" : r.max,
                })}
                className={cn(
                  "text-left text-[11px] font-semibold px-2.5 py-2 rounded-xl border transition leading-tight",
                  priceActive(r)
                    ? "bg-brand-50 border-brand-500 text-brand-700"
                    : "bg-white border-gray-150 text-gray-600 hover:border-brand-300"
                )}>
                {r.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 mt-2.5">
            <input type="number" placeholder="Min $" value={filters.minPrice}
              onChange={e => onChange({ ...filters, minPrice: e.target.value })}
              className="input text-xs py-1.5 px-2.5 h-9" />
            <span className="text-gray-300 text-xs shrink-0">–</span>
            <input type="number" placeholder="Max $" value={filters.maxPrice}
              onChange={e => onChange({ ...filters, maxPrice: e.target.value })}
              className="input text-xs py-1.5 px-2.5 h-9" />
          </div>
        </FilterSection>

        <FilterSection title="Brand">
          <div className="space-y-1 max-h-52 overflow-y-auto scrollbar-thin -mx-1 px-1">
            {brandsLoading
              ? <FilterRowsSkeleton count={6}/>
              : brands.map(b => (
                <FilterChip key={b} label={b} active={selectedBrands.includes(b)} onClick={() => toggleBrand(b)} />
              ))}
          </div>
        </FilterSection>

        <FilterSection title="Minimum Rating" last>
          <div className="space-y-1.5">
            {RATINGS.map(r => (
              <RatingChip key={r} value={r} active={filters.minRating === String(r)}
                onClick={() => update("minRating", String(r))} />
            ))}
          </div>
        </FilterSection>
      </div>
    </div>
  );
}

function FilterSection({ title, children, last }) {
  const [open, setOpen] = useState(true);
  return (
    <div className={cn("py-3", !last && "border-b border-gray-100")}>
      <button onClick={() => setOpen(v => !v)}
        className="w-full flex items-center justify-between text-xs font-bold uppercase tracking-wide text-gray-500 mb-2.5 hover:text-brand-600 transition">
        {title}
        <ChevronDown size={14} className={cn("transition-transform duration-200", open && "rotate-180")} />
      </button>
      {open && children}
    </div>
  );
}

function FilterChip({ label, icon, active, onClick }) {
  return (
    <button onClick={onClick}
      className={cn(
        "w-full flex items-center gap-2 text-left text-[13px] px-3 py-2 rounded-xl transition font-medium",
        active ? "bg-brand-50 text-brand-700" : "text-gray-600 hover:bg-gray-50"
      )}>
      <span className={cn(
        "w-4 h-4 rounded-md border flex items-center justify-center shrink-0 transition",
        active ? "bg-brand-600 border-brand-600" : "border-gray-300"
      )}>
        {active && <Check size={11} className="text-white" strokeWidth={3} />}
      </span>
      {icon && <span className="shrink-0">{icon}</span>}
      <span className="truncate">{label}</span>
    </button>
  );
}

function RatingChip({ value, active, onClick }) {
  return (
    <button onClick={onClick}
      className={cn(
        "w-full flex items-center justify-between px-3 py-2.5 rounded-xl border transition",
        active ? "border-brand-500 bg-brand-50" : "border-gray-150 hover:border-brand-300"
      )}>
      <div className="flex items-center gap-1.5">
        <div className="flex">
          {[1, 2, 3, 4, 5].map(s => (
            <svg key={s} className={cn("w-3.5 h-3.5", s <= value ? "text-amber-400" : "text-gray-200")} fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
            </svg>
          ))}
        </div>
        <span className={cn("text-xs font-semibold", active ? "text-brand-700" : "text-gray-600")}>& up</span>
      </div>
      <div className={cn(
        "w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0",
        active ? "border-brand-600 bg-brand-600" : "border-gray-300"
      )}>
        {active && <Check size={9} className="text-white" strokeWidth={4} />}
      </div>
    </button>
  );
}

const ROW_WIDTHS = ["w-24", "w-16", "w-28", "w-20", "w-14", "w-24"];

function FilterRowsSkeleton({ count }) {
  return Array.from({ length: count }).map((_, i) => (
    <div key={i} className="flex items-center gap-2 px-3 py-2">
      <Shimmer className="w-4 h-4 rounded-md shrink-0"/>
      <Shimmer className={cn("h-3.5", ROW_WIDTHS[i % ROW_WIDTHS.length])}/>
    </div>
  ));
}
