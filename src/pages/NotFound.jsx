import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Home, Search, ArrowLeft, Zap } from "lucide-react";
import { getCategories } from "../lib/supabase-queries";

export default function NotFound() {
  const navigate = useNavigate();
  const [q, setQ]               = useState("");
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    getCategories().then(setCategories).catch(console.error);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (q.trim()) navigate(`/search?q=${encodeURIComponent(q.trim())}`);
  };

  return (
    <div className="bg-gray-50 min-h-screen flex items-center justify-center py-16 px-4">
      <div className="max-w-lg w-full text-center">

        {/* Illustration */}
        <div className="relative inline-block mb-6">
          <div className="text-[7rem] leading-none select-none">📦</div>
          <div className="absolute -top-2 -right-4 bg-red-500 text-white font-black text-lg w-10 h-10 rounded-full flex items-center justify-center shadow-lg">
            404
          </div>
        </div>

        <h1 className="font-display font-black text-3xl sm:text-4xl text-gray-900 mb-2">
          Page Not Found
        </h1>
        <p className="text-gray-500 mb-6 leading-relaxed">
          The page you're looking for doesn't exist, has been moved, or the link is incorrect.
        </p>

        {/* Search */}
        <form onSubmit={handleSearch} className="flex gap-2 max-w-sm mx-auto mb-8">
          <input
            value={q}
            onChange={e => setQ(e.target.value)}
            placeholder="Search for products…"
            className="input flex-1 text-sm"
          />
          <button type="submit" className="btn-primary px-4 shrink-0">
            <Search size={15}/>
          </button>
        </form>

        {/* Action buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          <button onClick={() => navigate(-1)}
            className="btn-secondary flex items-center gap-2 text-sm">
            <ArrowLeft size={14}/> Go Back
          </button>
          <Link to="/" className="btn-primary flex items-center gap-2 text-sm">
            <Home size={14}/> Home
          </Link>
          <Link to="/deals" className="btn-accent flex items-center gap-2 text-sm">
            <Zap size={14}/> Deals
          </Link>
        </div>

        {/* Categories */}
        {categories.length > 0 && (
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">
              Browse Categories
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {categories.map(c => (
                <Link
                  key={c.id}
                  to={`/category/${c.id}`}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-200 hover:border-brand-400 hover:bg-brand-50 rounded-xl text-xs font-medium text-gray-700 hover:text-brand-700 transition">
                  <span>{c.icon}</span>
                  {c.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
