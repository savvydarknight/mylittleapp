import { useMemo, useState } from "react";
import { Zap, Clock, TrendingDown } from "lucide-react";
//import { getTopDeals } from "../data/products";
import ProductCard from "../components/common/ProductCard";
import { formatPrice, getDiscount } from "../utils";

export default function Deals() {
  const deals = useMemo(() => getTopDeals(80), []);
  const [page, setPage] = useState(1);
  const perPage = 24;
  const shown = deals.slice(0, page * perPage);

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero */}
      <div className="bg-gradient-to-r from-red-700 via-red-600 to-amber-600 text-white">
        <div className="container-x py-10">
          <div className="flex items-center gap-4 mb-4">
            <div className="bg-white/20 p-3 rounded-2xl"><Zap size={28} className="fill-amber-300 text-amber-300"/></div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h1 className="font-display font-black text-3xl sm:text-4xl">Flash Deals</h1>
                <span className="bg-white/20 text-white text-xs font-bold px-2 py-1 rounded-full animate-pulse">LIVE</span>
              </div>
              <p className="text-red-100 text-sm flex items-center gap-1.5"><Clock size={14}/> Updated daily · Limited stock</p>
            </div>
          </div>
          <p className="text-red-100 max-w-xl">Massive discounts on premium electronics. Prices this low won't last — grab yours before they're gone.</p>
          {/* Stats */}
          <div className="flex gap-6 mt-6 flex-wrap">
            {[
              {label:"Active Deals",value:`${deals.length}+`},
              {label:"Max Discount",value:`${Math.max(...deals.map(d=>getDiscount(d)))}%`},
              {label:"Avg Saving",value:formatPrice(deals.reduce((s,d)=>s+(d.originalPrice?d.originalPrice-d.price:0),0)/deals.filter(d=>d.originalPrice).length)},
            ].map(({label,value})=>(
              <div key={label} className="bg-white/10 rounded-2xl px-5 py-3 text-center">
                <p className="font-display font-black text-2xl text-amber-300">{value}</p>
                <p className="text-xs text-red-100 mt-0.5">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container-x py-8">
        <div className="flex items-center gap-3 mb-6">
          <TrendingDown size={20} className="text-red-600"/>
          <h2 className="font-display font-bold text-xl text-gray-900">All Deals</h2>
          <span className="text-sm text-gray-500">({deals.length} products)</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
          {shown.map(p => <ProductCard key={p.id} product={p}/>)}
        </div>
        {shown.length < deals.length && (
          <div className="text-center mt-8">
            <button onClick={() => setPage(p => p+1)} className="btn-secondary px-8 py-3">
              Load more deals ({deals.length - shown.length} remaining)
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
