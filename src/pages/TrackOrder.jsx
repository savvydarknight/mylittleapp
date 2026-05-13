import { useState } from "react";
import { Package, Truck, Check, MapPin } from "lucide-react";

const MOCK_TRACKING = {
  "ORD-2025-001": {
    status:"Delivered", product:"Samsung Galaxy S25 Ultra", eta:"Delivered on May 6, 2025",
    steps:[
      {label:"Order Placed",sub:"May 3, 2025 · 09:14",done:true},
      {label:"Payment Confirmed",sub:"May 3, 2025 · 09:16",done:true},
      {label:"Packed & Dispatched",sub:"May 4, 2025 · 14:30",done:true},
      {label:"In Transit",sub:"May 5, 2025 · 08:22",done:true},
      {label:"Out for Delivery",sub:"May 6, 2025 · 07:45",done:true},
      {label:"Delivered",sub:"May 6, 2025 · 11:30",done:true},
    ]
  }
};

export default function TrackOrder() {
  const [orderId, setOrderId] = useState("");
  const [email, setEmail] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const track = (e) => {
    e.preventDefault();
    const data = MOCK_TRACKING[orderId.trim().toUpperCase()];
    if (data) { setResult(data); setError(""); }
    else { setError("Order not found. Try ORD-2025-001 for a demo."); setResult(null); }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-gradient-to-r from-brand-800 to-brand-600 text-white">
        <div className="container-x py-12 text-center">
          <Package size={48} className="mx-auto mb-4 text-amber-300"/>
          <h1 className="font-display font-black text-4xl mb-2">Track Your Order</h1>
          <p className="text-brand-200">Enter your order details to get real-time updates</p>
        </div>
      </div>
      <div className="container-x py-10 max-w-lg">
        <form onSubmit={track} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-4 mb-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Order ID</label>
            <input value={orderId} onChange={e=>setOrderId(e.target.value)} className="input" placeholder="e.g. ORD-2025-001" required/>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email Address</label>
            <input type="email" value={email} onChange={e=>setEmail(e.target.value)} className="input" placeholder="you@example.com"/>
          </div>
          {error && <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-3 py-2">{error}</p>}
          <button type="submit" className="btn-primary w-full justify-center py-3">Track Order</button>
        </form>

        {result && (
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-6 p-3 bg-green-50 rounded-xl">
              <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center"><Check size={18} className="text-white"/></div>
              <div>
                <p className="font-bold text-green-800">{result.status}</p>
                <p className="text-xs text-green-600">{result.eta}</p>
              </div>
            </div>
            <p className="text-sm font-medium text-gray-700 mb-4">📦 {result.product}</p>
            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200"/>
              <div className="space-y-4">
                {result.steps.map((step,i)=>(
                  <div key={i} className="flex items-center gap-4 relative">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center z-10 shrink-0 ${step.done?"bg-green-600":"bg-gray-200"}`}>
                      {step.done ? <Check size={14} className="text-white"/> : <div className="w-2.5 h-2.5 rounded-full bg-gray-400"/>}
                    </div>
                    <div>
                      <p className={`font-semibold text-sm ${step.done?"text-gray-900":"text-gray-400"}`}>{step.label}</p>
                      <p className="text-xs text-gray-500">{step.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
