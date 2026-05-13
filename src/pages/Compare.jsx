import { useState } from "react";
import { Link } from "react-router-dom";
import { X, Plus, Check } from "lucide-react";
import { ALL_PRODUCTS } from "../data/products";
import { formatPrice } from "../utils";

export default function Compare() {
  const [selected, setSelected] = useState([]);
  const [search, setSearch] = useState("");

  const results = search.length > 1 ? ALL_PRODUCTS.filter(p => p.title.toLowerCase().includes(search.toLowerCase()) && !selected.find(s=>s.id===p.id)).slice(0,5) : [];
  const add = (p) => { if(selected.length<4) setSelected(s=>[...s,p]); setSearch(""); };
  const remove = (id) => setSelected(s=>s.filter(p=>p.id!==id));

  const allKeys = selected.length ? Object.keys(selected[0].specs||{}) : [];

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-gradient-to-r from-brand-800 to-brand-600 text-white">
        <div className="container-x py-10">
          <h1 className="font-display font-black text-3xl mb-2">Compare Products</h1>
          <p className="text-brand-200 text-sm">Add up to 4 products to compare side-by-side</p>
        </div>
      </div>
      <div className="container-x py-8">
        {/* Search */}
        <div className="relative max-w-sm mb-6">
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search products to compare…" className="input"/>
          {results.length > 0 && (
            <div className="absolute top-full left-0 right-0 bg-white rounded-2xl shadow-xl border border-gray-100 mt-1 py-2 z-10">
              {results.map(p=>(
                <button key={p.id} onClick={()=>add(p)} className="w-full text-left px-4 py-2.5 text-sm hover:bg-gray-50 flex items-center gap-2">
                  <img src={p.images?.[0]} alt={p.title} className="w-8 h-8 object-contain rounded bg-gray-50"/>
                  <span className="line-clamp-1">{p.title}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {selected.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
            <p className="text-5xl mb-4">⚖️</p>
            <h2 className="font-semibold text-xl text-gray-800 mb-2">Add products to compare</h2>
            <p className="text-gray-500">Search for products above to start comparing</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse bg-white rounded-2xl overflow-hidden shadow-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left p-4 text-sm font-semibold text-gray-600 w-32">Feature</th>
                  {selected.map(p=>(
                    <th key={p.id} className="p-4 text-center min-w-[180px]">
                      <div className="relative">
                        <button onClick={()=>remove(p.id)} className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600"><X size={10}/></button>
                        <img src={p.images?.[0]} alt={p.title} className="w-20 h-20 object-contain mx-auto mb-2 bg-gray-50 rounded-xl p-1"/>
                        <p className="text-xs font-medium text-gray-900 line-clamp-2">{p.title}</p>
                        <p className="text-brand-600 font-bold mt-1">{formatPrice(p.price)}</p>
                      </div>
                    </th>
                  ))}
                  {selected.length < 4 && (
                    <th className="p-4 text-center min-w-[120px]">
                      <button onClick={()=>document.querySelector("input").focus()} className="w-16 h-16 border-2 border-dashed border-gray-300 rounded-2xl flex items-center justify-center mx-auto hover:border-brand-400 transition text-gray-400 hover:text-brand-600">
                        <Plus size={20}/>
                      </button>
                    </th>
                  )}
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100 bg-gray-50">
                  <td className="p-4 text-xs font-semibold text-gray-600 uppercase tracking-wide">Rating</td>
                  {selected.map(p=><td key={p.id} className="p-4 text-center text-sm font-bold text-amber-500">{"★".repeat(Math.round(p.rating))} {p.rating}</td>)}
                </tr>
                {allKeys.map(key=>(
                  <tr key={key} className="border-b border-gray-100 last:border-0 hover:bg-gray-50">
                    <td className="p-4 text-xs font-semibold text-gray-600 capitalize">{key.replace(/_/g," ")}</td>
                    {selected.map(p=><td key={p.id} className="p-4 text-center text-sm text-gray-800">{p.specs?.[key]||<span className="text-gray-300">—</span>}</td>)}
                  </tr>
                ))}
                <tr>
                  <td className="p-4"/>
                  {selected.map(p=>(
                    <td key={p.id} className="p-4 text-center">
                      <Link to={`/product/${p.slug}`} className="btn-primary text-xs py-2 justify-center">View Product</Link>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
