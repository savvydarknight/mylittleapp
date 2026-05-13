import { useRef } from "react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import ProductCard from "../common/ProductCard";
import Shimmer from "../common/Shimmer";

export default function ProductRow({ title, products = [], loading = false, viewAllLink, badge }) {
  const ref = useRef(null);
  const scroll = (dir) => ref.current?.scrollBy({ left: dir * 260, behavior: "smooth" });

  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <h2 className="section-title">{title}</h2>
          {badge && <span className="badge badge-red font-bold text-xs">{badge}</span>}
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => scroll(-1)} className="w-8 h-8 rounded-full border border-gray-200 hover:bg-gray-100 flex items-center justify-center transition hidden sm:flex" aria-label="Scroll left">
            <ChevronLeft size={16} />
          </button>
          <button onClick={() => scroll(1)} className="w-8 h-8 rounded-full border border-gray-200 hover:bg-gray-100 flex items-center justify-center transition hidden sm:flex" aria-label="Scroll right">
            <ChevronRight size={16} />
          </button>
          {viewAllLink && (
            <Link to={viewAllLink} className="flex items-center gap-1 text-sm text-brand-600 font-medium hover:underline">
              View all <ArrowRight size={14} />
            </Link>
          )}
        </div>
      </div>
      <div ref={ref} className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="flex-none w-44 sm:w-52">
                <Shimmer className="w-full h-36 sm:h-44 rounded-t-2xl" />
                <div className="p-3 space-y-2 bg-white rounded-b-2xl border border-t-0 border-gray-100">
                  <Shimmer className="h-3 w-full" />
                  <Shimmer className="h-3 w-3/4" />
                  <Shimmer className="h-5 w-1/2" />
                  <Shimmer className="h-8 w-full mt-1" />
                </div>
              </div>
            ))
          : products.map(p => (
              <div key={p.id} className="flex-none w-44 sm:w-52">
                <ProductCard product={p} />
              </div>
            ))
        }
      </div>
    </section>
  );
}
