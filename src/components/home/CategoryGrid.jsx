import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getCategories } from "../../lib/supabase-queries";
import CategoryIcon from "./CategoryIcon";
import CategoryGridSkeleton from "../skeletons/CategoryGridSkeleton";

export default function CategoryGrid() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCategories().then(setCategories).catch(console.error).finally(() => setLoading(false));
  }, []);

  if (loading) return <CategoryGridSkeleton />;
  if (!categories.length) return null;

  return (
    <section>
      <h2 className="section-title mb-4">Shop by Category</h2>
      <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-12 gap-2 sm:gap-3">
        {categories.map(cat => (
          <Link key={cat.id} to={`/category/${cat.id}`}
            className="group flex flex-col items-center gap-2 p-2.5 sm:p-3 bg-white rounded-2xl border border-gray-100 hover:border-brand-300 hover:shadow-md transition text-center">
            <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-xl bg-brand-50 group-hover:bg-brand-100 transition">
              <CategoryIcon id={cat.id} className="w-5 h-5 sm:w-6 sm:h-6 text-brand-600" />
            </div>
            <span className="text-[10px] sm:text-xs font-semibold text-gray-700 group-hover:text-brand-600 transition leading-tight">
              {cat.label}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
