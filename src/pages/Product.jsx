import { useState, useEffect, useLayoutEffect, useRef, useCallback } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  ShoppingCart, Heart, Share2, ChevronRight, ChevronLeft,
  Minus, Plus, Shield, Truck, RotateCcw, Check,
  ZoomIn, X, Package, Star, ArrowLeft
} from "lucide-react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import ProductRow from "../components/home/ProductRow";
import StarRating from "../components/common/StarRating";
import ProductPageSkeleton from "../components/skeletons/ProductPageSkeleton";
import ProductRowSkeleton from "../components/skeletons/ProductRowSkeleton";
import { useProduct, useRelated } from "../hooks/useProducts";
import { lockScroll, unlockScroll } from "../lib/scrollLock";
import { formatPrice, getStockStatus, getDiscount, shareProduct, addRecentlyViewed, cn } from "../utils";

export default function Product() {
  const { slug } = useParams();
  const { add } = useCart();
  const { toggleWishlist, isWishlisted } = useAuth();
  const navigate = useNavigate();

  const { product, loading } = useProduct(slug);
  const { related, loading: relatedLoading } = useRelated(product, 10);

  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [adding, setAdding] = useState(false);
  const [lightbox, setLightbox] = useState(false);

  useLayoutEffect(() => {
    document.documentElement.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    document.documentElement.style.scrollBehavior = "";
  }, [slug]);

  useEffect(() => {
    if (product) {
      addRecentlyViewed(product.id);
      setActiveImg(0); setQty(1);
    }
  }, [product?.id]);

  if (loading) return <ProductPageSkeleton />;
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

      {/* ── Mobile: floating back + action row ─────────────────────────── */}
      <div className="lg:hidden flex items-center justify-between px-3 pt-3 pb-1">
        <button onClick={() => navigate(-1)}
          className="flex items-center gap-1.5 text-sm text-gray-600 font-medium bg-white border border-gray-200 rounded-xl px-3 py-2 active:scale-95 transition">
          <ArrowLeft size={15}/> Back
        </button>
        <div className="flex items-center gap-2">
          <button onClick={() => toggleWishlist(product.id)}
            className={cn(
              "w-9 h-9 rounded-xl border flex items-center justify-center transition active:scale-95",
              wishlisted ? "bg-red-50 border-red-200 text-red-500" : "bg-white border-gray-200 text-gray-500"
            )}>
            <Heart size={17} className={wishlisted ? "fill-red-500" : ""}/>
          </button>
          <button onClick={() => shareProduct(product)}
            className="w-9 h-9 rounded-xl border border-gray-200 bg-white text-gray-500 flex items-center justify-center transition active:scale-95">
            <Share2 size={17}/>
          </button>
        </div>
      </div>

      {/* ── Breadcrumbs desktop only ─────────────────────────────────────── */}
      <div className="hidden lg:block container-x pt-4 pb-2">
        <nav className="flex items-center gap-1.5 text-xs text-gray-400" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-brand-600 transition">Home</Link>
          <ChevronRight size={11} className="text-gray-300 shrink-0"/>
          <Link to={`/category/${product.category}`} className="hover:text-brand-600 transition capitalize">{product.category}</Link>
          <ChevronRight size={11} className="text-gray-300 shrink-0"/>
          <span className="text-gray-600 line-clamp-1 max-w-xs">{product.title}</span>
        </nav>
      </div>

      <div className="container-x pb-8 lg:py-4">
        <div className="bg-white lg:rounded-2xl lg:shadow-sm">
          <div className="grid lg:grid-cols-[480px_1fr] xl:grid-cols-[520px_1fr] overflow-hidden lg:rounded-t-2xl">

            {/* ── Image gallery ───────────────────────────────────────────── */}
            <div className="lg:p-5 lg:border-r border-gray-100">
              <ImageGallery
                images={images}
                title={product.title}
                discount={discount}
                badge={product.badge}
                activeImg={activeImg}
                setActiveImg={setActiveImg}
                onZoom={() => setLightbox(true)}
              />

              {/* Desktop save/share — icon+text */}
              <div className="hidden lg:flex gap-2 mt-4">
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

            {/* ── Details ─────────────────────────────────────────────────── */}
            <div className="px-4 pb-4 pt-3 sm:px-6 sm:pb-6 flex flex-col gap-4 lg:border-t-0">

              {/* Brand + Title */}
              <div>
                <span className="text-xs font-bold text-brand-600 uppercase tracking-widest">{product.brand}</span>
                <h1 className="text-xl sm:text-2xl font-bold text-gray-900 leading-snug mt-1">{product.title}</h1>
              </div>

              {/* Rating + SKU */}
              <div className="flex items-center gap-2 flex-wrap">
                <StarRating rating={product.rating} reviews={product.review_count} size={14}/>
                <span className="text-gray-200">|</span>
                <span className="text-xs text-gray-400">SKU: <span className="font-mono">{product.id.slice(0,8).toUpperCase()}</span></span>
                {product.stock > 0 && product.stock <= 10 && (
                  <span className="ml-1 text-xs font-semibold text-red-600 bg-red-50 border border-red-100 rounded-full px-2 py-0.5 animate-pulse">
                    Only {product.stock} left!
                  </span>
                )}
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3 flex-wrap">
                <span className="font-black text-3xl text-gray-900">{formatPrice(product.price)}</span>
                {product.original_price && (
                  <>
                    <span className="text-base text-gray-400 line-through">{formatPrice(product.original_price)}</span>
                    <span className="text-xs font-bold text-white bg-red-500 px-2 py-0.5 rounded-md">-{discount}%</span>
                  </>
                )}
              </div>
              {product.original_price && (
                <p className="text-xs text-green-600 font-semibold -mt-2 flex items-center gap-1">
                  <Check size={12}/> You save {formatPrice(product.original_price - product.price)}
                </p>
              )}

              {/* Stock + Warranty */}
              <div className={cn("flex items-center justify-between text-sm font-semibold px-3 py-2.5 rounded-xl", stock.bg)}>
                <span className={cn("flex items-center gap-1.5", stock.color)}>
                  <Package size={14}/> {stock.label}
                </span>
                {product.warranty && <span className="text-xs text-gray-500 font-normal bg-white/60 px-2 py-0.5 rounded-lg">{product.warranty}</span>}
              </div>

              {/* Qty */}
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold text-gray-700">Qty:</span>
                <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden bg-gray-50">
                  <button onClick={() => setQty(q => Math.max(1, q - 1))} disabled={qty <= 1}
                    className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 disabled:opacity-30 transition active:scale-90">
                    <Minus size={14}/>
                  </button>
                  <span className="w-12 text-center text-sm font-bold border-x border-gray-200 h-10 flex items-center justify-center bg-white">{qty}</span>
                  <button onClick={() => setQty(q => q + 1)}
                    className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 transition active:scale-90">
                    <Plus size={14}/>
                  </button>
                </div>
                {qty > 1 && <span className="text-sm font-semibold text-gray-500">= {formatPrice(product.price * qty)}</span>}
              </div>

              {/* CTA buttons — desktop only; mobile uses sticky bottom bar */}
              <div className="hidden lg:grid grid-cols-2 gap-3">
                <button onClick={handleAdd} disabled={stock.label === "Out of stock"}
                  className={cn(
                    "flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-bold transition active:scale-95 disabled:opacity-40",
                    adding
                      ? "bg-green-500 text-white"
                      : "bg-amber-400 hover:bg-amber-500 text-gray-900"
                  )}>
                  {adding ? <><Check size={16}/> Added!</> : <><ShoppingCart size={16}/> Add to Cart</>}
                </button>
                <button onClick={handleBuyNow} disabled={stock.label === "Out of stock"}
                  className="flex items-center justify-center gap-2 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold transition active:scale-95 disabled:opacity-40">
                  Buy Now
                </button>
              </div>

              {/* Trust badges */}
              <div className="grid grid-cols-3 gap-2">
                {[
                  { icon: <Truck size={15}/>,      text: "Free Shipping",  sub: "Orders $50+" },
                  { icon: <RotateCcw size={15}/>,   text: "30-Day Return",  sub: "Easy returns" },
                  { icon: <Shield size={15}/>,      text: "Authentic",      sub: "Verified seller" },
                ].map(({ icon, text, sub }) => (
                  <div key={text} className="flex flex-col items-center gap-1 text-center p-2.5 bg-gray-50 rounded-xl border border-gray-100">
                    <span className="text-brand-600">{icon}</span>
                    <span className="text-[11px] font-semibold text-gray-800 leading-tight">{text}</span>
                    <span className="text-[10px] text-gray-500 leading-tight">{sub}</span>
                  </div>
                ))}
              </div>

              {/* Key features */}
              {product.features?.length > 0 && (
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Key Features</p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {product.features.map(f => (
                      <li key={f} className="flex items-start gap-2 text-sm text-gray-700">
                        <Check size={13} className="text-green-500 shrink-0 mt-0.5"/> {f}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* ── Tabs ──────────────────────────────────────────────────────── */}
          <StickyTabs product={product} />
        </div>

        {/* ── Related ─────────────────────────────────────────────────────── */}
        {relatedLoading && (
          <div className="mt-8">
            <ProductRowSkeleton/>
          </div>
        )}
        {!relatedLoading && related.length > 0 && (
          <div className="mt-8">
            <ProductRow title="You May Also Like" products={related} viewAllLink={`/category/${product.category}`}/>
          </div>
        )}
      </div>

      {/* ── Mobile sticky CTA bar ────────────────────────────────────────── */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-100 px-4 py-3 flex gap-3 shadow-[0_-4px_20px_rgba(0,0,0,0.06)]">
        <button onClick={handleAdd} disabled={stock.label === "Out of stock"}
          className={cn(
            "flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition active:scale-95 disabled:opacity-40",
            adding ? "bg-green-500 text-white" : "bg-amber-400 hover:bg-amber-500 text-gray-900"
          )}>
          {adding ? <><Check size={15}/> Added!</> : <><ShoppingCart size={15}/> Add to Cart</>}
        </button>
        <button onClick={handleBuyNow} disabled={stock.label === "Out of stock"}
          className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-brand-600 text-white text-sm font-bold transition active:scale-95 disabled:opacity-40">
          Buy Now
        </button>
      </div>

      {/* bottom padding so sticky bar doesn't cover content */}
      <div className="lg:hidden h-20"/>

      {lightbox && (
        <Lightbox images={images} startIdx={activeImg} onClose={() => setLightbox(false)}/>
      )}
    </div>
  );
}

/* ── Sticky Tabs with scroll-spy ──────────────────────────────────────────── */
function StickyTabs({ product }) {
  const TABS = [
    { id: "overview",   label: "Overview"   },
    { id: "specs",      label: "Specs"      },
    { id: "in-the-box", label: "In the Box" },
    { id: "reviews",    label: "Reviews"    },
  ];

  const [active, setActive] = useState("overview");
  const [stuck, setStuck]   = useState(false);
  const navRef       = useRef(null);
  const sentinelRef  = useRef(null);
  const sectionRefs  = useRef({});
  const tabRefs      = useRef({});
  const stripRef     = useRef(null);
  const isScrollingTo = useRef(false);

  // Measure the real sticky header height at runtime
  const getHeaderH = () => {
    const header = document.querySelector("header");
    return header ? header.getBoundingClientRect().height : 56;
  };

  // Sentinel: fires when the nav bar itself is about to go off-screen
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;
    const obs = new IntersectionObserver(
      ([e]) => setStuck(!e.isIntersecting),
      { threshold: 0 }
    );
    obs.observe(sentinel);
    return () => obs.disconnect();
  }, []);

  // Scroll-spy
  useEffect(() => {
    const observers = [];
    TABS.forEach(({ id }) => {
      const el = sectionRefs.current[id];
      if (!el) return;
      const obs = new IntersectionObserver(
        ([e]) => { if (e.isIntersecting && !isScrollingTo.current) setActive(id); },
        { threshold: 0, rootMargin: "0px 0px -75% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach(o => o.disconnect());
  }, []);

  // Keep active tab button centered in the strip — horizontal only, never the page
  useEffect(() => {
    const btn = tabRefs.current[active];
    const strip = stripRef.current;
    if (!btn || !strip) return;
    const target = btn.offsetLeft - (strip.clientWidth - btn.clientWidth) / 2;
    strip.scrollTo({ left: target, behavior: "smooth" });
  }, [active]);

  const scrollTo = (id) => {
    const el = sectionRefs.current[id];
    if (!el) return;
    isScrollingTo.current = true;
    setActive(id);
    const navH     = navRef.current ? navRef.current.getBoundingClientRect().height : 44;
    const headerH  = getHeaderH();
    const offset   = headerH + navH;
    const top      = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: "smooth" });
    setTimeout(() => { isScrollingTo.current = false; }, 900);
  };

  return (
    <div className="border-t border-gray-100">
      {/* Invisible sentinel — sits just above the nav so we can detect when it's stuck */}
      <div ref={sentinelRef} className="h-px -mt-px" aria-hidden="true"/>

      {/* Nav bar */}
      <div
        ref={navRef}
        style={{ top: getHeaderH() }}
        className={cn(
          "sticky z-40 bg-white transition-shadow duration-200",
          stuck ? "shadow-[0_2px_12px_rgba(0,0,0,0.07)] -mx-4 sm:-mx-6 lg:mx-0" : "border-b border-gray-100"
        )}
      >
        <div ref={stripRef} className={cn("flex overflow-x-auto no-scrollbar", stuck && "px-4 sm:px-6 lg:px-0")}>
          {TABS.map(({ id, label }) => (
            <button
              key={id}
              ref={el => tabRefs.current[id] = el}
              onClick={() => scrollTo(id)}
              className={cn(
                "relative px-5 py-3.5 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150",
                active === id ? "text-brand-600" : "text-gray-400 hover:text-gray-700"
              )}
            >
              {label}
              {/* Active underline — animated */}
              <span className={cn(
                "absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-brand-600 transition-all duration-250",
                active === id ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"
              )}/>
            </button>
          ))}
        </div>
      </div>

      {/* Sections — all rendered in DOM, no conditional hiding */}
      <div className="divide-y divide-gray-100">

        <section ref={el => sectionRefs.current["overview"] = el} id="overview" className="p-4 sm:p-6 max-w-4xl scroll-mt-[100px]">
          <p className="text-sm text-gray-700 leading-relaxed">{product.description}</p>
        </section>

        <section ref={el => sectionRefs.current["specs"] = el} id="specs" className="p-4 sm:p-6 max-w-4xl scroll-mt-[100px]">
          <h3 className="text-sm font-bold text-gray-800 mb-3">Specifications</h3>
          {product.specs && Object.keys(product.specs).length > 0 ? (
            <div className="overflow-x-auto -mx-1">
              <table className="w-full text-sm">
                <tbody>
                  {Object.entries(product.specs).map(([k, v], i) => (
                    <tr key={k} className={cn("border-b border-gray-100 last:border-0", i % 2 === 0 ? "bg-gray-50/60" : "")}>
                      <td className="py-2.5 px-3 font-semibold text-gray-500 whitespace-nowrap w-2/5 capitalize text-xs rounded-l-lg">{k.replace(/_/g, " ")}</td>
                      <td className="py-2.5 px-3 text-gray-900 text-sm rounded-r-lg">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : <p className="text-sm text-gray-500">Specifications not available.</p>}
        </section>

        <section ref={el => sectionRefs.current["in-the-box"] = el} id="in-the-box" className="p-4 sm:p-6 max-w-4xl scroll-mt-[100px]">
          <h3 className="text-sm font-bold text-gray-800 mb-3">In the Box</h3>
          <ul className="space-y-2.5 max-w-md">
            {(product.in_box || [product.title, "Documentation"]).map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-sm text-gray-700">
                <div className="w-6 h-6 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center text-xs font-bold shrink-0">{i + 1}</div>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section ref={el => sectionRefs.current["reviews"] = el} id="reviews" className="p-4 sm:p-6 max-w-4xl scroll-mt-[100px]">
          <h3 className="text-sm font-bold text-gray-800 mb-4">Customer Reviews</h3>
          <ReviewsSection product={product}/>
        </section>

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
      {/* Main image */}
      <div
        className="relative bg-white overflow-hidden select-none cursor-zoom-in group"
        style={{ aspectRatio: "1/1", touchAction: "pan-y" }}
        onClick={onZoom}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <img
          key={activeImg}
          src={images[activeImg]}
          alt={title}
          className="w-full h-full object-contain p-4 sm:p-6 transition-opacity duration-200"
          loading="eager"
          draggable={false}
        />

        {/* Badges */}
        {discount > 0 && (
          <span className="absolute top-3 left-3 text-[11px] font-bold text-white bg-red-500 px-2 py-0.5 rounded-md z-10">
            -{discount}%
          </span>
        )}
        {badge && (
          <span className="absolute top-3 right-3 text-[11px] font-semibold text-brand-700 bg-brand-50 border border-brand-200 px-2 py-0.5 rounded-md z-10">
            {badge}
          </span>
        )}

        {/* Zoom hint — desktop only */}
        <button
          onClick={e => { e.stopPropagation(); onZoom(); }}
          className="hidden sm:flex absolute bottom-3 right-3 bg-white/80 backdrop-blur-sm p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition shadow-sm hover:bg-white items-center gap-1 text-[10px] text-gray-500 font-medium z-10">
          <ZoomIn size={12}/> Zoom
        </button>

        {/* Nav arrows */}
        {images.length > 1 && (
          <>
            <button onClick={e => { e.stopPropagation(); prev(); }} aria-label="Previous"
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-1.5 rounded-full shadow-md sm:opacity-0 sm:group-hover:opacity-100 transition active:scale-90 z-10">
              <ChevronLeft size={15} className="text-gray-700"/>
            </button>
            <button onClick={e => { e.stopPropagation(); next(); }} aria-label="Next"
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-1.5 rounded-full shadow-md sm:opacity-0 sm:group-hover:opacity-100 transition active:scale-90 z-10">
              <ChevronRight size={15} className="text-gray-700"/>
            </button>
          </>
        )}

        {/* Dot indicators — mobile */}
        {images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 sm:hidden z-10">
            {images.map((_, i) => (
              <div key={i} className={cn(
                "rounded-full transition-all duration-300",
                i === activeImg ? "bg-brand-600 w-5 h-1.5" : "bg-gray-300 w-1.5 h-1.5"
              )}/>
            ))}
          </div>
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-2 mt-3 px-3 sm:px-0 overflow-x-auto no-scrollbar pb-0.5">
          {images.map((img, i) => (
            <button key={i} onClick={() => setActiveImg(i)}
              className={cn(
                "shrink-0 w-14 h-14 sm:w-16 sm:h-16 rounded-xl border-2 overflow-hidden transition bg-white",
                i === activeImg ? "border-brand-500 shadow-md" : "border-gray-100 hover:border-gray-300"
              )}>
              <img src={img} alt={`view ${i+1}`} className="w-full h-full object-contain p-1" loading="lazy"/>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ── Lightbox ─────────────────────────────────────────────────────────────── */
const MAX_SCALE = 5;
const CLICK_SCALE = 2.5;
const MOTION = {
  none:   "none",
  wheel:  "transform 150ms cubic-bezier(0.2, 0, 0, 1)",
  smooth: "transform 460ms cubic-bezier(0.22, 1, 0.36, 1)",
  glide:  "transform 700ms cubic-bezier(0.16, 1, 0.3, 1)",
};

const clampTo = (v, max) => Math.min(max, Math.max(-max, v));
const soften = (v, max) => Math.abs(v) <= max ? v : Math.sign(v) * (max + (Math.abs(v) - max) * 0.3);

function Lightbox({ images, startIdx, onClose }) {
  const [idx, setIdx] = useState(startIdx);
  const [view, setView] = useState({ scale: 1, x: 0, y: 0, motion: "none" });
  const [dragging, setDragging] = useState(false);
  const imgRef = useRef(null);
  const stageRef = useRef(null);
  const drag = useRef({ active: false, moved: false, sx: 0, sy: 0, ox: 0, oy: 0, samples: [] });
  const touch = useRef({ x: 0, y: 0, ox: 0, oy: 0, moved: false, dist: 0 });

  useEffect(() => {
    lockScroll();
    return unlockScroll;
  }, []);

  const getBounds = useCallback((s) => {
    const img = imgRef.current;
    const stage = stageRef.current;
    if (!img || !stage) return { x: 0, y: 0 };
    return {
      x: Math.max(0, (img.offsetWidth * s - stage.clientWidth) / 2),
      y: Math.max(0, (img.offsetHeight * s - stage.clientHeight) / 2),
    };
  }, []);

  const zoomAt = useCallback((getNext, focal, motion) => {
    setView(v => {
      const s = Math.min(MAX_SCALE, Math.max(1, getNext(v.scale)));
      if (s <= 1) return { scale: 1, x: 0, y: 0, motion };
      const stage = stageRef.current?.getBoundingClientRect();
      if (!stage) return v;
      const ox = focal ? focal.x - (stage.left + stage.width / 2) : 0;
      const oy = focal ? focal.y - (stage.top + stage.height / 2) : 0;
      const ratio = s / v.scale;
      const b = getBounds(s);
      return {
        scale: s,
        x: clampTo(ox - ratio * (ox - v.x), b.x),
        y: clampTo(oy - ratio * (oy - v.y), b.y),
        motion,
      };
    });
  }, [getBounds]);

  const resetView = (motion = "smooth") => setView({ scale: 1, x: 0, y: 0, motion });
  const prev = useCallback((e) => { e?.stopPropagation(); resetView("none"); setIdx(i => (i - 1 + images.length) % images.length); }, [images.length]);
  const next = useCallback((e) => { e?.stopPropagation(); resetView("none"); setIdx(i => (i + 1) % images.length); }, [images.length]);

  useEffect(() => {
    const fn = (e) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, [next, prev, onClose]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const onWheel = (e) => {
      e.preventDefault();
      const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
      const factor = Math.exp(-dy * (e.ctrlKey ? 0.01 : 0.0016));
      zoomAt(s => s * factor, { x: e.clientX, y: e.clientY }, "wheel");
    };
    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => stage.removeEventListener("wheel", onWheel);
  }, [zoomAt]);

  useEffect(() => {
    const onResize = () => setView(v => {
      const b = getBounds(v.scale);
      return { ...v, x: clampTo(v.x, b.x), y: clampTo(v.y, b.y), motion: "none" };
    });
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [getBounds]);

  const freezeMotion = () => {
    if (view.motion === "none" || !imgRef.current) return { x: view.x, y: view.y };
    try {
      const m = new DOMMatrixReadOnly(getComputedStyle(imgRef.current).transform);
      setView(v => ({ ...v, scale: m.a, x: m.m41, y: m.m42, motion: "none" }));
      return { x: m.m41, y: m.m42 };
    } catch {
      return { x: view.x, y: view.y };
    }
  };

  const onPointerDown = (e) => {
    drag.current.moved = false;
    if (e.pointerType === "touch" || e.button !== 0) return;
    const start = view.scale > 1 ? freezeMotion() : { x: view.x, y: view.y };
    drag.current = {
      active: true, moved: false,
      sx: e.clientX, sy: e.clientY,
      ox: start.x, oy: start.y,
      samples: [{ t: e.timeStamp, x: e.clientX, y: e.clientY }],
    };
  };

  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d.active || e.pointerType === "touch") return;
    const dx = e.clientX - d.sx;
    const dy = e.clientY - d.sy;
    if (!d.moved) {
      if (Math.hypot(dx, dy) < 4) return;
      d.moved = true;
      if (view.scale > 1) {
        e.currentTarget.setPointerCapture(e.pointerId);
        setDragging(true);
      }
    }
    if (view.scale <= 1) return;
    d.samples.push({ t: e.timeStamp, x: e.clientX, y: e.clientY });
    while (d.samples.length > 2 && e.timeStamp - d.samples[0].t > 100) d.samples.shift();
    const b = getBounds(view.scale);
    setView(v => ({ ...v, x: soften(d.ox + dx, b.x), y: soften(d.oy + dy, b.y), motion: "none" }));
  };

  const endDrag = (e) => {
    const d = drag.current;
    if (!d.active) return;
    d.active = false;
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
    setDragging(false);
    if (!d.moved || view.scale <= 1) return;
    const first = d.samples[0];
    const last = d.samples[d.samples.length - 1];
    const span = last.t - first.t;
    const fresh = e.timeStamp - last.t < 80 && span > 0;
    const vx = fresh ? (last.x - first.x) / span : 0;
    const vy = fresh ? (last.y - first.y) / span : 0;
    const b = getBounds(view.scale);
    setView(v => ({
      ...v,
      x: clampTo(v.x + vx * 240, b.x),
      y: clampTo(v.y + vy * 240, b.y),
      motion: "glide",
    }));
  };

  const onStageClick = (e) => {
    if (drag.current.moved || touch.current.moved) return;
    if (view.scale > 1) { resetView("smooth"); return; }
    if (e.target === imgRef.current) zoomAt(() => CLICK_SCALE, { x: e.clientX, y: e.clientY }, "smooth");
  };

  const onTouchStart = (e) => {
    if (e.touches.length === 1) {
      const t = e.touches[0];
      const start = view.scale > 1 ? freezeMotion() : { x: view.x, y: view.y };
      touch.current = { x: t.clientX, y: t.clientY, ox: start.x, oy: start.y, moved: false, dist: 0 };
    } else if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      touch.current.dist = Math.hypot(dx, dy);
      touch.current.moved = true;
    }
  };

  const onTouchMove = (e) => {
    const t = touch.current;
    if (e.touches.length === 2 && t.dist > 0) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const dist = Math.hypot(dx, dy);
      const ratio = dist / t.dist;
      t.dist = dist;
      t.moved = true;
      zoomAt(s => s * ratio, {
        x: (e.touches[0].clientX + e.touches[1].clientX) / 2,
        y: (e.touches[0].clientY + e.touches[1].clientY) / 2,
      }, "none");
    } else if (e.touches.length === 1) {
      const p = e.touches[0];
      const dx = p.clientX - t.x;
      const dy = p.clientY - t.y;
      if (Math.hypot(dx, dy) > 8) t.moved = true;
      if (view.scale > 1) {
        const b = getBounds(view.scale);
        setView(v => ({ ...v, x: soften(t.ox + dx, b.x), y: soften(t.oy + dy, b.y), motion: "none" }));
      }
    }
  };

  const onTouchEnd = (e) => {
    const t = touch.current;
    if (e.touches.length === 1) {
      const p = e.touches[0];
      touch.current = { x: p.clientX, y: p.clientY, ox: view.x, oy: view.y, moved: true, dist: 0 };
      return;
    }
    if (e.touches.length > 0) return;
    t.dist = 0;
    if (view.scale <= 1.02) {
      if (view.scale > 1) resetView("smooth");
      const c = e.changedTouches[0];
      const dx = t.x - c.clientX;
      const dy = t.y - c.clientY;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) dx > 0 ? next() : prev();
      return;
    }
    const b = getBounds(view.scale);
    setView(v => ({ ...v, x: clampTo(v.x, b.x), y: clampTo(v.y, b.y), motion: "glide" }));
  };

  const zoomed = view.scale > 1;

  return (
    <div className="fixed inset-0 bg-black/95 z-[200] flex items-center justify-center">
      <button onClick={onClose} className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 p-2.5 rounded-full transition text-white z-10">
        <X size={20}/>
      </button>
      <div className="absolute top-4 left-4 flex items-center gap-3 z-10">
        <span className="bg-white/10 text-white text-xs font-medium px-3 py-1.5 rounded-full">{idx + 1} / {images.length}</span>
        {zoomed && (
          <button onClick={e => { e.stopPropagation(); resetView("smooth"); }} className="bg-white/10 hover:bg-white/20 text-white text-xs px-3 py-1.5 rounded-full transition">
            Reset zoom
          </button>
        )}
      </div>
      {images.length > 1 && (
        <>
          <button onClick={prev} className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/25 p-3 rounded-full transition text-white z-10"><ChevronLeft size={24}/></button>
          <button onClick={next} className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/25 p-3 rounded-full transition text-white z-10"><ChevronRight size={24}/></button>
        </>
      )}
      <div
        ref={stageRef}
        className="w-full h-full flex items-center justify-center overflow-hidden"
        onClick={onStageClick}
        onPointerDown={onPointerDown} onPointerMove={onPointerMove}
        onPointerUp={endDrag} onPointerCancel={endDrag}
        onTouchStart={onTouchStart} onTouchMove={onTouchMove} onTouchEnd={onTouchEnd}
        style={{ cursor: zoomed ? (dragging ? "grabbing" : "grab") : "default", touchAction: "none" }}
      >
        <img
          ref={imgRef}
          src={images[idx]}
          alt={`Image ${idx + 1}`}
          className="max-w-full max-h-full object-contain select-none"
          style={{
            transform: `translate3d(${view.x}px, ${view.y}px, 0) scale(${view.scale})`,
            transition: MOTION[view.motion],
            willChange: "transform",
            cursor: zoomed ? undefined : "zoom-in",
          }}
          draggable={false}
          loading="eager"
        />
      </div>
      {images.length > 1 && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 no-scrollbar overflow-x-auto max-w-xs">
          {images.map((img, i) => (
            <button key={i} onClick={e => { e.stopPropagation(); resetView("none"); setIdx(i); }}
              className={cn("shrink-0 w-10 h-10 rounded-lg overflow-hidden border-2 transition", i === idx ? "border-white" : "border-white/30 hover:border-white/60")}>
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
    { user: "James M.", rating: 5, date: "2 days ago", text: `Absolutely love this ${product.brand} product. Build quality is exceptional and performance exceeded expectations. Highly recommend.`, verified: true },
    { user: "Sarah K.", rating: 4, date: "1 week ago", text: "Great product overall. Setup was straightforward and it works exactly as described. Delivery was fast too.", verified: true },
    { user: "David L.", rating: 5, date: "2 weeks ago", text: `Best purchase this year. The ${product.brand} quality is evident from the moment you unbox it. Fast, reliable, worth every penny.`, verified: true },
    { user: "Maria P.", rating: 4, date: "3 weeks ago", text: "Very happy with this purchase. Excellent value for money. Features are comprehensive and it handles everything with ease.", verified: false },
  ];
  return (
    <div className="max-w-2xl">
      <div className="flex items-start gap-5 mb-5 p-4 bg-gray-50 rounded-2xl">
        <div className="text-center shrink-0">
          <p className="font-black text-5xl text-gray-900 leading-none">{product.rating}</p>
          <StarRating rating={product.rating} size={13} className="justify-center mt-1.5"/>
          <p className="text-xs text-gray-500 mt-1">{product.review_count?.toLocaleString()} reviews</p>
        </div>
        <div className="flex-1 space-y-1.5">
          {[5, 4, 3, 2, 1].map(s => {
            const pct = s === 5 ? 62 : s === 4 ? 22 : s === 3 ? 9 : s === 2 ? 4 : 3;
            return (
              <div key={s} className="flex items-center gap-2 text-xs text-gray-500">
                <span className="w-2 text-right shrink-0">{s}</span>
                <Star size={10} className="text-amber-400 fill-amber-400 shrink-0"/>
                <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-400 rounded-full" style={{ width: `${pct}%` }}/>
                </div>
                <span className="w-7 text-right shrink-0">{pct}%</span>
              </div>
            );
          })}
        </div>
      </div>
      <div className="space-y-3">
        {reviews.map((r, i) => (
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
