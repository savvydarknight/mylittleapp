import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { useAuth } from "../context/AuthContext";
//import { ALL_PRODUCTS } from "../data/products";
import ProductCard from "../components/common/ProductCard";

export default function Wishlist() {
  const { wishlist, user } = useAuth();
  const items = ALL_PRODUCTS.filter(p => wishlist.includes(p.id));

  if (!user) return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <Heart size={64} className="text-gray-200 mx-auto mb-4"/>
        <h2 className="font-display font-bold text-2xl mb-2 text-gray-900">Sign in to view your wishlist</h2>
        <p className="text-gray-500 mb-6">Save your favourite products for later</p>
        <Link to="/sign-in" className="btn-primary">Sign In</Link>
      </div>
    </div>
  );

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container-x py-8">
        <div className="flex items-center gap-3 mb-6">
          <Heart size={24} className="text-red-500 fill-red-500"/>
          <h1 className="font-display font-bold text-2xl text-gray-900">My Wishlist</h1>
          <span className="badge badge-red">{items.length} items</span>
        </div>
        {items.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
            <Heart size={64} className="text-gray-200 mx-auto mb-4"/>
            <h2 className="font-semibold text-xl text-gray-800 mb-2">Your wishlist is empty</h2>
            <p className="text-gray-500 mb-6">Save items you love by clicking the heart icon</p>
            <Link to="/search" className="btn-primary">Browse Products</Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
            {items.map(p => <ProductCard key={p.id} product={p}/>)}
          </div>
        )}
      </div>
    </div>
  );
}
