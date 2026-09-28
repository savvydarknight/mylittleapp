import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Zap, Shield, Truck, RotateCcw, Star, TrendingUp, Sparkles } from "lucide-react";
import HeroSlider from "../components/home/HeroSlider";
import CategoryGrid from "../components/home/CategoryGrid";
import ProductRow from "../components/home/ProductRow";
import ProductRowSkeleton from "../components/skeletons/ProductRowSkeleton";
import FlashDealsSkeleton from "../components/skeletons/FlashDealsSkeleton";
import CategoryShowcaseSkeleton from "../components/skeletons/CategoryShowcaseSkeleton";
import ProductCard from "../components/common/ProductCard";
import { db as supabase } from "../lib/supabase";
import {
  getFeaturedProducts,
  getTopDeals,
  getByCategory,
  getCategories,
  getProductsByIds,
} from "../lib/supabase-queries";
import { formatPrice, getDiscount } from "../utils";

export default function Home() {
  const [data, setData] = useState({});
  const [categories, setCategories] = useState(null);

  useEffect(() => {
    const set = (key) => (rows) => setData(d => ({ ...d, [key]: rows || [] }));
    const safe = (p, key) => p.then(set(key)).catch(e => { console.error(e); set(key)([]); });

    safe(getFeaturedProducts(12), "featured");
    safe(getTopDeals(12), "topDeals");
    safe(getByCategory("smartphones", 10), "phones");
    safe(getByCategory("laptops", 10), "laptops");
    safe(getByCategory("audio", 10), "audio");
    safe(getByCategory("gaming", 10), "gaming");
    safe(getByCategory("wearables", 10), "wearables");
    safe(getByCategory("cameras", 10), "cameras");
    safe(getByCategory("smart-home", 10), "smarthome");
    getCategories().then(setCategories).catch(e => { console.error(e); setCategories([]); });

    safe(
      supabase
        .from("products")
        .select("*")
        .eq("is_active", true)
        .eq("badge", "New")
        .limit(12)
        .then(({ data }) => data),
      "newArrivals"
    );
  }, []);

  const rows = (key) => ({ products: data[key] || [], loading: data[key] === undefined });
  const newArrivals = data.newArrivals;

  return (
    <div className="bg-gray-50">
      <div className="container-x py-4 space-y-10 pb-16">

        <HeroSlider />
        <CategoryGrid />
        <FlashDealsBanner deals={(data.topDeals || []).slice(0, 4)} loading={data.topDeals === undefined} />
        <ProductRow title="Featured Products" {...rows("featured")} viewAllLink="/search?sort=popular" />
        <BrandSpotlight />
        <ProductRow title="Today's Best Deals" {...rows("topDeals")} viewAllLink="/deals" badge="UP TO 70% OFF" />
        <ProductRow title="Smartphones" {...rows("phones")} viewAllLink="/category/smartphones" />

        {(newArrivals === undefined || newArrivals.length > 0) && (
          <ProductRow title="New Arrivals" {...rows("newArrivals")} viewAllLink="/search?sort=newest" badge="NEW" />
        )}

        <PromoBanners />
        <ProductRow title="Laptops & Computers" {...rows("laptops")} viewAllLink="/category/laptops" />
        <ProductRow title="Audio & Headphones" {...rows("audio")} viewAllLink="/category/audio" />
        <CategoryShowcase categories={categories} />
        <ProductRow title="Gaming" {...rows("gaming")} viewAllLink="/category/gaming" />
        <ProductRow title="Wearables & Smartwatches" {...rows("wearables")} viewAllLink="/category/wearables" />
        <ProductRow title="Cameras & Photography" {...rows("cameras")} viewAllLink="/category/cameras" />
        <ProductRow title="Smart Home" {...rows("smarthome")} viewAllLink="/category/smart-home" />
        <WhyCictehro />
        <TopBrands />
        <RecentlyViewed />

      </div>
    </div>
  );
}

// ─── Flash Deals Banner ───────────────────────────────────────────────────────
function FlashDealsBanner({ deals, loading }) {
  if (loading) return <FlashDealsSkeleton />;
  if (!deals.length) return null;
  return (
    <section className="bg-gradient-to-r from-brand-800 via-brand-700 to-brand-600 rounded-2xl overflow-hidden text-white">
      <div className="p-6 sm:p-8">
        <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <div className="bg-amber-400 text-brand-900 p-2 rounded-xl"><Zap size={20} className="fill-brand-900" /></div>
            <div>
              <h2 className="font-display font-black text-2xl leading-none">Flash Deals</h2>
              <p className="text-brand-200 text-sm mt-0.5">Limited time offers — ends today</p>
            </div>
          </div>
          <Link to="/deals" className="flex items-center gap-1 bg-amber-400 hover:bg-amber-300 text-brand-900 font-bold text-sm px-4 py-2 rounded-xl transition">
            View All Deals <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {deals.map(p => (
            <Link key={p.id} to={`/product/${p.slug}`}
              className="bg-white/10 hover:bg-white/20 rounded-xl p-3 transition group">
              <div className="w-full h-28 rounded-xl overflow-hidden bg-white/10 mb-2 flex items-center justify-center">
                <img
                  src={p.images?.[0]}
                  alt={p.title}
                  className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  onError={e => { e.currentTarget.style.opacity = "0.3"; }}
                />
              </div>
              <p className="text-xs font-medium line-clamp-2 leading-snug mb-1 text-white/90">{p.title}</p>
              <div className="flex items-center gap-2">
                <span className="font-bold text-amber-300">{formatPrice(p.price)}</span>
                <span className="badge bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5">-{getDiscount(p)}%</span>
              </div>
              {p.original_price && <span className="text-xs text-white/50 line-through">{formatPrice(p.original_price)}</span>}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Brand Spotlight ──────────────────────────────────────────────────────────
const BRAND_SPOTLIGHTS = [
  { brand:"Apple",   img:"https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&q=80&fit=crop", tag:"Shop Apple",   link:"/search?brand=Apple",   color:"from-gray-800 to-gray-600"   },
  { brand:"Samsung", img:"https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&q=80&fit=crop", tag:"Shop Samsung", link:"/search?brand=Samsung", color:"from-blue-900 to-blue-700"   },
  { brand:"Sony",    img:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80&fit=crop", tag:"Shop Sony",    link:"/search?brand=Sony",    color:"from-slate-900 to-slate-700" },
  { brand:"Dell",    img:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=80&fit=crop", tag:"Shop Dell",    link:"/search?brand=Dell",    color:"from-brand-900 to-brand-700" },
];

function BrandSpotlight() {
  return (
    <section>
      <h2 className="section-title mb-4">Shop Top Brands</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {BRAND_SPOTLIGHTS.map(b => (
          <Link key={b.brand} to={b.link}
            className={`relative overflow-hidden rounded-2xl h-36 md:h-44 bg-gradient-to-br ${b.color} group`}>
            <img src={b.img} alt={b.brand} className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-60 group-hover:scale-105 transition-all duration-500" loading="lazy" />
            <div className="absolute inset-0 flex flex-col justify-end p-4">
              <p className="font-display font-black text-white text-xl leading-none">{b.brand}</p>
              <p className="text-white/80 text-xs mt-1 flex items-center gap-1">{b.tag} <ArrowRight size={12} /></p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

// ─── Promo Banners ────────────────────────────────────────────────────────────
function PromoBanners() {
  return (
    <div className="grid md:grid-cols-2 gap-4">
      <Link to="/category/gaming"
        className="relative overflow-hidden rounded-2xl h-48 bg-gradient-to-br from-purple-900 to-purple-700 group">
        <img src="https://images.unsplash.com/photo-1538481199005-9709dbee9c0c?w=800&q=80&fit=crop"
          alt="Gaming" className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-500" loading="lazy" />
        <div className="absolute inset-0 flex flex-col justify-center px-8">
          <p className="text-purple-200 text-xs font-bold uppercase tracking-widest mb-1">Level Up Your Setup</p>
          <h3 className="font-display font-black text-white text-3xl leading-tight">Gaming<br/>Essentials</h3>
          <span className="mt-3 inline-flex items-center gap-1 text-sm text-purple-200 font-medium">Shop Now <ArrowRight size={14} /></span>
        </div>
      </Link>
      <Link to="/category/laptops"
        className="relative overflow-hidden rounded-2xl h-48 bg-gradient-to-br from-brand-900 to-brand-600 group">
        <img src="https://images.unsplash.com/photo-1541807084-1a98b8c0af34?w=800&q=80&fit=crop"
          alt="Laptops" className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-500" loading="lazy" />
        <div className="absolute inset-0 flex flex-col justify-center px-8">
          <p className="text-blue-200 text-xs font-bold uppercase tracking-widest mb-1">Work & Create</p>
          <h3 className="font-display font-black text-white text-3xl leading-tight">Premium<br/>Laptops</h3>
          <span className="mt-3 inline-flex items-center gap-1 text-sm text-blue-200 font-medium">Explore <ArrowRight size={14} /></span>
        </div>
      </Link>
    </div>
  );
}

// ─── Category Showcase ────────────────────────────────────────────────────────
function CategoryShowcase({ categories }) {
  if (categories === null) return <CategoryShowcaseSkeleton />;
  const cats = categories.slice(0, 6);
  if (!cats.length) return null;
  return (
    <section>
      <h2 className="section-title mb-4">Explore All Categories</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {cats.map(c => (
          <Link key={c.id} to={`/category/${c.id}`}
            className="card p-5 flex items-center gap-4 hover:border-brand-300 hover:shadow-lg transition group">
            {c.icon && <div className="text-4xl group-hover:scale-110 transition-transform">{c.icon}</div>}
            <div>
              <p className="font-semibold text-gray-900 group-hover:text-brand-600 transition">{c.label}</p>
              <p className="text-xs text-gray-500 mt-0.5">{c.description}</p>
              <p className="text-xs text-brand-600 font-medium mt-1 flex items-center gap-1">Shop now <ArrowRight size={11} /></p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

// ─── Why Cictehro ─────────────────────────────────────────────────────────────
const WHY = [
  { icon:<Truck size={24}/>,      title:"Free Global Shipping", text:"Free shipping on all orders over $50. Express delivery available in 150+ countries." },
  { icon:<Shield size={24}/>,     title:"Buyer Protection",     text:"Every purchase is protected. Full refund if item not received or not as described."  },
  { icon:<RotateCcw size={24}/>,  title:"30-Day Returns",       text:"Not happy? Return it within 30 days for a full refund. No questions asked."          },
  { icon:<Star size={24}/>,       title:"Genuine Products",     text:"100% authentic products from verified sellers and official brand partners."           },
  { icon:<TrendingUp size={24}/>, title:"Best Prices",          text:"Price match guarantee. We'll match any lower price found within 24 hours."           },
  { icon:<Sparkles size={24}/>,   title:"Expert Support",       text:"24/7 customer support from real tech experts. Chat, email, or call us anytime."      },
];

function WhyCictehro() {
  return (
    <section className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8">
      <h2 className="section-title text-center mb-8">Why Shop at Cictehro?</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8">
        {WHY.map(({ icon, title, text }) => (
          <div key={title} className="flex flex-col items-center text-center gap-3">
            <div className="w-14 h-14 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center">{icon}</div>
            <h3 className="font-semibold text-sm text-gray-900">{title}</h3>
            <p className="text-xs text-gray-500 leading-relaxed">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── Top Brands ───────────────────────────────────────────────────────────────
const TOP_BRANDS = [
  {name:"Apple",   q:"Apple"},   {name:"Samsung", q:"Samsung"}, {name:"Sony",   q:"Sony"},
  {name:"Dell",    q:"Dell"},    {name:"LG",      q:"LG"},      {name:"HP",     q:"HP"},
  {name:"Lenovo",  q:"Lenovo"},  {name:"Asus",    q:"Asus"},    {name:"Google", q:"Google"},
  {name:"Bose",    q:"Bose"},    {name:"JBL",     q:"JBL"},     {name:"Razer",  q:"Razer"},
];

function TopBrands() {
  return (
    <section>
      <h2 className="section-title mb-4">Top Brands</h2>
      <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-12 gap-2">
        {TOP_BRANDS.map(b => (
          <Link key={b.name} to={`/search?brand=${b.q}`}
            className="flex items-center justify-center p-3 bg-white rounded-xl border border-gray-100 hover:border-brand-300 hover:shadow-sm transition text-center">
            <span className="text-xs font-bold text-gray-700">{b.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

// ─── Recently Viewed ──────────────────────────────────────────────────────────
function RecentlyViewed() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(() => JSON.parse(localStorage.getItem("recently_viewed") || "[]").length > 0);

  useEffect(() => {
    const ids = JSON.parse(localStorage.getItem("recently_viewed") || "[]");
    if (!ids.length) return;
    getProductsByIds(ids).then(setProducts).catch(console.error).finally(() => setLoading(false));
  }, []);

  if (loading) return <ProductRowSkeleton />;

  if (!products.length) return (
    <section className="text-center py-8 bg-white rounded-2xl border border-gray-100">
      <p className="text-2xl mb-2">👀</p>
      <h3 className="font-semibold text-gray-800 mb-1">Browse Your History</h3>
      <p className="text-sm text-gray-500 mb-4">Your recently viewed products will appear here</p>
      <Link to="/search" className="btn-primary inline-flex">Start Exploring</Link>
    </section>
  );

  return <ProductRow title="Recently Viewed" products={products} />;
}
