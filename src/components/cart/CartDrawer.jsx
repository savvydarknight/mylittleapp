import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { X, ShoppingBag, Trash2, Plus, Minus, ChevronRight, Truck } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { formatPrice, cn } from "../../utils";

export default function CartDrawer() {
  const { items, open, setOpen, remove, updateQty, subtotal, total, shipping, count, savings } = useCart();
  const navigate = useNavigate();
  const [closing, setClosing] = useState(false);

  if (!open) return null;

  const dismiss = () => {
    setClosing(true);
    setTimeout(() => { setOpen(false); setClosing(false); }, 260);
  };

  const goCheckout = () => { dismiss(); setTimeout(() => navigate("/checkout"), 260); };

  return (
    <>
      {/* Backdrop */}
      <div
        className={cn(
          "fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] transition-opacity duration-260",
          closing ? "opacity-0" : "opacity-100 fade-backdrop"
        )}
        onClick={dismiss}
      />

      {/* Drawer */}
      <aside className={cn(
        "fixed top-0 right-0 h-full w-full max-w-md bg-white z-[101] flex flex-col shadow-2xl",
        closing ? "slide-out-right" : "slide-in-right"
      )}>
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <ShoppingBag size={20} className="text-brand-600" />
            <h2 className="font-bold text-lg text-gray-900">Your Cart</h2>
            {count > 0 && <span className="badge badge-blue">{count} items</span>}
          </div>
          <button onClick={dismiss} className="p-2 rounded-xl hover:bg-gray-100 transition" aria-label="Close cart">
            <X size={20} />
          </button>
        </div>

        {/* Savings banner */}
        {savings > 0 && (
          <div className="bg-green-50 border-b border-green-100 px-5 py-2 text-sm text-green-700 font-medium flex items-center gap-2">
            🎉 You're saving <strong>{formatPrice(savings)}</strong> on this order!
          </div>
        )}

        {/* Empty state */}
        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 px-6 text-center">
            <ShoppingBag size={56} className="text-gray-200" />
            <div>
              <p className="font-semibold text-gray-800 text-lg mb-1">Your cart is empty</p>
              <p className="text-sm text-gray-500">Looks like you haven't added anything yet.</p>
            </div>
            <button onClick={dismiss} className="btn-primary mt-2">Continue Shopping</button>
          </div>
        ) : (
          <>
            {/* Items list */}
            <div className="flex-1 overflow-y-auto px-5 py-3 space-y-3 scrollbar-thin">
              {items.map(item => (
                <CartItem key={item.cartId} item={item} remove={remove} updateQty={updateQty} onNav={dismiss} />
              ))}
            </div>

            {/* Summary footer */}
            <div className="border-t border-gray-100 px-5 py-4 space-y-3 bg-gray-50">
              {shipping > 0 && (
                <div>
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span className="flex items-center gap-1"><Truck size={12}/> Add {formatPrice(50 - subtotal)} for free shipping</span>
                    <span>{Math.round((subtotal / 50) * 100)}%</span>
                  </div>
                  <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-brand-500 rounded-full transition-all duration-500"
                      style={{ width: `${Math.min((subtotal / 50) * 100, 100)}%` }} />
                  </div>
                </div>
              )}
              {shipping === 0 && (
                <div className="flex items-center gap-2 text-sm text-green-600 font-medium">
                  <Truck size={15} /> Free shipping applied! 🎉
                </div>
              )}
              <div className="space-y-1.5 text-sm">
                <Row label="Subtotal" value={formatPrice(subtotal)} />
                <Row label="Shipping" value={shipping === 0 ? <span className="text-green-600 font-medium">Free</span> : formatPrice(shipping)} />
                {savings > 0 && <Row label="Savings" value={<span className="text-green-600">-{formatPrice(savings)}</span>} />}
              </div>
              <div className="flex items-center justify-between font-bold text-gray-900 text-base pt-2 border-t border-gray-200">
                <span>Total</span>
                <span className="text-xl">{formatPrice(total)}</span>
              </div>
              <button onClick={goCheckout} className="btn-accent w-full justify-center text-base py-3">
                Checkout — {formatPrice(total)} <ChevronRight size={16} />
              </button>
              <Link to="/cart" onClick={dismiss} className="block text-center text-sm text-brand-600 hover:underline">
                View full cart
              </Link>
            </div>
          </>
        )}
      </aside>
    </>
  );
}

function CartItem({ item, remove, updateQty, onNav }) {
  return (
    <div className="flex gap-3 bg-white rounded-2xl p-3 border border-gray-100">
      <Link to={`/product/${item.slug}`} onClick={onNav} className="shrink-0 w-20 h-20 bg-gray-50 rounded-xl overflow-hidden">
        <img src={item.img} alt={item.title} className="w-full h-full object-contain p-1" loading="lazy" />
      </Link>
      <div className="flex-1 min-w-0">
        <Link to={`/product/${item.slug}`} onClick={onNav}
          className="text-sm font-medium text-gray-800 hover:text-brand-600 line-clamp-2 leading-snug">
          {item.title}
        </Link>
        <p className="text-xs text-gray-400 mt-0.5">{item.brand}</p>
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
            <button onClick={() => updateQty(item.cartId, item.qty - 1)} disabled={item.qty <= 1}
              className="w-7 h-7 flex items-center justify-center hover:bg-gray-100 disabled:opacity-40 transition text-gray-600">
              <Minus size={12} />
            </button>
            <span className="w-7 text-center text-sm font-semibold">{item.qty}</span>
            <button onClick={() => updateQty(item.cartId, item.qty + 1)}
              className="w-7 h-7 flex items-center justify-center hover:bg-gray-100 transition text-gray-600">
              <Plus size={12} />
            </button>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-gray-900 text-sm">{formatPrice(item.price * item.qty)}</span>
            <button onClick={() => remove(item.cartId)} className="p-1 text-gray-400 hover:text-red-500 transition" aria-label="Remove">
              <Trash2 size={14} />
            </button>
          </div>
        </div>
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
