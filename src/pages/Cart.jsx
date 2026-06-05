import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Trash2, Minus, Plus, ShoppingBag, ChevronRight, Truck, Tag, ArrowLeft, Shield } from "lucide-react";
import { useCart } from "../context/CartContext";
import ProductRow from "../components/home/ProductRow";
import { formatPrice, getDiscount } from "../utils";
import { getTopDeals } from "../lib/supabase-queries";

export default function Cart() {
  const { items, remove, updateQty, subtotal, total, shipping, count, savings, clear } = useCart();
  const navigate = useNavigate();
  const [suggestions, setSuggestions] = useState([]);
  const [promoCode, setPromoCode] = useState("");
  const [promoStatus, setPromoStatus] = useState(null); // null | "ok" | "invalid"

  useEffect(() => {
    getTopDeals(8).then(setSuggestions).catch(console.error);
  }, []);

  const VALID_CODES = { "SAVE10": 10, "WELCOME5": 5 };

  const handlePromo = () => {
    const code = promoCode.trim().toUpperCase();
    if (VALID_CODES[code]) {
      setPromoStatus("ok");
    } else {
      setPromoStatus("invalid");
    }
  };

  if (!items.length) return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="text-center">
        <ShoppingBag size={72} className="text-gray-200 mx-auto mb-4" />
        <h2 className="font-display font-bold text-2xl text-gray-900 mb-2">Your cart is empty</h2>
        <p className="text-gray-500 mb-8">Looks like you haven't added anything yet.</p>
        <Link to="/search" className="btn-primary">Start Shopping</Link>
      </div>
    </div>
  );

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container-x py-6">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => navigate(-1)} className="p-2 rounded-xl hover:bg-white transition"><ArrowLeft size={18}/></button>
          <h1 className="font-display font-bold text-2xl text-gray-900">Shopping Cart</h1>
          <span className="badge badge-blue">{count} items</span>
        </div>

        <div className="grid lg:grid-cols-[1fr_360px] gap-6 items-start">
          {/* Items */}
          <div className="space-y-3">
            <div className="bg-white rounded-2xl border border-gray-100 px-4 py-3 flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer font-medium text-gray-700">
                <input type="checkbox" defaultChecked className="rounded" /> Select All ({count} items)
              </label>
              <button onClick={clear} className="text-red-500 hover:text-red-600 text-xs flex items-center gap-1 font-medium">
                <Trash2 size={13}/> Remove All
              </button>
            </div>
            {items.map(item => <CartItem key={item.cartId} item={item} remove={remove} updateQty={updateQty} />)}
          </div>

          {/* Order summary */}
          <div className="space-y-4 sticky top-36">
            {/* Promo code */}
            <div className="bg-white rounded-2xl border border-gray-100 p-4">
              <p className="text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2"><Tag size={14}/> Promo Code</p>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter promo code"
                  className="input flex-1 text-sm py-2"
                  value={promoCode}
                  onChange={e => { setPromoCode(e.target.value); setPromoStatus(null); }}
                  onKeyDown={e => e.key === "Enter" && handlePromo()}
                />
                <button onClick={handlePromo} className="btn-secondary text-sm py-2 px-4">Apply</button>
              </div>
              {promoStatus === "ok" && (
                <p className="text-xs text-green-600 font-medium mt-1.5">✓ Promo code applied!</p>
              )}
              {promoStatus === "invalid" && (
                <p className="text-xs text-red-500 font-medium mt-1.5">Invalid promo code. Try again.</p>
              )}
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 p-5">
              <h2 className="font-display font-bold text-lg text-gray-900 mb-4">Order Summary</h2>
              <div className="space-y-2 text-sm">
                <Row label={`Subtotal (${count} items)`} value={formatPrice(subtotal)} />
                <Row label="Shipping" value={shipping === 0 ? <span className="text-green-600 font-semibold">FREE</span> : formatPrice(shipping)} />
                {savings > 0 && <Row label="You Save" value={<span className="text-green-600 font-semibold">-{formatPrice(savings)}</span>} />}
              </div>
              {shipping > 0 && (
                <div className="mt-3">
                  <p className="text-xs text-gray-500 flex items-center gap-1.5 mb-1.5">
                    <Truck size={12}/> Add {formatPrice(50 - subtotal)} more for free shipping
                  </p>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-brand-500 rounded-full transition-all duration-700" style={{ width: `${Math.min((subtotal/50)*100,100)}%` }} />
                  </div>
                </div>
              )}
              <div className="border-t border-gray-100 mt-4 pt-4 flex items-center justify-between">
                <span className="font-bold text-gray-900">Total</span>
                <span className="font-display font-black text-2xl text-gray-900">{formatPrice(total)}</span>
              </div>
              <button onClick={() => navigate("/checkout")} className="btn-accent w-full justify-center py-3 text-base mt-4">
                Proceed to Checkout <ChevronRight size={16}/>
              </button>
              <div className="mt-4 space-y-1.5 text-xs text-gray-500">
                <p className="flex items-center gap-1.5"><Shield size={12}/> Secure 256-bit SSL encrypted checkout</p>
                <p className="flex items-center gap-1.5">✓ Free 30-day returns on all items</p>
                <p className="flex items-center gap-1.5">✓ Authentic products guaranteed</p>
              </div>
            </div>
          </div>
        </div>

        {/* You may also like */}
        <div className="mt-12">
          <ProductRow title="You May Also Like" products={suggestions} viewAllLink="/deals" />
        </div>
      </div>
    </div>
  );
}

function CartItem({ item, remove, updateQty }) {
  const discount = getDiscount(item);
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-4 flex gap-4">
      <Link to={`/product/${item.slug}`} className="shrink-0">
        <img src={item.img} alt={item.title} className="w-24 h-24 sm:w-32 sm:h-32 object-contain rounded-xl bg-gray-50 p-1.5" loading="lazy"/>
      </Link>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-gray-400 font-medium">{item.brand}</p>
        <Link to={`/product/${item.slug}`} className="font-medium text-gray-900 hover:text-brand-600 line-clamp-2 text-sm leading-snug mt-0.5">{item.title}</Link>
        <div className="flex items-center gap-3 mt-3 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="font-bold text-gray-900 text-lg">{formatPrice(item.price)}</span>
            {item.originalPrice && <span className="text-xs text-gray-400 line-through">{formatPrice(item.originalPrice)}</span>}
            {discount > 0 && <span className="badge-red text-xs px-1.5 py-0.5">-{discount}%</span>}
          </div>
          <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden ml-auto sm:ml-0">
            <button onClick={() => updateQty(item.cartId, item.qty - 1)} disabled={item.qty <= 1}
              className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 disabled:opacity-40 transition"><Minus size={13}/></button>
            <span className="w-10 text-center text-sm font-bold border-x border-gray-200 h-8 flex items-center justify-center">{item.qty}</span>
            <button onClick={() => updateQty(item.cartId, item.qty + 1)}
              className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 transition"><Plus size={13}/></button>
          </div>
          <button onClick={() => remove(item.cartId)} className="p-2 text-gray-400 hover:text-red-500 transition rounded-xl hover:bg-red-50">
            <Trash2 size={15}/>
          </button>
        </div>
        <p className="text-xs text-gray-500 mt-1.5">Subtotal: <strong className="text-gray-800">{formatPrice(item.price * item.qty)}</strong></p>
      </div>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex items-center justify-between text-gray-600">
      <span>{label}</span><span className="font-medium text-gray-900">{value}</span>
    </div>
  );
}
