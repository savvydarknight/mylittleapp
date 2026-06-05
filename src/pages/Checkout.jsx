import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronRight, Shield, Check, CreditCard, MapPin, Package } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { formatPrice, isEmail } from "../utils";

const STEPS = ["Shipping", "Payment", "Review"];

export default function Checkout() {
  const { items, total, shipping, subtotal, savings, clear } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [ordered, setOrdered] = useState(false);

  const [addr, setAddr] = useState({ name: user?.user_metadata?.name || user?.user_metadata?.full_name || "", email: user?.email||"", phone:"", line1:"", line2:"", city:"", state:"", zip:"", country:"Kenya" });
  const [pay, setPay] = useState({ method:"card", card:"", expiry:"", cvv:"", name:"" });

  const setA = (k) => (e) => setAddr(p=>({...p,[k]:e.target.value}));
  const setP = (k) => (e) => setPay(p=>({...p,[k]:e.target.value}));

  const placeOrder = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1800));
    clear();
    setOrdered(true);
    setLoading(false);
  };

  if (!items.length && !ordered) return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <p className="text-5xl mb-4">🛒</p>
        <h2 className="font-display font-bold text-xl mb-3 text-gray-900">Your cart is empty</h2>
        <Link to="/search" className="btn-primary">Continue Shopping</Link>
      </div>
    </div>
  );

  if (ordered) return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="bg-white rounded-3xl p-10 max-w-md w-full text-center shadow-xl">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
          <Check size={36} className="text-green-600" />
        </div>
        <h2 className="font-display font-black text-3xl text-gray-900 mb-2">Order Placed!</h2>
        <p className="text-gray-600 mb-1">Thank you for shopping with Cictehro.</p>
        <p className="text-sm text-gray-500 mb-6">A confirmation email has been sent to <strong>{addr.email}</strong></p>
        <div className="bg-gray-50 rounded-2xl p-4 text-sm text-left mb-6">
          <p className="font-semibold text-gray-800 mb-2">Order Summary</p>
          <div className="space-y-1 text-gray-600">
            <div className="flex justify-between"><span>Estimated Delivery</span><span className="font-medium text-gray-900">3–7 business days</span></div>
            <div className="flex justify-between"><span>Total Charged</span><span className="font-bold text-gray-900">{formatPrice(total)}</span></div>
          </div>
        </div>
        <div className="flex gap-3">
          <Link to="/orders" className="btn-secondary flex-1 justify-center">View Orders</Link>
          <Link to="/" className="btn-primary flex-1 justify-center">Continue Shopping</Link>
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container-x py-6 max-w-5xl">
        <h1 className="font-display font-bold text-2xl text-gray-900 mb-6">Secure Checkout</h1>

        {/* Step indicator */}
        <div className="flex items-center mb-8">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center flex-1 last:flex-none">
              <div className={`flex items-center gap-2 ${i <= step ? "text-brand-600" : "text-gray-400"}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition ${i < step ? "bg-brand-600 text-white" : i === step ? "bg-brand-600 text-white ring-4 ring-brand-100" : "bg-gray-200 text-gray-500"}`}>
                  {i < step ? <Check size={14}/> : i + 1}
                </div>
                <span className={`text-sm font-medium hidden sm:block ${i <= step ? "text-gray-900" : "text-gray-400"}`}>{s}</span>
              </div>
              {i < STEPS.length - 1 && <div className={`flex-1 h-0.5 mx-3 ${i < step ? "bg-brand-600" : "bg-gray-200"}`} />}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-[1fr_340px] gap-6 items-start">
          {/* Form */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            {step === 0 && (
              <div className="space-y-4">
                <h2 className="font-display font-bold text-lg flex items-center gap-2"><MapPin size={18} className="text-brand-600"/> Shipping Address</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Full Name"><input value={addr.name} onChange={setA("name")} className="input" placeholder="John Doe" /></Field>
                  <Field label="Email"><input value={addr.email} onChange={setA("email")} type="email" className="input" placeholder="john@example.com"/></Field>
                  <Field label="Phone" span><input value={addr.phone} onChange={setA("phone")} className="input" placeholder="+254 700 000 000"/></Field>
                  <Field label="Address Line 1" span><input value={addr.line1} onChange={setA("line1")} className="input" placeholder="123 Main Street"/></Field>
                  <Field label="Address Line 2 (optional)" span><input value={addr.line2} onChange={setA("line2")} className="input" placeholder="Apartment, suite, etc."/></Field>
                  <Field label="City"><input value={addr.city} onChange={setA("city")} className="input" placeholder="Nairobi"/></Field>
                  <Field label="State / County"><input value={addr.state} onChange={setA("state")} className="input" placeholder="Nairobi County"/></Field>
                  <Field label="ZIP / Postal Code"><input value={addr.zip} onChange={setA("zip")} className="input" placeholder="00100"/></Field>
                  <Field label="Country" span>
                    <select value={addr.country} onChange={setA("country")} className="input">
                      {["Kenya","Uganda","Tanzania","Rwanda","Ethiopia","Nigeria","Ghana","South Africa","United States","United Kingdom"].map(c=><option key={c}>{c}</option>)}
                    </select>
                  </Field>
                </div>
                <button onClick={() => setStep(1)} disabled={!addr.name||!isEmail(addr.email)||!addr.phone||!addr.line1||!addr.city||!addr.zip} className="btn-primary w-full justify-center py-3 mt-2 disabled:opacity-50">
                  Continue to Payment <ChevronRight size={16}/>
                </button>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-4">
                <h2 className="font-display font-bold text-lg flex items-center gap-2"><CreditCard size={18} className="text-brand-600"/> Payment Method</h2>
                <div className="grid grid-cols-3 gap-3">
                  {["card","paypal","mpesa"].map(m => (
                    <button key={m} onClick={() => setPay(p=>({...p,method:m}))}
                      className={`py-3 rounded-xl border-2 text-sm font-semibold capitalize transition ${pay.method===m?"border-brand-600 bg-brand-50 text-brand-700":"border-gray-200 hover:border-gray-300 text-gray-600"}`}>
                      {m === "mpesa" ? "M-Pesa" : m === "paypal" ? "PayPal" : "Card"}
                    </button>
                  ))}
                </div>
                {pay.method === "card" && (
                  <div className="space-y-3">
                    <Field label="Name on Card" span><input value={pay.name} onChange={setP("name")} className="input" placeholder="John Doe"/></Field>
                    <Field label="Card Number" span><input value={pay.card} onChange={setP("card")} className="input" placeholder="1234 5678 9012 3456" maxLength={19}/></Field>
                    <div className="grid grid-cols-2 gap-3">
                      <Field label="Expiry"><input value={pay.expiry} onChange={setP("expiry")} className="input" placeholder="MM / YY" maxLength={7}/></Field>
                      <Field label="CVV"><input value={pay.cvv} onChange={setP("cvv")} className="input" placeholder="123" maxLength={4}/></Field>
                    </div>
                  </div>
                )}
                {pay.method === "mpesa" && (
                  <Field label="M-Pesa Number" span><input className="input" placeholder="+254 700 000 000"/></Field>
                )}
                {pay.method === "paypal" && (
                  <div className="bg-blue-50 rounded-xl p-4 text-sm text-blue-700 text-center">You'll be redirected to PayPal to complete payment.</div>
                )}
                <p className="text-xs text-gray-500 flex items-center gap-1.5 mt-2"><Shield size={12}/> Your payment information is encrypted and secure.</p>
                <div className="flex gap-3">
                  <button onClick={() => setStep(0)} className="btn-secondary flex-1 justify-center py-3">← Back</button>
                  <button onClick={() => setStep(2)} className="btn-primary flex-1 justify-center py-3">Review Order <ChevronRight size={16}/></button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <h2 className="font-display font-bold text-lg flex items-center gap-2"><Package size={18} className="text-brand-600"/> Review Your Order</h2>
                <div className="bg-gray-50 rounded-xl p-4 text-sm">
                  <p className="font-semibold text-gray-800 mb-1">Shipping to:</p>
                  <p className="text-gray-600">{addr.name} · {addr.line1}, {addr.city}, {addr.country}</p>
                </div>
                <div className="space-y-2">
                  {items.map(item => (
                    <div key={item.cartId} className="flex gap-3 py-2 border-b border-gray-100 last:border-0">
                      <img src={item.img} alt={item.title} className="w-12 h-12 object-contain rounded-lg bg-gray-50 shrink-0"/>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 line-clamp-1">{item.title}</p>
                        <p className="text-xs text-gray-500">Qty: {item.qty}</p>
                      </div>
                      <span className="text-sm font-bold text-gray-900 shrink-0">{formatPrice(item.price*item.qty)}</span>
                    </div>
                  ))}
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setStep(1)} className="btn-secondary flex-1 justify-center py-3">← Back</button>
                  <button onClick={placeOrder} disabled={loading} className="btn-accent flex-1 justify-center py-3 text-base disabled:opacity-60">
                    {loading ? "Placing Order…" : `Place Order — ${formatPrice(total)}`}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Summary sidebar */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5 sticky top-36">
            <h3 className="font-semibold text-gray-900 mb-3">Order Summary</h3>
            <div className="space-y-2 text-sm max-h-48 overflow-y-auto scrollbar-thin mb-3">
              {items.map(item => (
                <div key={item.cartId} className="flex items-center gap-2">
                  <img src={item.img} alt={item.title} className="w-8 h-8 object-contain rounded bg-gray-50 shrink-0"/>
                  <span className="flex-1 text-xs text-gray-600 line-clamp-1">{item.title}</span>
                  <span className="text-xs font-medium shrink-0">{formatPrice(item.price*item.qty)}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-gray-100 pt-3 space-y-1.5 text-sm">
              <div className="flex justify-between text-gray-600"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
              <div className="flex justify-between text-gray-600"><span>Shipping</span><span className={shipping===0?"text-green-600 font-medium":""}>{shipping===0?"Free":formatPrice(shipping)}</span></div>
              {savings > 0 && <div className="flex justify-between text-green-600"><span>Savings</span><span>-{formatPrice(savings)}</span></div>}
              <div className="flex justify-between font-bold text-gray-900 text-base pt-2 border-t border-gray-100 mt-2">
                <span>Total</span><span>{formatPrice(total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, span, children }) {
  return (
    <div className={span ? "sm:col-span-2" : ""}>
      <label className="block text-xs font-semibold text-gray-700 mb-1.5">{label}</label>
      {children}
    </div>
  );
}
