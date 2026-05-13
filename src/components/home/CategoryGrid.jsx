import { Link } from "react-router-dom";
import { CATEGORIES } from "../../data/products";

export default function CategoryGrid() {
  return (
    <section>
      <h2 className="section-title mb-4">Shop by Category</h2>
      <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-12 gap-2 sm:gap-3">
        {CATEGORIES.map(cat => (
          <Link key={cat.id} to={`/category/${cat.id}`}
            className="group flex flex-col items-center gap-2 p-3 bg-white rounded-2xl border border-gray-100 hover:border-brand-300 hover:shadow-md transition text-center">
            <span className="text-3xl group-hover:scale-110 transition-transform duration-200">{cat.icon}</span>
            <span className="text-xs font-semibold text-gray-700 group-hover:text-brand-600 transition leading-tight">{cat.label}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
