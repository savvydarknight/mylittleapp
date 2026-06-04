import { useState, useEffect, useRef, useCallback } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  ShoppingCart, Heart, Share2, ChevronRight, ChevronLeft,
  Minus, Plus, Shield, Truck, RotateCcw, Check,
  ZoomIn, X, Package
} from "lucide-react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import ProductRow from "../components/home/ProductRow";
import StarRating from "../components/common/StarRating";
import Shimmer from "../components/common/Shimmer";
import { useProduct, useRelated } from "../hooks/useProducts";
import { formatPrice, getStockStatus, getDiscount, shareProduct, addRecentlyViewed, cn } from "../utils";

export default function Product() {
  const { slug } = useParams();
  const { add } = useCart();
  const { toggleWishlist, isWishlisted } = useAuth();
  const navigate = useNavigate();

  const { product, loading } = useProduct(slug);
  const related = useRelated(product, 10);

  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState("overview");
  const [adding, setAdding] = useState(false);
  const [lightbox, setLightbox] = useState(false);

  useEffect(() => {
    if (product) {
      addRecentlyViewed(product.id);
      setActiveImg(0); setQty(1); setTab("overview");
      window.scrollTo({ top: 0 });
    }
  }, [slug]);

  if (loading) return <ProductSkeleton />;
  if (!product) return <NotFound />;

  const images = product.images || [];
  const stock = getStockStatus(product.stock);
  const discount = getDiscount(product);
  const wishlisted = isWishlisted(product.id);

  const handleAdd = () => {
    setAdding(true);
    add({
      id: product.id, title: product.title, price: product.price,
      originalPrice: product.original_price, img: images[0],
      slug: product.slug, brand: product.brand, qty,
    });
    setTimeout(() => setAdding(false), 2000);
  };

  const handleBuyNow = () => {
    add({
      id: product.id, title: product.title, price: product.price,
      originalPrice: product.original_price, img: images[0],
      slug: product.slug, brand: product.brand, qty,
    });
    navigate("/checkout");
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container-x py-3 md:py-5">

        {/* Breadcrumbs */}
        <nav className="flex items-center gap-1.5 text-xs text-gray-400 mb-3 flex-wrap" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-brand-600 transition">Home</Link>
          <ChevronRight size={11} className="text-gray-300 shrink-0"/>
          <Link to={`/category/${product.category}`} className="hover:text-brand-600 transition capitalize">{product.category}</Link>
          <ChevronRight size={11} className="text-gray-300 shrink-0"/>
          <span className="text-gray-600 line-clamp-1 max-w-[200px] sm:max-w-xs">{product.title}</span>
        </nav>

        {/* Main card */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="grid lg:grid-cols-[480px_1fr] xl:grid-cols-[520px_1fr]">

            {/* Image gallery */}
            <div className="p-4 sm:p-5 lg:border-r border-gray-100">
              <ImageGallery
                images={images}
                title={product.title}
                discount={discount}
                badge={product.badge}
                activeImg={activeImg}
                setActiveImg={setActiveImg}
                onZoom={() => setLightbox(true)}
              />
              <div className="flex gap-2 mt-4">
                <button onClick={() => toggleWishlist(product.id)}
                  className={cn("flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border text-sm font-medium transition",
                    wishlisted ? "border-red-200 bg-red-50 text-red-600" : "border-gray-200 hover:bg-gray-50 text-gray-600")}>
                  <Heart size={15} className={wishlisted ? "fill-red-500 text-red-500" : ""}/>
                  {wishlisted ? "Saved" : "Save"}
                </button>
                <button onClick={() => shareProduct(product)}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-gray-200 hover:bg-gray-50 text-sm font-medium text-gray-600 transition">
                  <Share2 size={15}/> Share
                </button>
              </div>
            </div>

            {/* Details */}
            <div className="p-4 sm:p-6 flex flex-col gap-3 border-t lg:border-t-0">
              <div>
                <span className="text-xs font-bold text-brand-600 uppercase tracking-widest">{product.brand}</span>
                <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 leading-snug mt-1">{product.title}</h1>
              </div>

              <div className="flex items-center gap-3 flex-wrap">
                <StarRating rating={product.rating} reviews={product.review_count} size={14}/>
                <span className="text-gray-300">|</span>
                <span className="text-xs text-gray-500">SKU: {product.id.toUpperCase()}</span>
                {product.stock > 0 && product.stock <= 10 && (
                  <span className="badge badge-red text-xs animate-pulse">Only {product.stock} left!</span>
                )}
              </div>

              {/* Price box */}
              <div className="bg-gray-50 rounded-xl p-3 sm:p-4">
                <div className="flex items-baseline gap-3 flex-wrap">
                  <span className="font-black text-3xl text-gray-900">{formatPrice(product.price)}</span>
                  {product.original_price && (
                    <>
                      <span className="text-base text-gray-400 line-through">{formatPrice(product.original_price)}</span>
                      <span className="badge-red font-bold text-sm px-2 py-0.5">-{discount}%</span>
                    </>
                  )}
                </div>
                {product.original_price && (
                  <p className="text-xs text-green-600 font-medium mt-1 flex items-center gap-1">
                    <Check size={11}/> You save {formatPrice(product.original_price - product.price)}
                  </p>
                )}
              </div>

              {/* Stock / warranty */}
              <div className={cn("flex items-center justify-between text-sm font-semibold px-3 py-2 rounded-xl", stock.bg)}>
                <span className={cn("flex items-center gap-1.5", stock.color)}>
                  <Package size={14}/> {stock.label}
                </span>
                {product.warranty && <span className="text-xs text-gray-500 font-normal">{product.warranty}</span>}
              </div>

              {/* Qty + CTA */}
              <div className="space-y-2.5">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-gray-700">Qty:</span>
                  <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                    <button onClick={() => setQty(q => Math.max(1, q - 1))} disabled={qty <= 1}
                      className="w-9 h-9 flex items-center justify-center hover:bg-gray-100 disabled:opacity-40 transition">
                      <Minus size={14}/>
                    </button>
                    <span className="w-12 text-center text-sm font-bold border-x border-gray-200 h-9 flex items-center justify-center">{qty}</span>
                    <button onClick={() => setQty(q => q + 1)}
                      className="w-9 h-9 flex items-center justify-center hover:bg-gray-100 transition">
                      <Plus size={14}/>
                    </button>
                  </div>
                  {qty > 1 && <span className="text-sm text-gray-500">= {formatPrice(product.price * qty)}</span>}
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <button onClick={handleAdd} disabled={stock.label === "Out of stock"}
                    className={cn("btn-accent justify-center py-3 text-sm font-bold disabled:opacity-40",
                      adding && "bg-green-500 !text-white")}>
                    {adding ? <><Check size={16}/> Added!</> : <><ShoppingCart size={16}/> Add to Cart</>}
                  </button>
                  <button onClick={handleBuyNow} disabled={stock.label === "Out of stock"}
                    className="btn-primary justify-center py-3 text-sm font-bold disabled:opacity-40">
                    Buy Now
                  </button>
                </div>
              </div>

              {/* Trust badges */}
              <div className="grid grid-cols-3 gap-2">
                {[
                  { icon:<Truck size={14}/>,     text:"Free Shipping", sub:"Orders $50+" },
                  { icon:<RotateCcw size={14}/>,  text:"30-Day Return",  sub:"Easy returns" },
                  { icon:<Shield size={14}/>,     text:"Authentic",      sub:"Verified seller" },
                ].map(({ icon, text, sub }) => (
                  <div key={text} className="flex flex-col items-center gap-1 text-center p-2.5 bg-gray-50 rounded-xl">
                    <span className="text-brand-600">{icon}</span>
                    <span className="text-xs font-semibold text-gray-800 leading-tight">{text}</span>
                    <span className="text-[10px] text-gray-500 leading-tight">{sub}</span>
                  </div>
                ))}
              </div>

              {/* Key features */}
              {product.features?.length > 0 && (
                <div className="pt-1">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-2">Key Features</p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                    {product.features.map(f => (
                      <li key={f} className="flex items-center gap-2 text-sm text-gray-700">
                        <Check size={13} className="text-green-500 shrink-0"/> {f}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Tabs */}
          <div className="border-t border-gray-100">
            <div className="flex border-b border-gray-100 px-4 sm:px-6 overflow-x-auto no-scrollbar gap-1">
              {["overview", "specs", "in-the-box", "reviews"].map(t => (
                <button key={t} onClick={() => setTab(t)}
                  className={cn("px-4 py-3.5 text-sm font-semibold whitespace-nowrap border-b-2 -mb-px transition",
                    tab === t ? "border-brand-600 text-brand-600" : "border-transparent text-gray-500 hover:text-gray-800")}>
                  {t === "in-the-box" ? "In the Box" : t.charAt(0).toUpperCase() + t.slice(1)}
                </button>
              ))}
            </div>
            <div className="p-4 sm:p-6 max-w-4xl">
              {tab === "overview" && <p className="text-sm text-gray-700 leading-relaxed">{product.description}</p>}
              {tab === "specs" && (
                product.specs && Object.keys(product.specs).length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <tbody>
                        {Object.entries(product.specs).map(([k, v]) => (
                          <tr key={k} className="border-b border-gray-100 last:border-0">
                            <td className="py-2.5 pr-6 font-semibold text-gray-500 whitespace-nowrap w-2/5 capitalize text-xs">{k.replace(/_/g, " ")}</td>
                            <td className="py-2.5 text-gray-900">{v}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : <p className="text-sm text-gray-500">Specifications not available.</p>
              )}
              {tab === "in-the-box" && (
                <ul className="space-y-2.5 max-w-md">
                  {(product.in_box || [product.title, "Documentation"]).map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-gray-700">
                      <div className="w-6 h-6 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center text-xs font-bold shrink-0">{i + 1}</div>
                      {item}
                    </li>
                  ))}
                </ul>
              )}
              {tab === "reviews" && <ReviewsSection product={product}/>}
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-8">
            <ProductRow title="You May Also Like" products={related} viewAllLink={`/category/${product.category}`}/>
          </div>
        )}
      </div>

      {lightbox && (
        <Lightbox images={images} startIdx={activeImg} onClose={() => setLightbox(false)}/>
      )}
    </div>
  );
}

/* ── Product Skeleton ─────────────────────────────────────────────────────── */
function ProductSkeleton() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container-x py-5">
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="grid lg:grid-cols-[480px_1fr]">
            <div className="p-5">
              <Shimmer className="w-full h-80 rounded-2xl"/>
              <div className="flex gap-2 mt-3">
                {Array.from({length:4}).map((_,i)=><Shimmer key={i} className="w-16 h-16 rounded-xl"/>)}
              </div>
            </div>
            <div className="p-6 space-y-4">
              <Shimmer className="h-4 w-24"/>
              <Shimmer className="h-8 w-3/4"/>
              <Shimmer className="h-4 w-40"/>
              <Shimmer className="h-16 w-full rounded-xl"/>
              <Shimmer className="h-10 w-full rounded-xl"/>
              <div className="grid grid-cols-2 gap-3">
                <Shimmer className="h-12 rounded-xl"/>
                <Shimmer className="h-12 rounded-xl"/>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Image Gallery ────────────────────────────────────────────────────────── */
function ImageGallery({ images, title, discount, badge, activeImg, setActiveImg, onZoom }) {
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);

  const prev = () => setActiveImg(i => (i - 1 + images.length) % images.length);
  const next = () => setActiveImg(i => (i + 1) % images.length);

  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };
  const onTouchEnd = (e) => {
    const dx = touchStartX.current - e.changedTouches[0].clientX;
    const dy = Math.abs(touchStartY.current - e.changedTouches[0].clientY);
    if (Math.abs(dx) > 40 && Math.abs(dx) > dy) { dx > 0 ? next() : prev(); }
  };

  return (
    <div>
      <div
        className="relative bg-gray-50 rounded-2xl overflow-hidden cursor-zoom-in group select-none"
        style={{ aspectRatio:"1/1", maxHeight:460 }}
        onClick={onZoom}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <img
          key={activeImg}
          src={images[activeImg]}
          alt={title}
          className="w-full h-full object-contain p-4 transition-opacity duration-200"
          loading="eager"
          draggable={false}
        />
        {discount > 0 && <span className="absolute top-2 left-2 badge-red font-bold px-2 py-0.5 text-xs">-{discount}%</span>}
        {badge && <span className="absolute top-2 right-2 badge badge-blue px-2 py-0.5 text-xs">{badge}</span>}

        <div className="absolute bottom-2 right-2 bg-white/80 backdrop-blur-sm p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition shadow-sm pointer-events-none">
          <ZoomIn size={14} className="text-gray-600"/>
        </div>

        {images.length > 1 && (
          <>
            <button onClick={e=>{e.stopPropagation();prev();}} aria-label="Previous"
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-md sm:opacity-0 sm:group-hover:opacity-100 transition active:scale-95">
              <ChevronLeft size={16} className="text-gray-700"/>
            </button>
            <button onClick={e=>{e.stopPropagation();next();}} aria-label="Next"
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-md sm:opacity-0 sm:group-hover:opacity-100 transition active:scale-95">
              <ChevronRight size={16} className="text-gray-700"/>
            </button>
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1 sm:hidden">
              {images.map((_,i)=>(
                <div key={i} className={cn("rounded-full transition-all duration-300",
                  i===activeImg?"bg-brand-600 w-4 h-1.5":"bg-gray-400/60 w-1.5 h-1.5")}/>
              ))}
            </div>
          </>
        )}
      </div>

      {images.length > 1 && (
        <div className="flex gap-2 mt-2.5 overflow-x-auto no-scrollbar pb-0.5">
          {images.map((img,i)=>(
            <button key={i} onClick={()=>setActiveImg(i)}
              className={cn("shrink-0 w-14 h-14 sm:w-16 sm:h-16 rounded-xl border-2 overflow-hidden transition",
                i===activeImg ? "border-brand-500 shadow-md" : "border-gray-100 hover:border-gray-300")}>
              <img src={img} alt={`view ${i+1}`} className="w-full h-full object-contain p-1" loading="lazy"/>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ── Lightbox ─────────────────────────────────────────────────────────────── */
function Lightbox({ images, startIdx, onClose }) {
  const [idx, setIdx] = useState(startIdx);
  const [scale, setScale] = useState(1);
  const [pos, setPos] = useState({ x:0, y:0 });
  const [isDragging, setIsDragging] = useState(false);
  const imgRef = useRef(null);
  const dragStart = useRef({ x:0, y:0, px:0, py:0 });
  const touchStart = useRef({ x:0, dist:0 });

  const prev = useCallback((e) => { e?.stopPropagation(); resetZoom(); setIdx(i=>(i-1+images.length)%images.length); }, [images.length]);
  const next = useCallback((e) => { e?.stopPropagation(); resetZoom(); setIdx(i=>(i+1)%images.length); }, [images.length]);
  const resetZoom = () => { setScale(1); setPos({x:0,y:0}); };

  useEffect(() => {
    const fn = (e) => {
      if(e.key==="ArrowRight") next();
      if(e.key==="ArrowLeft") prev();
      if(e.key==="Escape") onClose();
      if(e.key==="+"||e.key==="=") setScale(s=>Math.min(s*1.3,5));
      if(e.key==="-") setScale(s=>Math.max(s/1.3,1));
    };
    window.addEventListener("keydown",fn);
    return ()=>window.removeEventListener("keydown",fn);
  }, [next, prev, onClose]);

  const handleDoubleClick = (e) => {
    if(scale>1) { resetZoom(); return; }
    const rect = imgRef.current?.getBoundingClientRect();
    if(!rect) return;
    const ox = e.clientX - rect.left - rect.width/2;
    const oy = e.clientY - rect.top - rect.height/2;
    setScale(2.5);
    setPos({ x:-ox*1.5, y:-oy*1.5 });
  };

  const onMouseDown = (e) => {
    if(scale<=1) return;
    setIsDragging(true);
    dragStart.current = { x:e.clientX, y:e.clientY, px:pos.x, py:pos.y };
  };
  const onMouseMove = (e) => {
    if(!isDragging) return;
    setPos({ x:dragStart.current.px+(e.clientX-dragStart.current.x), y:dragStart.current.py+(e.clientY-dragStart.current.y) });
  };
  const onMouseUp = () => setIsDragging(false);

  const onWheel = (e) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 1.15 : 0.88;
    setScale(s => { const ns=Math.min(Math.max(s*delta,1),5); if(ns<=1) setPos({x:0,y:0}); return ns; });
  };

  const onTouchStart = (e) => {
    if(e.touches.length===1) touchStart.current = { x:e.touches[0].clientX, dist:0 };
    if(e.touches.length===2) {
      const dx=e.touches[0].clientX-e.touches[1].clientX;
      const dy=e.touches[0].clientY-e.touches[1].clientY;
      touchStart.current.dist = Math.sqrt(dx*dx+dy*dy);
    }
  };
  const onTouchEnd = (e) => {
    if(e.changedTouches.length===1 && scale<=1) {
      const dx=touchStart.current.x-e.changedTouches[0].clientX;
      if(Math.abs(dx)>40) dx>0?next():prev();
    }
  };
  const onTouchMove = (e) => {
    if(e.touches.length===2 && touchStart.current.dist>0) {
      e.preventDefault();
      const dx=e.touches[0].clientX-e.touches[1].clientX;
      const dy=e.touches[0].clientY-e.touches[1].clientY;
      const newDist=Math.sqrt(dx*dx+dy*dy);
      const ratio=newDist/touchStart.current.dist;
      setScale(s=>Math.min(Math.max(s*ratio,1),5));
      touchStart.current.dist=newDist;
    }
  };

  return (
    <div className="fixed inset-0 bg-black/95 z-[200] flex items-center justify-center"
      onClick={()=>{if(!isDragging)resetZoom()}}>
      <button onClick={onClose} className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 p-2.5 rounded-full transition text-white z-10">
        <X size={20}/>
      </button>
      <div className="absolute top-4 left-4 flex items-center gap-3 z-10">
        <span className="bg-white/10 text-white text-xs font-medium px-3 py-1.5 rounded-full">{idx+1} / {images.length}</span>
        {scale>1 && (
          <button onClick={e=>{e.stopPropagation();resetZoom();}} className="bg-white/10 hover:bg-white/20 text-white text-xs px-3 py-1.5 rounded-full transition">
            Reset zoom
          </button>
        )}
      </div>
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-black/50 backdrop-blur-sm px-4 py-2 rounded-full z-10">
        <button onClick={e=>{e.stopPropagation();setScale(s=>Math.max(s/1.3,1));if(scale/1.3<=1)setPos({x:0,y:0});}} className="text-white w-7 h-7 flex items-center justify-center hover:bg-white/20 rounded-full transition text-lg font-bold">−</button>
        <span className="text-white text-xs w-12 text-center">{Math.round(scale*100)}%</span>
        <button onClick={e=>{e.stopPropagation();setScale(s=>Math.min(s*1.3,5));}} className="text-white w-7 h-7 flex items-center justify-center hover:bg-white/20 rounded-full transition text-lg font-bold">+</button>
        <div className="w-px h-4 bg-white/20 mx-1"/>
        <span className="text-white/50 text-xs hidden sm:block">Scroll or pinch to zoom · Double-click to zoom in</span>
      </div>
      {images.length>1 && (
        <>
          <button onClick={prev} className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/25 p-3 rounded-full transition text-white z-10">
            <ChevronLeft size={24}/>
          </button>
          <button onClick={next} className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/25 p-3 rounded-full transition text-white z-10">
            <ChevronRight size={24}/>
          </button>
        </>
      )}
      <div
        className="w-full h-full flex items-center justify-center overflow-hidden"
        onClick={e=>e.stopPropagation()}
        onWheel={onWheel}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseUp}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        onTouchMove={onTouchMove}
        style={{ cursor: scale>1 ? (isDragging?"grabbing":"grab") : "zoom-in" }}
      >
        <img
          ref={imgRef}
          src={images[idx]}
          alt={`Image ${idx+1}`}
          onDoubleClick={handleDoubleClick}
          className="max-w-full max-h-full object-contain select-none transition-transform duration-150"
          style={{ transform:`scale(${scale}) translate(${pos.x/scale}px, ${pos.y/scale}px)`, willChange:"transform" }}
          draggable={false}
          loading="eager"
        />
      </div>
      {images.length>1 && (
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex gap-2 overflow-x-auto max-w-xs sm:max-w-sm no-scrollbar">
          {images.map((img,i)=>(
            <button key={i} onClick={e=>{e.stopPropagation();resetZoom();setIdx(i);}}
              className={cn("shrink-0 w-10 h-10 rounded-lg overflow-hidden border-2 transition",
                i===idx?"border-white":"border-white/30 hover:border-white/60")}>
              <img src={img} alt="" className="w-full h-full object-contain bg-gray-800 p-0.5"/>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ── Reviews Section ──────────────────────────────────────────────────────── */
function ReviewsSection({ product }) {
  const reviews = [
    { user:"James M.", rating:5, date:"2 days ago", text:`Absolutely love this ${product.brand} product. Build quality is exceptional and performance exceeded expectations. Highly recommend.`, verified:true },
    { user:"Sarah K.", rating:4, date:"1 week ago", text:"Great product overall. Setup was straightforward and it works exactly as described. Delivery was fast too.", verified:true },
    { user:"David L.", rating:5, date:"2 weeks ago", text:`Best purchase this year. The ${product.brand} quality is evident from the moment you unbox it. Fast, reliable, worth every penny.`, verified:true },
    { user:"Maria P.", rating:4, date:"3 weeks ago", text:"Very happy with this purchase. Excellent value for money. Features are comprehensive and it handles everything with ease.", verified:false },
  ];
  return (
    <div className="max-w-2xl">
      <div className="flex items-start gap-6 mb-6 p-4 bg-gray-50 rounded-2xl">
        <div className="text-center shrink-0">
          <p className="font-black text-5xl text-gray-900 leading-none">{product.rating}</p>
          <StarRating rating={product.rating} size={14} className="justify-center mt-1"/>
          <p className="text-xs text-gray-500 mt-1">{product.review_count?.toLocaleString()} reviews</p>
        </div>
        <div className="flex-1 space-y-1">
          {[5,4,3,2,1].map(s => {
            const pct = s===5?62:s===4?22:s===3?9:s===2?4:3;
            return (
              <div key={s} className="flex items-center gap-2 text-xs text-gray-500">
                <span className="w-2 text-right">{s}</span>
                <span className="text-amber-400 text-[10px]">★</span>
                <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-400 rounded-full" style={{width:`${pct}%`}}/>
                </div>
                <span className="w-6">{pct}%</span>
              </div>
            );
          })}
        </div>
      </div>
      <div className="space-y-3">
        {reviews.map((r,i)=>(
          <div key={i} className="border border-gray-100 rounded-2xl p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center font-bold text-sm shrink-0">{r.user[0]}</div>
                <div>
                  <p className="text-sm font-semibold text-gray-900 leading-tight">{r.user}</p>
                  {r.verified && <span className="text-[10px] text-green-600 font-medium flex items-center gap-0.5"><Check size={9}/>Verified</span>}
                </div>
              </div>
              <span className="text-xs text-gray-400">{r.date}</span>
            </div>
            <StarRating rating={r.rating} size={12} className="mb-2"/>
            <p className="text-sm text-gray-700 leading-relaxed">{r.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function NotFound() {
  return (
    <div className="container-x py-20 text-center">
      <p className="text-6xl mb-4">📦</p>
      <h2 className="font-bold text-2xl text-gray-900 mb-2">Product not found</h2>
      <p className="text-gray-500 mb-6">This product may have been removed or the link is incorrect.</p>
      <Link to="/" className="btn-primary">Back to Home</Link>
    </div>
  );
}
