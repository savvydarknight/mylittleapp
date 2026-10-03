import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, Heart, Eye } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import StarRating from "./StarRating";
import { formatPrice, productPath, getStockStatus, getDiscount, getOriginalPrice, getReviewCount, cn } from "../../utils";

const FALLBACK = "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400&q=70&fit=crop";

export default function ProductCard({ product, viewMode = "grid", className }) {
  const { add } = useCart();
  const { toggleWishlist, isWishlisted } = useAuth();
  const navigate = useNavigate();
  const [adding, setAdding] = useState(false);
  const [imgErr, setImgErr] = useState(false);

  const discount     = getDiscount(product);
  const originalPrice = getOriginalPrice(product);
  const reviewCount  = getReviewCount(product);
  const stock        = getStockStatus(product.stock);
  const wishlisted   = isWishlisted(product.id);
  const imgSrc       = imgErr ? FALLBACK : product.images?.[0];

  const handleAdd = (e) => {
    e.preventDefault(); e.stopPropagation();
    setAdding(true);
    add({
      id: product.id, title: product.title, price: product.price,
      originalPrice, img: product.images?.[0],
      slug: product.slug, brand: product.brand,
    }, false);
    setTimeout(() => setAdding(false), 1500);
  };

  const handleWishlist = (e) => {
    e.preventDefault(); e.stopPropagation();
    toggleWishlist(product.id);
  };

  if (viewMode === "list") {
    return (
      <Link to={productPath(product)}
        className={cn("card group flex gap-4 p-4 rounded-none shadow-none hover:shadow-none transition-colors", className)}>
        <div className="shrink-0 w-28 h-28 sm:w-36 sm:h-36 rounded-none overflow-hidden bg-white border border-gray-100 flex items-center justify-center">
          <img src={imgSrc} alt={product.title} onError={() => setImgErr(true)}
            className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-500"
            loading="lazy"/>
        </div>
        <div className="flex-1 min-w-0 flex flex-col gap-1">
          <p className="text-xs text-gray-400 font-medium">{product.brand}</p>
          <h3 className="font-semibold text-gray-900 leading-snug line-clamp-2 group-hover:text-brand-600 transition">{product.title}</h3>
          <StarRating rating={product.rating} reviews={reviewCount} size={13}/>
          <div className="flex items-center gap-2 mt-auto pt-2 flex-wrap">
            <span className="font-bold text-xl text-gray-900">{formatPrice(product.price)}</span>
            {originalPrice && <span className="text-sm text-gray-400 line-through">{formatPrice(originalPrice)}</span>}
            {discount > 0 && <span className="badge-red text-xs font-bold px-1.5 py-0.5">-{discount}%</span>}
            <p className={cn("text-xs font-medium", stock.color)}>{stock.label}</p>
          </div>
        </div>
        <div className="shrink-0 flex flex-col gap-2">
          <button onClick={handleAdd} disabled={stock.label === "Out of stock"}
            className={cn("flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition",
              adding ? "bg-green-500 text-white" : "bg-amber-400 hover:bg-amber-500 text-gray-900",
              stock.label === "Out of stock" && "opacity-40 cursor-not-allowed")}>
            {adding ? "Added ✓" : <><ShoppingCart size={14}/> Add</>}
          </button>
          <button onClick={handleWishlist}
            className={cn("p-2 rounded-xl border transition",
              wishlisted ? "border-red-200 bg-red-50 text-red-500" : "border-gray-200 hover:border-red-200 text-gray-400 hover:text-red-500")}>
            <Heart size={15} className={wishlisted ? "fill-red-500" : ""}/>
          </button>
        </div>
      </Link>
    );
  }

  return (
    <Link to={productPath(product)}
      className={cn("card group flex flex-col overflow-hidden rounded-none shadow-none hover:shadow-none transition-colors duration-200", className)}>

      {/* Image */}
      <div className="relative overflow-hidden bg-white" style={{ aspectRatio: "1/1" }}>
        <img
          src={imgSrc}
          alt={product.title}
          onError={() => setImgErr(true)}
          className="w-full h-full object-contain p-3 sm:p-4 group-hover:scale-[1.06] transition-transform duration-500"
          loading="lazy"
        />

        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {discount > 0 && (
            <span className="text-[10px] sm:text-xs font-bold text-white bg-red-500 px-1.5 py-0.5 rounded-md leading-tight">
              -{discount}%
            </span>
          )}
          {product.badge && (
            <span className="text-[10px] sm:text-xs font-semibold text-brand-700 bg-brand-50 border border-brand-200 px-1.5 py-0.5 rounded-md leading-tight">
              {product.badge}
            </span>
          )}
        </div>

        {stock.label === "Out of stock" && (
          <div className="absolute inset-0 bg-white/70 flex items-center justify-center">
            <span className="text-xs font-bold text-gray-500 bg-white px-3 py-1 rounded-full">
              Out of Stock
            </span>
          </div>
        )}

        <div className="absolute top-2 right-2 flex flex-col gap-1.5 opacity-0 group-hover:opacity-100 transition-all duration-200">
          <button onClick={handleWishlist} aria-label="Wishlist"
            className={cn("w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition",
              wishlisted ? "bg-red-500 text-white" : "bg-white text-gray-400 hover:text-red-500")}>
            <Heart size={13} className={wishlisted ? "fill-white" : ""}/>
          </button>
          <button onClick={(e) => { e.preventDefault(); navigate(productPath(product)); }} aria-label="Quick view"
            className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white flex items-center justify-center text-gray-400 hover:text-brand-600 transition">
            <Eye size={13}/>
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-col flex-1 p-2.5 sm:p-3 gap-1">
        <p className="text-[10px] sm:text-xs text-gray-400 font-medium leading-none">{product.brand}</p>
        <h3 className="text-xs sm:text-sm text-gray-800 font-medium leading-snug line-clamp-2 flex-1">
          {product.title}
        </h3>
        <StarRating rating={product.rating} reviews={reviewCount} size={10}/>
        <div className="flex items-center gap-1.5 flex-wrap mt-0.5">
          <span className="font-bold text-gray-900 text-sm sm:text-base">{formatPrice(product.price)}</span>
          {originalPrice && (
            <span className="text-[10px] sm:text-xs text-gray-400 line-through">{formatPrice(originalPrice)}</span>
          )}
        </div>
        <p className={cn("text-[10px] sm:text-xs font-medium leading-none", stock.color)}>{stock.label}</p>
        <button
          onClick={handleAdd}
          disabled={stock.label === "Out of stock"}
          className={cn(
            "mt-1.5 w-full py-2 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-1 transition-all",
            adding ? "bg-green-500 text-white" : "bg-amber-400 hover:bg-amber-500 text-gray-900",
            stock.label === "Out of stock" && "opacity-40 cursor-not-allowed"
          )}>
          {adding ? "Added" : <><ShoppingCart size={13}/> Add to Cart</>}
        </button>
      </div>
    </Link>
  );
}
