// ─── Format ───────────────────────────────────────────────────────────────────
export const formatPrice = (n, currency="USD") =>
  new Intl.NumberFormat("en-US",{style:"currency",currency,maximumFractionDigits:0}).format(n);

export const formatDate = (d) =>
  new Intl.DateTimeFormat("en-US",{year:"numeric",month:"short",day:"numeric"}).format(new Date(d));

export const formatRelative = (d) => {
  const diff = Date.now()-new Date(d).getTime();
  const days = Math.floor(diff/86400000);
  if(days===0) return "Today";
  if(days===1) return "Yesterday";
  if(days<7) return `${days} days ago`;
  if(days<30) return `${Math.floor(days/7)} weeks ago`;
  return formatDate(d);
};

// ─── Product helpers ──────────────────────────────────────────────────────────
export const productPath = (p) => `/product/${p.slug}`;
export const categoryPath = (id) => `/search?category=${id}`;

export const getStockStatus = (qty) => {
  if(!qty||qty<=0) return {label:"Out of stock",color:"text-red-600",bg:"bg-red-50"};
  if(qty<=3) return {label:`Only ${qty} left!`,color:"text-red-500",bg:"bg-red-50"};
  if(qty<=10) return {label:`Only ${qty} left`,color:"text-amber-600",bg:"bg-amber-50"};
  return {label:"In stock",color:"text-green-600",bg:"bg-green-50"};
};

// Handles both Supabase snake_case (original_price) and normalised camelCase (originalPrice)
export const getOriginalPrice = (p) => p.original_price ?? p.originalPrice ?? null;
export const getReviewCount   = (p) => p.review_count   ?? p.reviewCount   ?? 0;

export const getDiscount = (p) => {
  const orig = getOriginalPrice(p);
  if(!orig || orig <= p.price) return 0;
  return Math.round((1 - p.price / orig) * 100);
};

// ─── Utilities ────────────────────────────────────────────────────────────────
export const cn = (...cls) => cls.filter(Boolean).join(" ");

export const debounce = (fn, ms=300) => {
  let t; return (...a) => { clearTimeout(t); t=setTimeout(()=>fn(...a),ms); };
};

export const throttle = (fn, ms=300) => {
  let last=0; return (...a) => { const n=Date.now(); if(n-last>=ms){last=n;fn(...a);} };
};

export const clamp = (val,min,max) => Math.min(Math.max(val,min),max);

export const paginate = (cur,total,delta=2) => {
  const pages=[];
  for(let i=1;i<=total;i++){
    if(i===1||i===total||(i>=cur-delta&&i<=cur+delta)) pages.push(i);
    else if((i===cur-delta-1&&cur-delta>2)||(i===cur+delta+1&&cur+delta<total-1)) pages.push("…");
  }
  return pages;
};

// ─── Storage ─────────────────────────────────────────────────────────────────
export const storage = {
  get:(k,fb=null)=>{try{return JSON.parse(localStorage.getItem(k))??fb}catch{return fb}},
  set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}},
  remove:(k)=>{try{localStorage.removeItem(k)}catch{}},
};

// ─── Validators ──────────────────────────────────────────────────────────────
export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
export const isPhone = (v) => /^\+?[\d\s()-]{7,15}$/.test(v);
export const isStrongPassword = (v) => v.length>=8 && /[A-Z]/.test(v) && /[0-9]/.test(v);

// ─── Misc ─────────────────────────────────────────────────────────────────────
export const slugify = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"");
export const truncate = (t,n=80) => t.length>n?t.slice(0,n).trimEnd()+"…":t;
export const uuid = () => crypto.randomUUID?.() || Math.random().toString(36).slice(2);
export const range = (lo,hi) => Array.from({length:hi-lo+1},(_,i)=>lo+i);

// ─── Social Share ─────────────────────────────────────────────────────────────
export const shareProduct = (product) => {
  const url = `${window.location.origin}/product/${product.slug}`;
  if(navigator.share) navigator.share({title:product.title,url}).catch(()=>{});
  else navigator.clipboard?.writeText(url);
};

// ─── Recently viewed ─────────────────────────────────────────────────────────
export const addRecentlyViewed = (productId) => {
  const ids = storage.get("recently_viewed",[]);
  const updated = [productId,...ids.filter(i=>i!==productId)].slice(0,12);
  storage.set("recently_viewed",updated);
};
