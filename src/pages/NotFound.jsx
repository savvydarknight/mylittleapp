import { Link, useNavigate } from "react-router-dom";
import { CATEGORIES } from "../data/products";

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        <p className="font-display font-black text-[120px] text-brand-100 leading-none select-none">404</p>
        <h1 className="font-display font-bold text-3xl text-gray-900 -mt-6 mb-3">Page not found</h1>
        <p className="text-gray-500 mb-8">The page you're looking for doesn't exist or has been moved.</p>
        <div className="flex flex-wrap gap-3 justify-center mb-8">
          <Link to="/" className="btn-primary">Go Home</Link>
          <button onClick={() => navigate(-1)} className="btn-secondary">Go Back</button>
          <Link to="/search" className="btn-secondary">Browse All Products</Link>
        </div>
        <div>
          <p className="text-sm text-gray-500 mb-3">Or browse categories:</p>
          <div className="flex flex-wrap justify-center gap-2">
            {CATEGORIES.slice(0,6).map(c=>(
              <Link key={c.id} to={`/category/${c.id}`} className="flex items-center gap-1 text-xs px-3 py-1.5 bg-white rounded-full border border-gray-200 hover:border-brand-300 transition text-gray-600 hover:text-brand-600">
                {c.icon} {c.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
