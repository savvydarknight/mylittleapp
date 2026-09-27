import { useState, useRef, useCallback } from "react";
import { X, ChevronDown } from "lucide-react";
import { cn } from "../../utils";

const PRICE_RANGES = [
  { label: "Under $50",       min: "",     max: "50"   },
  { label: "$50 – $200",      min: "50",   max: "200"  },
  { label: "$200 – $500",     min: "200",  max: "500"  },
  { label: "$500 – $1,000",   min: "500",  max: "1000" },
  { label: "$1,000 – $2,500", min: "1000", max: "2500" },
  { label: "Over $2,500",     min: "2500", max: ""     },
];

export default function FilterBottomSheet({ filters, onChange, onClose, sortOptions }) {
  const [closing, setClosing] = useState(false);
  const [local, setLocal] = useState({
    brand:     filters.brand,
    minPrice:  filters.minPrice,
    maxPrice:  filters.maxPrice,
    minRating: filters.minRating,
  });
  const dragStartY = useRef(0);

  const dismiss = useCallback(() => {
    setClosing(true);
    setTimeout(onClose, 330);
  }, [onClose]);

  const apply = () => { onChange({ ...filters, ...local }); dismiss(); };
  const clearAll = () => setLocal({ brand: "", minPrice: "", maxPrice: "", minRating: "" });
  const toggleLocal = (key, val) => setLocal(f => ({ ...f, [key]: f[key] === val ? "" : val }));
  const togglePrice = (min, max) => setLocal(f => ({
    ...f,
    minPrice: f.minPrice === min && f.maxPrice === max ? "" : min,
    maxPrice: f.minPrice === min && f.maxPrice === max ? "" : max,
  }));

  const localActiveCount = [local.brand, local.minPrice || local.maxPrice, local.minRating].filter(Boolean).length;

  const onHandleTouchStart = (e) => { dragStartY.current = e.touches[0].clientY; };
  const onHandleTouchMove  = (e) => { if (e.touches[0].clientY - dragStartY.current > 80) dismiss(); };

  return (
    <>
      <div
        className={cn(
          "fixed inset-0 bg-black/50 z-[80] lg:hidden transition-opacity duration-320",
          closing ? "opacity-0" : "opacity-100"
        )}
        onClick={dismiss}
      />
      <div
        className={cn(
          "fixed bottom-0 left-0 right-0 z-[81] lg:hidden bg-white rounded-t-3xl shadow-2xl flex flex-col max-h-[72vh]",
          closing ? "slide-down-sheet" : "slide-up-sheet"
        )}
      >
        <div
          className="flex justify-center pt-3 pb-1 shrink-0 touch-none"
          onTouchStart={onHandleTouchStart}
          onTouchMove={onHandleTouchMove}
        >
          <div className="w-12 h-1.5 bg-gray-200 rounded-full"/>
        </div>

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

        <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-1 divide-y divide-gray-100">

          {sortOptions && (
            <SheetSection title="Sort by" defaultOpen>
              <div className="grid grid-cols-2 gap-2">
                {sortOptions.map(o => (
                  <SheetChip key={o.value}
                    active={filters.sort === o.value}
                    onClick={() => { onChange({ ...filters, ...local, sort: o.value }); dismiss(); }}>
                    {o.label}
                  </SheetChip>
                ))}
              </div>
            </SheetSection>
          )}

          <SheetSection title="Price Range" defaultOpen={!sortOptions}>
            <div className="grid grid-cols-2 gap-2 mb-3">
              {PRICE_RANGES.map(r => (
                <SheetChip key={r.label}
                  active={local.minPrice === r.min && local.maxPrice === r.max}
                  onClick={() => togglePrice(r.min, r.max)}>
                  {r.label}
                </SheetChip>
              ))}
            </div>
            <div className="flex gap-2">
              <input type="number" placeholder="Min $"
                value={local.minPrice}
                onChange={e => setLocal(f => ({ ...f, minPrice: e.target.value }))}
                className="input text-sm py-2 h-9"/>
              <input type="number" placeholder="Max $"
                value={local.maxPrice}
                onChange={e => setLocal(f => ({ ...f, maxPrice: e.target.value }))}
                className="input text-sm py-2 h-9"/>
            </div>
          </SheetSection>

          <SheetSection title="Customer Rating">
            <div className="space-y-2">
              {[4, 3, 2].map(r => {
                const label = ["Excellent", "Good", "Average"][4 - r - 1] || "";
                return (
                  <button key={r}
                    onClick={() => toggleLocal("minRating", String(r))}
                    className={cn(
                      "w-full flex items-center justify-between px-4 py-3 rounded-2xl border-2 transition",
                      local.minRating === String(r)
                        ? "border-brand-600 bg-brand-50"
                        : "border-gray-100 bg-gray-50 hover:border-brand-300"
                    )}>
                    <div className="flex items-center gap-2">
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map(s => (
                          <svg key={s} className={cn("w-4 h-4", s <= r ? "text-amber-400" : "text-gray-300")} fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                          </svg>
                        ))}
                      </div>
                      <span className={cn("text-sm font-semibold", local.minRating === String(r) ? "text-brand-700" : "text-gray-700")}>& up</span>
                      <span className="text-xs text-gray-400">{label}</span>
                    </div>
                    <div className={cn(
                      "w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition",
                      local.minRating === String(r) ? "border-brand-600 bg-brand-600" : "border-gray-300"
                    )}>
                      {local.minRating === String(r) && (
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

        <div className="px-5 py-4 border-t border-gray-100 shrink-0 bg-white">
          <button onClick={apply}
            className="w-full py-3.5 rounded-2xl text-base font-bold bg-brand-600 hover:bg-brand-700 text-white transition flex items-center justify-center gap-2">
            {localActiveCount > 0 ? `Show Results · ${localActiveCount} filter${localActiveCount > 1 ? "s" : ""}` : "Show All Results"}
          </button>
        </div>
      </div>
    </>
  );
}

function SheetSection({ title, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="py-4">
      <button onClick={() => setOpen(v => !v)}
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
