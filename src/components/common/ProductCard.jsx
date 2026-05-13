import { useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, Heart, Eye, Zap } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import StarRating from "./StarRating";
import { formatPrice, productPath, getStockStatus, getDiscount, cn } from "../../utils";

export default function ProductCard({ product, viewMode = "grid", className }) {
  const { add } = useCart();
  const { toggleWishlist, isWishlisted } = useAuth();
  const [adding, setAdding] = useState(false);
  const [imgError, setImgError] = useState(false);

  const discount = getDiscount(product);
  const stock = getStockStatus(product.stock);
  const wishlisted = isWishlisted(product.id);

  const handleAdd = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    setAdding(true);
    add({
      id: product.id,
      title: product.title,
      price: product.price,
      originalPrice: product.originalPrice,
      img: product.images?.[0],
      slug: product.slug,
      brand: product.brand,
    });
    setTimeout(() => setAdding(false), 1500);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  if (viewMode === "list") return <ListCard product={product} discount={discount} stock={stock} wishlisted={wishlisted} handleAdd={handleAdd} handleWishlist={handleWishlist} adding={adding} imgError={imgError} setImgError={setImgError} />;

  return (
    <Link to={productPath(product)}
      className={cn("card group flex flex-col overflow-hidden hover:-translate-y-0.5 transition-all duration-200", className)}>
      {/* Image */}
      <div className="relative bg-gray-50 overflow-hidden" style={{ aspectRatio: "4/3" }}>
        <img
          src={imgError ? "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=400&q=60" : product.images?.[0]}
          alt={product.title}
          onError={() => setImgError(true)}
          className="w-full h-full object-contain p-3 group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {discount > 0 && <span className="badge-red text-xs font-bold px-2 py-0.5">-{discount}%</span>}
          {product.badge && <span className="badge-blue text-xs px-2 py-0.5">{product.badge}</span>}
        </div>
        {stock.label === "Out of stock" && (
          <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
            <span className="badge-red text-sm px-3 py-1 font-semibold">Out of Stock</span>
          </div>
        )}
        {/* Hover actions */}
        <div className="absolute top-2 right-2 flex flex-col gap-1.5 opacity-0 group-hover:opacity-100 transition-all duration-200 translate-x-2 group-hover:translate-x-0">
          <button onClick={handleWishlist} aria-label="Wishlist"
            className={cn("w-8 h-8 rounded-full shadow-md flex items-center justify-center transition",
              wishlisted ? "bg-red-500 text-white" : "bg-white text-gray-500 hover:text-red-500")}>
            <Heart size={14} className={wishlisted ? "fill-white" : ""} />
          </button>
          <Link to={productPath(product)} aria-label="Quick view"
            className="w-8 h-8 rounded-full bg-white shadow-md flex items-center justify-center text-gray-500 hover:text-brand-600 transition">
            <Eye size={14} />
          </Link>
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-col flex-1 p-3 gap-1.5">
        <p className="text-xs text-gray-400 font-medium">{product.brand}</p>
        <h3 className="text-sm text-gray-800 font-medium leading-snug line-clamp-2 flex-1">{product.title}</h3>
        <StarRating rating={product.rating} reviews={product.reviewCount} size={11} />
        <div className="flex items-center gap-2 mt-0.5 flex-wrap">
          <span className="font-bold text-gray-900 text-base">{formatPrice(product.price)}</span>
          {product.originalPrice && (
            <span className="text-xs text-gray-400 line-through">{formatPrice(product.originalPrice)}</span>
          )}
        </div>
        <p className={cn("text-xs font-medium", stock.color)}>{stock.label}</p>
        <button onClick={handleAdd} disabled={stock.label === "Out of stock"}
          className={cn("mt-1 w-full py-2 rounded-xl text-sm font-semibold flex items-center justify-center gap-1.5 transition-all",
            adding ? "bg-green-500 text-white" : "bg-amber-400 hover:bg-amber-500 text-gray-900",
            stock.label === "Out of stock" && "opacity-40 cursor-not-allowed")}>
          {adding ? <><span>✓</span> Added!</> : <><ShoppingCart size={14} /> Add to Cart</>}
        </button>
      </div>
    </Link>
  );
}

function ListCard({ product, discount, stock, wishlisted, handleAdd, handleWishlist, adding, imgError, setImgError }) {
  return (
    <Link to={productPath(product)} className="card group flex gap-4 p-4 hover:shadow-lg transition-all">
      <div className="relative bg-gray-50 rounded-xl overflow-hidden shrink-0 w-32 h-32 sm:w-44 sm:h-44">
        <img src={imgError ? "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=400&q=60" : product.images?.[0]}
          alt={product.title} onError={() => setImgError(true)}
          className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-500" loading="lazy" />
        {discount > 0 && <span className="absolute top-2 left-2 badge-red text-xs font-bold px-1.5 py-0.5">-{discount}%</span>}
      </div>
      <div className="flex-1 min-w-0 flex flex-col gap-1">
        <p className="text-xs text-gray-400 font-medium">{product.brand}</p>
        <h3 className="font-semibold text-gray-900 leading-snug line-clamp-2">{product.title}</h3>
        <StarRating rating={product.rating} reviews={product.reviewCount} size={13} />
        <p className="text-sm text-gray-500 line-clamp-2 mt-1 hidden sm:block">{product.description}</p>
        <div className="flex items-end gap-4 mt-auto pt-2 flex-wrap">
          <div>
            <span className="font-bold text-xl text-gray-900">{formatPrice(product.price)}</span>
            {product.originalPrice && <span className="text-sm text-gray-400 line-through ml-2">{formatPrice(product.originalPrice)}</span>}
          </div>
          <p className={cn("text-xs font-medium", stock.color)}>{stock.label}</p>
          <div className="flex items-center gap-2 ml-auto">
            <button onClick={handleWishlist}
              className={cn("p-2 rounded-xl border transition", wishlisted ? "border-red-300 bg-red-50 text-red-500" : "border-gray-200 hover:border-red-300 text-gray-400 hover:text-red-500")}>
              <Heart size={16} className={wishlisted ? "fill-red-500" : ""} />
            </button>
            <button onClick={handleAdd} disabled={stock.label === "Out of stock"}
              className={cn("flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition",
                adding ? "bg-green-500 text-white" : "bg-amber-400 hover:bg-amber-500 text-gray-900",
                stock.label === "Out of stock" && "opacity-40 cursor-not-allowed")}>
              {adding ? "Added! ✓" : <><ShoppingCart size={14} /> Add to Cart</>}
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
