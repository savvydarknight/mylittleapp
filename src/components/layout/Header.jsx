import { useState, useRef, useEffect, useCallback } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  ShoppingCart, User, Menu, Search, X, MapPin, LogOut,
  Heart, Package, Settings, ChevronDown, Zap, Globe,
  Smartphone, Laptop, Headphones, Tablet, Tv, Monitor,
  Camera, Gamepad2, Watch, Home, Plug, Wifi, Tag
} from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import { getCategories, getSuggestions } from "../../lib/supabase-queries";
import { lockScroll, unlockScroll } from "../../lib/scrollLock";
import Shimmer from "../common/Shimmer";
import { debounce, cn } from "../../utils";

const CAT_ICONS = {
  smartphones: Smartphone, laptops: Laptop, audio: Headphones,
  tablets: Tablet, tvs: Tv, monitors: Monitor, cameras: Camera,
  gaming: Gamepad2, wearables: Watch, "smart-home": Home,
  accessories: Plug, networking: Wifi,
};

export default function Header() {
  const { count, setOpen: setCartOpen } = useCart();
  const { user, profile, signOut, wishlist } = useAuth();
  const displayName = profile?.name || user?.user_metadata?.name || user?.email?.split("@")[0] || "User";
  const [categories, setCategories] = useState([]);
  const [catsLoading, setCatsLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [headerH, setHeaderH] = useState(0);
  const headerRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    getCategories().then(setCategories).catch(console.error).finally(() => setCatsLoading(false));
  }, []);

  useEffect(() => {
    const measure = () => setHeaderH(headerRef.current?.getBoundingClientRect().height || 0);
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => { setMenuOpen(false); setUserOpen(false); }, [location]);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const openMenu = () => { setMenuOpen(true); lockScroll(); };

  return (
    <>
      {/* Promo strip */}
      <div className="bg-brand-900 text-white text-xs py-2 hidden md:block">
        <div className="container-x flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5"><Globe size={12}/> Ships to <strong>150+ countries</strong></span>
            <span className="hidden lg:flex items-center gap-1.5"><Zap size={12}/> Free shipping over <strong>$50</strong></span>
          </div>
          <div className="flex items-center gap-1.5 font-semibold text-amber-300">
            ⚡ Flash Sale — Up to <strong className="text-amber-200">70% OFF</strong> today only!
            <Link to="/deals" className="ml-1 underline hover:text-white transition">Shop Deals →</Link>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/track"  className="hover:text-amber-300 transition">Track Order</Link>
            <Link to="/sell"   className="hover:text-amber-300 transition">Sell with Us</Link>
            <Link to="/help"   className="hover:text-amber-300 transition">Help</Link>
          </div>
        </div>
      </div>

      {/* Main header */}
      <header ref={headerRef} className={cn("sticky top-0 z-50 bg-brand-600 text-white transition-shadow duration-200", scrolled && "shadow-2xl")}>
        <div className="container-x py-3">
          <div className="flex items-center gap-2 lg:gap-4">
            <button onClick={openMenu} className="p-2 -ml-1 rounded-lg hover:bg-brand-700 transition" aria-label="Open menu">
              <Menu size={22}/>
            </button>

            <Link to="/" className="shrink-0 flex items-center gap-0.5">
              <div className="bg-amber-400 text-brand-900 font-black text-xl px-2 py-0.5 rounded-lg leading-tight tracking-tight">C</div>
              <span className="font-bold text-xl tracking-tight hidden sm:block">ictehro</span>
            </Link>

            <Link to="/track" className="hidden lg:flex flex-col items-start shrink-0 hover:text-amber-300 transition">
              <span className="text-[10px] text-brand-200 flex items-center gap-1"><MapPin size={10}/> Deliver to</span>
              <span className="text-xs font-bold">Kenya</span>
            </Link>

            <SearchBar categories={categories} className="flex-1 min-w-0" overlayTop={headerH}/>

            <div className="flex items-center gap-0.5 shrink-0">
              <Link to="/wishlist" className="relative p-2 hover:bg-brand-700 rounded-lg transition hidden sm:flex" aria-label="Wishlist">
                <Heart size={22}/>
                {wishlist.length > 0 && <Badge n={wishlist.length}/>}
              </Link>
              <button onClick={() => setCartOpen(true)} className="relative p-2 hover:bg-brand-700 rounded-lg transition" aria-label="Cart">
                <ShoppingCart size={22}/>
                {count > 0 && <Badge n={count}/>}
              </button>
              <div className="relative">
                <button onClick={() => setUserOpen(v => !v)}
                  className="flex items-center gap-1 p-2 hover:bg-brand-700 rounded-lg transition">
                  <User size={22}/>
                  <div className="hidden lg:block text-left leading-none ml-0.5">
                    <div className="text-[10px] text-brand-200">{user ? "Hello," : "Sign in"}</div>
                    <div className="text-xs font-semibold">{user ? displayName.split(" ")[0] : "Account"}</div>
                  </div>
                  <ChevronDown size={13} className="hidden lg:block opacity-60"/>
                </button>
                {userOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setUserOpen(false)}/>
                    <UserDropdown user={user} displayName={displayName} signOut={signOut} close={() => setUserOpen(false)}/>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        <nav className="bg-brand-700 border-t border-brand-500/40">
          <div className="container-x flex items-center gap-0.5 overflow-x-auto no-scrollbar py-1">
            {catsLoading && Array.from({ length: 9 }).map((_, i) => (
              <div key={i} className="px-3 py-1.5 shrink-0">
                <Shimmer tone="dark" className={`h-4 rounded-md ${["w-16","w-14","w-12","w-16","w-14","w-12","w-20","w-16","w-14"][i]}`}/>
              </div>
            ))}
            {categories.map(c => {
              const Icon = CAT_ICONS[c.id];
              return (
                <Link key={c.id} to={`/category/${c.id}`}
                  className="whitespace-nowrap flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-brand-100 hover:text-white hover:bg-brand-600/80 rounded-lg transition shrink-0">
                  {Icon && <Icon size={13}/>}
                  {c.label}
                </Link>
              );
            })}
            <Link to="/deals"
              className="whitespace-nowrap flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-amber-300 hover:text-amber-200 hover:bg-brand-600/80 rounded-lg transition shrink-0">
              <Zap size={12}/> Flash Deals
            </Link>
          </div>
        </nav>
      </header>

      {menuOpen && (
        <SideMenu
          user={user}
          displayName={displayName}
          signOut={signOut}
          categories={categories}
          loading={catsLoading}
          close={() => { setMenuOpen(false); unlockScroll(); }}
        />
      )}
    </>
  );
}

function Badge({ n }) {
  return (
    <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-0.5 bg-amber-400 text-brand-900 text-[10px] font-black rounded-full flex items-center justify-center leading-none">
      {n > 99 ? "99+" : n}
    </span>
  );
}

function SearchBar({ categories, className, overlayTop = 0 }) {
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  const [suggestions, setSuggestions] = useState([]);
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const skipReopen = useRef(false);

  const fetchSuggestions = useCallback(debounce(async (val) => {
    if (val.length < 2) { setSuggestions([]); setOpen(false); return; }
    const results = await getSuggestions(val, 8);
    if (skipReopen.current) return;
    setSuggestions(results);
    setOpen(results.length > 0);
  }, 180), []);

  const handleChange = (e) => { skipReopen.current = false; setQ(e.target.value); fetchSuggestions(e.target.value); };

  const go = (term) => {
    skipReopen.current = true;
    const p = new URLSearchParams({ q: term });
    if (cat !== "all") p.set("category", cat);
    navigate(`/search?${p}`);
    setOpen(false); setQ(term);
  };

  const handleSubmit = (e) => { e.preventDefault(); if (q.trim()) go(q.trim()); };

  useEffect(() => {
    const fn = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", fn);
    return () => document.removeEventListener("mousedown", fn);
  }, []);

  return (
    <div ref={ref} className={cn("relative", className)}>
      <form onSubmit={handleSubmit} className="flex h-10">
        <select value={cat} onChange={e => setCat(e.target.value)}
          className="hidden md:block bg-gray-100 border-r border-gray-200 text-gray-700 text-xs px-2 rounded-l-xl outline-none cursor-pointer max-w-[110px]">
          <option value="all">All</option>
          {categories.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
        </select>
        <input value={q} onChange={handleChange} onFocus={() => suggestions.length && setOpen(true)}
          placeholder="Search products, brands…"
          className="flex-1 px-4 text-gray-900 text-sm outline-none min-w-0 rounded-l-xl md:rounded-l-none"
          aria-label="Search"/>
        {q && (
          <button type="button" onClick={() => { setQ(""); setSuggestions([]); setOpen(false); }}
            className="bg-white px-2 text-gray-400 hover:text-gray-700">
            <X size={14}/>
          </button>
        )}
        <button type="submit"
          className="bg-amber-400 hover:bg-amber-500 text-brand-900 px-4 rounded-r-xl font-bold transition flex items-center gap-1 shrink-0">
          <Search size={16}/>
          <span className="hidden sm:inline text-sm">Search</span>
        </button>
      </form>

      {open && suggestions.length > 0 && (
        <>
        <div className="fixed inset-x-0 bottom-0 bg-black/25 z-40" style={{ top: overlayTop }} onClick={() => setOpen(false)}/>
        <div className="absolute top-full left-0 right-0 bg-white rounded-2xl shadow-2xl border border-gray-100 mt-1.5 py-2 z-50">
          <p className="px-4 pt-1 pb-2 text-[10px] text-gray-400 uppercase tracking-widest font-semibold">Suggestions</p>
          {suggestions.map((s, i) => (
            <button key={i} onClick={() => go(s)}
              className="w-full text-left px-4 py-2.5 text-sm text-gray-800 hover:bg-gray-50 flex items-center gap-2.5 transition">
              <Search size={13} className="text-gray-400 shrink-0"/>
              <span dangerouslySetInnerHTML={{ __html: s.replace(new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi"), "<strong>$1</strong>") }}/>
            </button>
          ))}
          <div className="px-4 pt-2 pb-1 border-t border-gray-100 mt-1">
            <button onClick={() => go(q)} className="text-xs text-brand-600 hover:underline">
              See all results for "<strong>{q}</strong>" →
            </button>
          </div>
        </div>
        </>
      )}
    </div>
  );
}

function UserDropdown({ user, displayName, signOut, close }) {
  const navigate = useNavigate();
  const go = (path) => { navigate(path); close(); };
  return (
    <div className="absolute right-0 top-full mt-2 w-60 bg-white text-gray-800 rounded-2xl shadow-2xl border border-gray-100 py-2 z-50">
      {user ? (
        <>
          <div className="px-4 py-3 border-b border-gray-100 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-brand-100 flex items-center justify-center font-bold text-brand-700 text-lg shrink-0">
              {displayName[0]}
            </div>
            <div className="min-w-0">
              <p className="font-semibold text-sm leading-tight truncate">{displayName}</p>
              <p className="text-xs text-gray-500 truncate">{user.email}</p>
            </div>
          </div>
          {[
            { icon:<Package size={15}/>,  label:"My Orders",   path:"/orders"   },
            { icon:<Heart size={15}/>,    label:"Wishlist",    path:"/wishlist"  },
            { icon:<Settings size={15}/>, label:"Account",     path:"/account"  },
            { icon:<MapPin size={15}/>,   label:"Track Order", path:"/track"    },
          ].map(({ icon, label, path }) => (
            <button key={path} onClick={() => go(path)}
              className="w-full text-left px-4 py-2.5 text-sm hover:bg-gray-50 flex items-center gap-3 transition">
              <span className="text-gray-400">{icon}</span>{label}
            </button>
          ))}
          <div className="border-t border-gray-100 mt-1 pt-1">
            <button onClick={() => { signOut(); close(); }}
              className="w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 flex items-center gap-3 transition font-medium">
              <LogOut size={15}/> Sign Out
            </button>
          </div>
        </>
      ) : (
        <>
          <div className="px-4 py-4">
            <p className="font-semibold text-base mb-1">Welcome to Cictehro!</p>
            <p className="text-xs text-gray-500 mb-4">Sign in for the best experience</p>
            <button onClick={() => go("/sign-in")} className="btn-primary w-full mb-2 justify-center">Sign In</button>
            <button onClick={() => go("/sign-up")} className="btn-secondary w-full justify-center text-sm">Create Account</button>
          </div>
          <div className="border-t border-gray-100 py-1">
            <button onClick={() => go("/track")} className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition">Track Order</button>
            <button onClick={() => go("/help")}  className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition">Help Center</button>
          </div>
        </>
      )}
    </div>
  );
}

function SideMenu({ user, displayName, signOut, categories, loading, close }) {
  const navigate = useNavigate();
  const [closing, setClosing] = useState(false);

  useEffect(() => () => unlockScroll(), []);

  const dismiss = useCallback(() => {
    setClosing(true);
    setTimeout(() => { close(); }, 280);
  }, [close]);

  const go = (path) => { navigate(path); dismiss(); };

  const CatIcon = ({ id }) => {
    const Icon = CAT_ICONS[id];
    return Icon
      ? <div className="w-8 h-8 rounded-lg bg-brand-50 flex items-center justify-center shrink-0"><Icon size={16} className="text-brand-600"/></div>
      : <div className="w-8 h-8 rounded-lg bg-gray-100 shrink-0"/>;
  };

  const menuLinks = [
    { icon:<Package size={16}/>, label:"My Orders",   path:"/orders",  guard:true },
    { icon:<Heart size={16}/>,   label:"Wishlist",    path:"/wishlist", guard:true },
    { icon:<Settings size={16}/>,label:"Settings",    path:"/account",  guard:true },
    { icon:<Zap size={16}/>,     label:"Flash Deals", path:"/deals"               },
    { icon:<MapPin size={16}/>,  label:"Track Order", path:"/track"               },
    { icon:<Tag size={16}/>,     label:"Sell with Us",path:"/sell"                },
    { icon:<Globe size={16}/>,   label:"Help Center", path:"/help"                },
  ];

  return (
    <>
      <div
        className={cn(
          "fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm transition-opacity duration-280",
          closing ? "opacity-0" : "opacity-100"
        )}
        onClick={dismiss}
        aria-hidden="true"
      />

      <aside
        className={cn(
          "fixed top-0 left-0 h-full w-[308px] bg-white z-[101] flex flex-col shadow-2xl overflow-hidden",
          closing ? "slide-out-left" : "slide-in-left"
        )}
        aria-label="Navigation menu"
      >
        <div className="bg-brand-700 px-5 py-4 text-white flex items-center justify-between shrink-0">
          <div>
            <div className="font-black text-2xl tracking-tight leading-none">Cictehro</div>
            <div className="text-xs text-brand-200 mt-1">Premium Electronics</div>
          </div>
          <button onClick={dismiss} className="p-2 rounded-xl hover:bg-brand-600 transition" aria-label="Close menu">
            <X size={20}/>
          </button>
        </div>

        {user ? (
          <div className="px-5 py-4 border-b border-gray-100 flex items-center gap-3 shrink-0 bg-gray-50">
            <div className="w-11 h-11 rounded-full bg-brand-600 flex items-center justify-center font-bold text-white text-xl shrink-0">
              {displayName[0]}
            </div>
            <div className="min-w-0">
              <p className="font-semibold text-gray-900 truncate">{displayName}</p>
              <p className="text-xs text-gray-500 truncate">{user.email}</p>
            </div>
          </div>
        ) : (
          <div className="px-4 py-4 border-b border-gray-100 flex gap-2 shrink-0 bg-gray-50">
            <button onClick={() => go("/sign-in")} className="btn-primary flex-1 justify-center text-sm py-2.5">Sign In</button>
            <button onClick={() => go("/sign-up")} className="btn-secondary flex-1 justify-center text-sm py-2.5">Register</button>
          </div>
        )}

        <div className="flex-1 overflow-y-auto scrollbar-thin">
          <div className="py-2 border-b border-gray-100">
            <p className="px-5 py-2 text-[10px] text-gray-400 uppercase tracking-widest font-bold">Shop by Category</p>
            {loading && Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="flex items-center gap-3 px-4 py-2.5">
                <Shimmer className="w-8 h-8 rounded-lg shrink-0"/>
                <div className="space-y-1.5 flex-1">
                  <Shimmer className={i % 2 ? "h-3.5 w-20" : "h-3.5 w-24"}/>
                  <Shimmer className="h-2.5 w-40 max-w-full"/>
                </div>
              </div>
            ))}
            {categories.map(c => (
              <button key={c.id} onClick={() => go(`/category/${c.id}`)}
                className="w-full text-left flex items-center gap-3 px-4 py-2.5 hover:bg-brand-50 active:bg-brand-100 transition group">
                <CatIcon id={c.id}/>
                <div className="min-w-0">
                  <div className="font-medium text-sm text-gray-800 group-hover:text-brand-600 transition leading-tight">{c.label}</div>
                  <div className="text-[11px] text-gray-400 leading-tight mt-0.5">{c.description}</div>
                </div>
              </button>
            ))}
          </div>

          <div className="py-2 border-b border-gray-100">
            <p className="px-5 py-2 text-[10px] text-gray-400 uppercase tracking-widest font-bold">Account & More</p>
            {menuLinks
              .filter(l => !l.guard || user)
              .map(({ icon, label, path }) => (
                <button key={path} onClick={() => go(path)}
                  className="w-full text-left flex items-center gap-3 px-5 py-2.5 text-sm text-gray-700 hover:bg-gray-50 active:bg-gray-100 transition">
                  <span className="text-gray-400">{icon}</span>
                  {label}
                </button>
              ))}
          </div>
        </div>

        {user && (
          <div className="border-t border-gray-100 shrink-0">
            <button onClick={() => { signOut(); dismiss(); }}
              className="w-full flex items-center gap-3 px-5 py-4 text-sm text-red-600 hover:bg-red-50 transition font-medium">
              <LogOut size={15}/> Sign Out
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
