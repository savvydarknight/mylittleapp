import { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import { X, Plus, Search, Check, Star, ShoppingCart, ArrowRight } from "lucide-react";
import { useCart } from "../context/CartContext";
import Shimmer from "../components/common/Shimmer";
import { searchProducts } from "../lib/supabase-queries";
import { formatPrice, getDiscount, debounce, cn } from "../utils";

const MAX = 4;

export default function Compare() {
  const { add } = useCart();
  const [selected, setSelected] = useState([]);
  const [query, setQuery]       = useState("");
  const [results, setResults]   = useState([]);
  const [searching, setSearching] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const inputRef  = useRef(null);
  const dropdownRef = useRef(null);

  const doSearch = useCallback(debounce(async (q) => {
    if (q.length < 2) { setResults([]); setSearching(false); return; }
    setSearching(true);
    const data = await searchProducts(q, 8);
    setResults(data.filter(p => !selected.find(s => s.id === p.id)));
    setSearching(false);
    setShowDropdown(true);
  }, 250), [selected]);

  useEffect(() => {
    doSearch(query);
  }, [query]);

  useEffect(() => {
    const fn = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", fn);
    return () => document.removeEventListener("mousedown", fn);
  }, []);

  const addProduct = (p) => {
    if (selected.length >= MAX) return;
    setSelected(prev => [...prev, p]);
    setQuery(""); setResults([]); setShowDropdown(false);
    inputRef.current?.focus();
  };

  const removeProduct = (id) => setSelected(prev => prev.filter(p => p.id !== id));

  // Collect all unique spec keys across selected products
  const allSpecKeys = [...new Set(
    selected.flatMap(p => Object.keys(p.specs || {}))
  )];

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container-x py-6 pb-16">

        {/* Header */}
        <div className="mb-6">
          <h1 className="font-display font-black text-2xl text-gray-900 mb-1">Compare Products</h1>
          <p className="text-gray-500 text-sm">Add up to {MAX} products to compare side by side</p>
        </div>

        {/* Search box */}
        {selected.length < MAX && (
          <div ref={dropdownRef} className="relative max-w-lg mb-6">
            <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-2xl px-4 py-2.5 focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-100 transition shadow-sm">
              <Search size={16} className="text-gray-400 shrink-0"/>
              <input
                ref={inputRef}
                value={query}
                onChange={e => setQuery(e.target.value)}
                onFocus={() => results.length && setShowDropdown(true)}
                placeholder="Search products to compare…"
                className="flex-1 text-sm outline-none bg-transparent text-gray-800 placeholder-gray-400"
              />
              {query && (
                <button onClick={() => { setQuery(""); setResults([]); setShowDropdown(false); }}
                  className="text-gray-400 hover:text-gray-700 transition">
                  <X size={14}/>
                </button>
              )}
            </div>

            {showDropdown && (
              <div className="absolute top-full left-0 right-0 bg-white rounded-2xl shadow-2xl border border-gray-100 mt-1.5 py-2 z-50 max-h-80 overflow-y-auto">
                {searching && (
                  <div className="px-4 py-3 space-y-2">
                    {Array.from({ length: 3 }).map((_, i) => (
                      <div key={i} className="flex gap-3 items-center">
                        <Shimmer className="w-10 h-10 rounded-lg shrink-0"/>
                        <div className="flex-1 space-y-1">
                          <Shimmer className="h-3 w-3/4"/>
                          <Shimmer className="h-3 w-1/3"/>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {!searching && results.length === 0 && query.length >= 2 && (
                  <p className="px-4 py-4 text-sm text-gray-500 text-center">No products found for "{query}"</p>
                )}

                {!searching && results.map(p => (
                  <button
                    key={p.id}
                    onClick={() => addProduct(p)}
                    className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition text-left">
                    <img
                      src={p.images?.[0]}
                      alt={p.title}
                      className="w-10 h-10 rounded-lg object-contain bg-gray-100 p-0.5 shrink-0"
                      loading="lazy"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 line-clamp-1">{p.title}</p>
                      <p className="text-xs text-brand-600 font-semibold">{formatPrice(p.price)}</p>
                    </div>
                    <Plus size={15} className="text-brand-600 shrink-0"/>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Empty state */}
        {selected.length === 0 && (
          <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
            <p className="text-5xl mb-4">⚖️</p>
            <h2 className="text-xl font-bold text-gray-800 mb-2">Nothing to compare yet</h2>
            <p className="text-gray-500 text-sm mb-6">Search for products above to start comparing</p>
            <Link to="/" className="btn-primary inline-flex items-center gap-2">
              Browse Products <ArrowRight size={15}/>
            </Link>
          </div>
        )}

        {/* Comparison table */}
        {selected.length > 0 && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-x-auto">
            <table className="w-full min-w-[600px] table-fixed">

              {/* Product cards row */}
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="w-36 p-4 text-left text-xs font-bold uppercase tracking-widest text-gray-400 align-bottom pb-5">
                    Product
                  </th>
                  {selected.map(p => (
                    <th key={p.id} className="p-4 align-top">
                      <div className="relative">
                        <button
                          onClick={() => removeProduct(p.id)}
                          className="absolute -top-1 -right-1 w-6 h-6 bg-gray-100 hover:bg-red-100 hover:text-red-600 rounded-full flex items-center justify-center transition z-10">
                          <X size={12}/>
                        </button>
                        <Link to={`/product/${p.slug}`}>
                          <div className="w-full h-32 rounded-xl bg-gray-50 flex items-center justify-center mb-3 overflow-hidden">
                            <img
                              src={p.images?.[0]}
                              alt={p.title}
                              className="w-full h-full object-contain p-2 hover:scale-105 transition-transform duration-300"
                              loading="lazy"
                            />
                          </div>
                          <p className="text-sm font-semibold text-gray-900 text-left line-clamp-2 leading-snug hover:text-brand-600 transition">
                            {p.title}
                          </p>
                        </Link>
                        <p className="text-xs text-gray-400 text-left mt-0.5">{p.brand}</p>
                        <div className="flex items-baseline gap-1.5 mt-1.5 flex-wrap">
                          <span className="font-black text-lg text-gray-900">{formatPrice(p.price)}</span>
                          {p.original_price && (
                            <span className="text-xs text-red-500 font-bold">-{getDiscount(p)}%</span>
                          )}
                        </div>
                        {p.original_price && (
                          <p className="text-xs text-gray-400 line-through">{formatPrice(p.original_price)}</p>
                        )}
                        <div className="flex items-center gap-1 mt-1.5">
                          <Star size={11} className="text-amber-400 fill-amber-400"/>
                          <span className="text-xs font-semibold text-gray-700">{p.rating}</span>
                          <span className="text-xs text-gray-400">({p.review_count?.toLocaleString()})</span>
                        </div>
                        <button
                          onClick={() => add({
                            id: p.id, title: p.title, price: p.price,
                            originalPrice: p.original_price, img: p.images?.[0],
                            slug: p.slug, brand: p.brand, qty: 1,
                          })}
                          className="w-full mt-3 btn-accent py-2 text-xs justify-center">
                          <ShoppingCart size={12}/> Add to Cart
                        </button>
                      </div>
                    </th>
                  ))}

                  {/* Empty slot */}
                  {selected.length < MAX && (
                    <th className="p-4 align-middle">
                      <div
                        className="border-2 border-dashed border-gray-200 rounded-2xl h-48 flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-brand-400 hover:bg-brand-50 transition"
                        onClick={() => inputRef.current?.focus()}>
                        <Plus size={24} className="text-gray-300"/>
                        <span className="text-xs text-gray-400 font-medium">Add product</span>
                      </div>
                    </th>
                  )}
                </tr>
              </thead>

              <tbody>
                {/* Stock row */}
                <CompareRow label="Stock">
                  {selected.map(p => (
                    <td key={p.id} className="px-4 py-3 text-sm text-center">
                      <span className={cn(
                        "px-2 py-0.5 rounded-full text-xs font-semibold",
                        p.stock > 10 ? "bg-green-100 text-green-700"
                        : p.stock > 0 ? "bg-amber-100 text-amber-700"
                        : "bg-red-100 text-red-700"
                      )}>
                        {p.stock > 10 ? "In Stock" : p.stock > 0 ? `Only ${p.stock} left` : "Out of Stock"}
                      </span>
                    </td>
                  ))}
                  {selected.length < MAX && <td/>}
                </CompareRow>

                {/* Category row */}
                <CompareRow label="Category">
                  {selected.map(p => (
                    <td key={p.id} className="px-4 py-3 text-sm text-center text-gray-700 capitalize">
                      {p.category?.replace(/-/g, " ")}
                    </td>
                  ))}
                  {selected.length < MAX && <td/>}
                </CompareRow>

                {/* Specs rows */}
                {allSpecKeys.map(key => (
                  <CompareRow key={key} label={key.replace(/_/g, " ")}>
                    {selected.map(p => {
                      const val = p.specs?.[key];
                      return (
                        <td key={p.id} className="px-4 py-3 text-sm text-center text-gray-700">
                          {val ?? <span className="text-gray-300">—</span>}
                        </td>
                      );
                    })}
                    {selected.length < MAX && <td/>}
                  </CompareRow>
                ))}

                {/* Features */}
                {selected.some(p => p.features?.length) && (
                  <CompareRow label="Key Features" valign="top">
                    {selected.map(p => (
                      <td key={p.id} className="px-4 py-3 text-xs text-gray-700 align-top">
                        {p.features?.length ? (
                          <ul className="space-y-1 text-center">
                            {p.features.slice(0, 5).map((f, i) => (
                              <li key={i} className="flex items-center justify-center gap-1">
                                <Check size={11} className="text-green-500 shrink-0"/>
                                <span>{f}</span>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <span className="text-gray-300 block text-center">—</span>
                        )}
                      </td>
                    ))}
                    {selected.length < MAX && <td/>}
                  </CompareRow>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

function CompareRow({ label, children, valign = "middle" }) {
  return (
    <tr className="border-t border-gray-50 hover:bg-gray-50/60 transition">
      <td className={cn(
        "px-4 py-3 text-xs font-bold text-gray-500 uppercase tracking-wide w-36 capitalize",
        valign === "top" ? "align-top pt-4" : "align-middle"
      )}>
        {label}
      </td>
      {children}
    </tr>
  );
}
