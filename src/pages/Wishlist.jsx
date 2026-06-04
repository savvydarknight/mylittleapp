import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingCart, Trash2, ArrowRight } from "lucide-react";
import ProductCard from "../components/common/ProductCard";
import Shimmer from "../components/common/Shimmer";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { getProductsByIds } from "../lib/supabase-queries";

export default function Wishlist() {
  const { user, wishlist, toggleWishlist } = useAuth();
  const { add } = useCart();
  const [products, setProducts] = useState([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    if (!wishlist.length) { setProducts([]); setLoading(false); return; }
    setLoading(true);
    getProductsByIds(wishlist)
      .then(setProducts)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [wishlist]);

  const handleAddToCart = (product) => {
    add({
      id:            product.id,
      title:         product.title,
      price:         product.price,
      originalPrice: product.original_price,
      img:           product.images?.[0],
      slug:          product.slug,
      brand:         product.brand,
      qty:           1,
    });
  };

  const handleAddAllToCart = () => {
    products.forEach(p => handleAddToCart(p));
  };

  if (!user) {
    return (
      <div className="container-x py-20 text-center max-w-md mx-auto">
        <Heart size={56} className="mx-auto text-gray-200 mb-4"/>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Sign in to view your wishlist</h2>
        <p className="text-gray-500 mb-6">Save your favourite products and access them from any device.</p>
        <Link to="/sign-in" className="btn-primary">Sign In</Link>
        <p className="mt-4 text-sm text-gray-400">
          Don't have an account?{" "}
          <Link to="/sign-up" className="text-brand-600 hover:underline font-medium">Create one</Link>
        </p>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container-x py-5 pb-16">

        {/* Header */}
        <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
          <div>
            <h1 className="font-display font-black text-2xl text-gray-900 flex items-center gap-2">
              <Heart size={22} className="text-red-500 fill-red-500"/> My Wishlist
            </h1>
            {!loading && (
              <p className="text-sm text-gray-500 mt-0.5">
                {products.length} {products.length === 1 ? "item" : "items"} saved
              </p>
            )}
          </div>
          {products.length > 0 && (
            <button
              onClick={handleAddAllToCart}
              className="btn-primary text-sm flex items-center gap-2">
              <ShoppingCart size={15}/> Add All to Cart
            </button>
          )}
        </div>

        {/* Skeletons */}
        {loading && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden border border-gray-100">
                <Shimmer className="w-full h-44"/>
                <div className="p-3 space-y-2">
                  <Shimmer className="h-3 w-full"/>
                  <Shimmer className="h-3 w-3/4"/>
                  <Shimmer className="h-5 w-1/2"/>
                  <Shimmer className="h-8 w-full"/>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty */}
        {!loading && products.length === 0 && (
          <div className="text-center py-20">
            <Heart size={64} className="mx-auto text-gray-200 mb-4"/>
            <h2 className="text-xl font-bold text-gray-800 mb-2">Your wishlist is empty</h2>
            <p className="text-gray-500 mb-6 max-w-sm mx-auto">
              Browse our store and tap the heart icon on any product to save it here.
            </p>
            <Link to="/" className="btn-primary inline-flex items-center gap-2">
              Start Shopping <ArrowRight size={15}/>
            </Link>
          </div>
        )}

        {/* Grid */}
        {!loading && products.length > 0 && (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
              {products.map(p => (
                <div key={p.id} className="relative group">
                  <ProductCard product={p}/>
                  {/* Remove button overlay */}
                  <button
                    onClick={() => toggleWishlist(p.id)}
                    title="Remove from wishlist"
                    className="absolute top-2 left-2 z-10 bg-white/90 hover:bg-red-50 text-red-500 p-1.5 rounded-xl shadow-sm opacity-0 group-hover:opacity-100 transition">
                    <Trash2 size={13}/>
                  </button>
                </div>
              ))}
            </div>

            {/* Continue shopping */}
            <div className="text-center mt-10">
              <Link to="/" className="btn-secondary inline-flex items-center gap-2">
                Continue Shopping <ArrowRight size={15}/>
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
