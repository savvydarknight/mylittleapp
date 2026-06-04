import { useState, useEffect } from "react";
import { X, ChevronDown, ChevronUp } from "lucide-react";
import { getCategories, getBrands } from "../../lib/supabase-queries";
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

export default function SearchFilters({ filters, onChange, onClose, resultCount }) {
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);

  useEffect(() => {
    getCategories().then(setCategories).catch(console.error);
    getBrands().then(setBrands).catch(console.error);
  }, []);

  const update = (key, val) => onChange({ ...filters, [key]: val === filters[key] ? "" : val });
  const clear = () => onChange({ category: filters.category || "", brand: "", minPrice: "", maxPrice: "", minRating: "", sort: filters.sort || "relevance" });
  const activeCount = [filters.brand, filters.minPrice || filters.maxPrice, filters.minRating].filter(Boolean).length;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 bg-gray-50">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-sm text-gray-900">Filters</span>
          {activeCount > 0 && <span className="badge badge-blue">{activeCount} active</span>}
        </div>
        <div className="flex items-center gap-2">
          {activeCount > 0 && (
            <button onClick={clear} className="text-xs text-brand-600 hover:underline font-medium">Clear all</button>
          )}
          {onClose && (
            <button onClick={onClose} className="p-1 rounded-lg hover:bg-gray-200 lg:hidden"><X size={16} /></button>
          )}
        </div>
      </div>

      <div className="p-4 space-y-1">
        {/* Result count */}
        {resultCount !== undefined && (
          <p className="text-xs text-gray-500 pb-2">{resultCount.toLocaleString()} results found</p>
        )}

        {/* Category */}
        <FilterSection title="Category">
          <div className="space-y-0.5 max-h-48 overflow-y-auto scrollbar-thin">
            {categories.map(c => (
              <FilterChip key={c.id} label={`${c.icon} ${c.label}`} active={filters.category === c.id}
                onClick={() => update("category", c.id)} />
            ))}
          </div>
        </FilterSection>

        {/* Price */}
        <FilterSection title="Price Range">
          <div className="space-y-0.5">
            {PRICE_RANGES.map(r => (
              <FilterChip key={r.label} label={r.label}
                active={filters.minPrice === r.min && filters.maxPrice === r.max}
                onClick={() => onChange({
                  ...filters,
                  minPrice: filters.minPrice === r.min && filters.maxPrice === r.max ? "" : r.min,
                  maxPrice: filters.minPrice === r.min && filters.maxPrice === r.max ? "" : r.max,
                })} />
            ))}
          </div>
          <div className="flex gap-2 mt-2">
            <input type="number" placeholder="Min $" value={filters.minPrice}
              onChange={e => onChange({ ...filters, minPrice: e.target.value })}
              className="input text-xs py-1.5 px-2 h-8" />
            <input type="number" placeholder="Max $" value={filters.maxPrice}
              onChange={e => onChange({ ...filters, maxPrice: e.target.value })}
              className="input text-xs py-1.5 px-2 h-8" />
          </div>
        </FilterSection>

        {/* Brand */}
        <FilterSection title="Brand">
          <div className="space-y-0.5 max-h-52 overflow-y-auto scrollbar-thin">
            {brands.map(b => (
              <FilterChip key={b} label={b} active={filters.brand === b} onClick={() => update("brand", b)} />
            ))}
          </div>
        </FilterSection>

        {/* Rating */}
        <FilterSection title="Minimum Rating">
          {RATINGS.map(r => (
            <FilterChip key={r} label={`${"★".repeat(r)}${"☆".repeat(5 - r)} & up`}
              active={filters.minRating === String(r)} onClick={() => update("minRating", String(r))} />
          ))}
        </FilterSection>
      </div>
    </div>
  );
}

function FilterSection({ title, children }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="border-b border-gray-100 pb-3 pt-2 last:border-0">
      <button onClick={() => setOpen(v => !v)}
        className="w-full flex items-center justify-between text-sm font-semibold text-gray-900 mb-2 hover:text-brand-600 transition">
        {title}
        {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
      </button>
      {open && <div className="space-y-0.5">{children}</div>}
    </div>
  );
}

function FilterChip({ label, active, onClick }) {
  return (
    <button onClick={onClick}
      className={cn("w-full text-left text-xs px-3 py-2 rounded-xl transition font-medium",
        active ? "bg-brand-600 text-white" : "text-gray-700 hover:bg-gray-100")}>
      {label}
    </button>
  );
}
