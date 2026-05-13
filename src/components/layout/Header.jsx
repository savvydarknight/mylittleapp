import { useState, useRef, useEffect, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, User, Menu, Search, X, MapPin, LogOut, Heart, Package, Settings, ChevronDown, Zap, Globe } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import { getSuggestions, CATEGORIES } from "../../data/products";
import { debounce, cn } from "../../utils";

export default function Header() {
  const { count, setOpen: setCartOpen } = useCart();
  const { user, signOut, wishlist } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <>
      {/* Promo strip */}
      <div className="bg-brand-900 text-white text-xs py-2 hidden md:block">
        <div className="container-x flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5"><Globe size={12} /> Ships to <strong>150+ countries</strong></span>
            <span className="hidden lg:flex items-center gap-1.5"><Zap size={12} /> Free shipping on orders over <strong>$50</strong></span>
          </div>
          <div className="flex items-center gap-1.5 font-semibold text-amber-300">
            ⚡ Flash Sale — Up to <strong className="text-amber-200">70% OFF</strong> today only!
            <Link to="/deals" className="ml-1 underline hover:text-white transition">Shop Deals →</Link>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/track" className="hover:text-amber-300 transition">Track Order</Link>
            <Link to="/sell" className="hover:text-amber-300 transition">Sell with Us</Link>
            <Link to="/help" className="hover:text-amber-300 transition">Help</Link>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <header className={cn("sticky top-0 z-50 bg-brand-600 text-white transition-shadow", scrolled && "shadow-2xl")}>
        <div className="container-x py-3">
          <div className="flex items-center gap-2 lg:gap-4">
            {/* Hamburger + Logo */}
            <button onClick={() => setMenuOpen(true)} className="p-2 -ml-1 rounded-lg hover:bg-brand-700 transition" aria-label="Menu">
              <Menu size={22} />
            </button>
            <Link to="/" className="shrink-0 flex items-center gap-0.5">
              <div className="bg-amber-400 text-brand-900 font-display font-black text-xl px-2 py-0.5 rounded-lg leading-tight">C</div>
              <span className="font-display font-bold text-xl tracking-tight hidden sm:block">ictehro</span>
            </Link>

            {/* Delivery */}
            <Link to="/track" className="hidden lg:flex flex-col items-start shrink-0 hover:text-amber-300 transition">
              <span className="text-[10px] text-brand-200 flex items-center gap-1"><MapPin size={10} /> Deliver to</span>
              <span className="text-xs font-bold">Kenya</span>
            </Link>

            {/* Search */}
            <SearchBar className="flex-1 min-w-0" />

            {/* Actions */}
            <div className="flex items-center gap-0.5 shrink-0">
              <Link to="/wishlist" className="relative p-2 hover:bg-brand-700 rounded-lg transition hidden sm:flex" aria-label="Wishlist">
                <Heart size={22} />
                {wishlist.length > 0 && <Badge n={wishlist.length} />}
              </Link>
              <button onClick={() => setCartOpen(true)} className="relative p-2 hover:bg-brand-700 rounded-lg transition" aria-label={`Cart (${count})`}>
                <ShoppingCart size={22} />
                {count > 0 && <Badge n={count} />}
              </button>
              <div className="relative">
                <button onClick={() => setUserOpen(v => !v)} className="flex items-center gap-1 p-2 hover:bg-brand-700 rounded-lg transition">
                  <User size={22} />
                  <div className="hidden lg:block text-left leading-none ml-0.5">
                    <div className="text-[10px] text-brand-200">{user ? "Hello," : "Sign in"}</div>
                    <div className="text-xs font-semibold">{user ? user.name.split(" ")[0] : "Account"}</div>
                  </div>
                  <ChevronDown size={13} className="hidden lg:block opacity-60" />
                </button>
                {userOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setUserOpen(false)} />
                    <UserDropdown user={user} signOut={signOut} close={() => setUserOpen(false)} />
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Category nav */}
        <nav className="bg-brand-700 border-t border-brand-500/40">
          <div className="container-x flex items-center gap-0.5 overflow-x-auto no-scrollbar py-1">
            {CATEGORIES.map(c => (
              <Link key={c.id} to={`/category/${c.id}`}
                className="whitespace-nowrap flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-brand-100 hover:text-white hover:bg-brand-600/80 rounded-lg transition shrink-0">
                <span className="text-sm">{c.icon}</span> {c.label}
              </Link>
            ))}
            <Link to="/deals" className="whitespace-nowrap flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-amber-300 hover:text-amber-200 hover:bg-brand-600/80 rounded-lg transition shrink-0">
              <Zap size={12} /> Flash Deals
            </Link>
          </div>
        </nav>
      </header>

      {menuOpen && <SideMenu close={() => setMenuOpen(false)} user={user} signOut={signOut} />}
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

function SearchBar({ className }) {
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  const [suggestions, setSuggestions] = useState([]);
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  const fetchSuggestions = useCallback(debounce((val) => {
    if (val.length < 2) { setSuggestions([]); setOpen(false); return; }
    const r = getSuggestions(val, 8);
    setSuggestions(r); setOpen(r.length > 0);
  }, 200), []);

  const handleChange = (e) => { setQ(e.target.value); fetchSuggestions(e.target.value); };
  const go = (term) => {
    const p = new URLSearchParams({ q: term });
    if (cat !== "all") p.set("category", cat);
    navigate(`/search?${p}`);
    setOpen(false);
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
          {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
        </select>
        <input value={q} onChange={handleChange} onFocus={() => suggestions.length && setOpen(true)}
          placeholder="Search products, brands, categories…"
          className="flex-1 px-4 text-gray-900 text-sm outline-none min-w-0 rounded-l-xl md:rounded-l-none"
          aria-label="Search products" />
        {q && (
          <button type="button" onClick={() => { setQ(""); setSuggestions([]); setOpen(false); }}
            className="bg-white px-2 text-gray-400 hover:text-gray-700">
            <X size={14} />
          </button>
        )}
        <button type="submit" className="bg-amber-400 hover:bg-amber-500 text-brand-900 px-5 rounded-r-xl font-bold transition flex items-center gap-1 shrink-0">
          <Search size={16} />
          <span className="hidden sm:inline text-sm">Search</span>
        </button>
      </form>

      {open && suggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 bg-white rounded-2xl shadow-2xl border border-gray-100 mt-1.5 py-2 z-50 animate-fade-in">
          <p className="px-4 pt-1 pb-2 text-[10px] text-gray-400 uppercase tracking-widest font-semibold">Quick Suggestions</p>
          {suggestions.map((s, i) => (
            <button key={i} onClick={() => go(s)}
              className="w-full text-left px-4 py-2.5 text-sm text-gray-800 hover:bg-gray-50 flex items-center gap-2.5 transition">
              <Search size={13} className="text-gray-400 shrink-0" />
              <span dangerouslySetInnerHTML={{ __html: s.replace(new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, "gi"), "<strong>$1</strong>") }} />
            </button>
          ))}
          <div className="px-4 pt-2 pb-1 border-t border-gray-100 mt-1">
            <button onClick={() => go(q)} className="text-xs text-brand-600 hover:underline">
              See all results for "<strong>{q}</strong>" →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function UserDropdown({ user, signOut, close }) {
  const navigate = useNavigate();
  const go = (path) => { navigate(path); close(); };
  return (
    <div className="absolute right-0 top-full mt-2 w-60 bg-white text-gray-800 rounded-2xl shadow-2xl border border-gray-100 py-2 z-50 animate-fade-in">
      {user ? (
        <>
          <div className="px-4 py-3 border-b border-gray-100 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-brand-100 flex items-center justify-center font-display font-bold text-brand-700 text-lg shrink-0">
              {user.name[0]}
            </div>
            <div className="min-w-0">
              <p className="font-semibold text-sm leading-tight truncate">{user.name}</p>
              <p className="text-xs text-gray-500 truncate">{user.email}</p>
            </div>
          </div>
          {[
            {icon:<Package size={15}/>,label:"My Orders",path:"/orders"},
            {icon:<Heart size={15}/>,label:"Wishlist",path:"/wishlist"},
            {icon:<Settings size={15}/>,label:"Account",path:"/account"},
            {icon:<MapPin size={15}/>,label:"Track Order",path:"/track"},
          ].map(({icon,label,path})=>(
            <button key={path} onClick={()=>go(path)} className="w-full text-left px-4 py-2.5 text-sm hover:bg-gray-50 flex items-center gap-3 transition">
              <span className="text-gray-400">{icon}</span>{label}
            </button>
          ))}
          <div className="border-t border-gray-100 mt-1 pt-1">
            <button onClick={()=>{signOut();close();}} className="w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 flex items-center gap-3 transition font-medium">
              <LogOut size={15}/> Sign Out
            </button>
          </div>
        </>
      ) : (
        <>
          <div className="px-4 py-4">
            <p className="font-semibold text-base mb-1">Welcome to Cictehro!</p>
            <p className="text-xs text-gray-500 mb-4">Sign in for the best experience</p>
            <button onClick={()=>go("/sign-in")} className="btn-primary w-full mb-2 justify-center">Sign In</button>
            <button onClick={()=>go("/sign-up")} className="btn-secondary w-full justify-center text-sm">Create Account</button>
          </div>
          <div className="border-t border-gray-100 py-1">
            <button onClick={()=>go("/track")} className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition">Track Order</button>
            <button onClick={()=>go("/help")} className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition">Help Center</button>
          </div>
        </>
      )}
    </div>
  );
}

function SideMenu({ close, user, signOut }) {
  const navigate = useNavigate();
  const go = (path) => { navigate(path); close(); };
  return (
    <>
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 fade-backdrop" onClick={close} />
      <aside className="fixed top-0 left-0 h-full w-80 bg-white z-50 flex flex-col shadow-2xl overflow-y-auto slide-in-left">
        <div className="bg-brand-700 px-5 py-4 text-white flex items-center justify-between shrink-0">
          <div>
            <div className="font-sans font-black text-2xl tracking-tight">Cictehro</div>
            <div className="text-xs text-brand-200 mt-0.5">Premium Electronics</div>
          </div>
          <button onClick={close} className="p-2 rounded-lg hover:bg-brand-600 transition"><X size={20}/></button>
        </div>

        {!user ? (
          <div className="p-4 border-b border-gray-100 bg-gray-50 flex gap-2 shrink-0">
            <button onClick={()=>go("/sign-in")} className="btn-primary flex-1 text-sm py-2 justify-center">Sign In</button>
            <button onClick={()=>go("/sign-up")} className="btn-secondary flex-1 text-sm py-2 justify-center">Register</button>
          </div>
        ) : (
          <div className="p-4 border-b border-gray-100 flex items-center gap-3 shrink-0">
            <div className="w-12 h-12 rounded-full bg-brand-100 flex items-center justify-center font-display font-bold text-brand-700 text-xl shrink-0">{user.name[0]}</div>
            <div>
              <p className="font-semibold">{user.name}</p>
              <p className="text-xs text-gray-500">{user.email}</p>
            </div>
          </div>
        )}

        <div className="py-2 border-b border-gray-100">
          <p className="px-5 py-2 text-[10px] text-gray-400 uppercase tracking-widest font-semibold">Shop by Category</p>
          {CATEGORIES.map(c => (
            <button key={c.id} onClick={()=>go(`/category/${c.id}`)}
              className="w-full text-left flex items-center gap-3 px-5 py-2.5 hover:bg-gray-50 transition">
              <span className="text-2xl w-8">{c.icon}</span>
              <div>
                <div className="font-medium text-sm text-gray-800">{c.label}</div>
                <div className="text-xs text-gray-500">{c.description}</div>
              </div>
            </button>
          ))}
        </div>

        <div className="py-2 border-b border-gray-100">
          <p className="px-5 py-2 text-[10px] text-gray-400 uppercase tracking-widest font-semibold">Account</p>
          {[
            user && {icon:"📦",label:"My Orders",path:"/orders"},
            user && {icon:"❤️",label:"Wishlist",path:"/wishlist"},
            user && {icon:"⚙️",label:"Settings",path:"/account"},
            {icon:"⚡",label:"Flash Deals",path:"/deals"},
            {icon:"📍",label:"Track Order",path:"/track"},
            {icon:"🛒",label:"Sell with Us",path:"/sell"},
            {icon:"❓",label:"Help Center",path:"/help"},
            {icon:"📰",label:"Blog",path:"/blog"},
          ].filter(Boolean).map(({icon,label,path})=>(
            <button key={path} onClick={()=>go(path)} className="w-full text-left flex items-center gap-3 px-5 py-2.5 text-sm hover:bg-gray-50 transition">
              <span>{icon}</span>{label}
            </button>
          ))}
        </div>

        {user && (
          <div className="py-2 mt-auto">
            <button onClick={()=>{signOut();close();}} className="w-full text-left flex items-center gap-3 px-5 py-3 text-sm text-red-600 hover:bg-red-50 transition font-medium">
              <LogOut size={15}/> Sign Out
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
