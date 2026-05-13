import { Link } from "react-router-dom";
import { Package, ChevronRight } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { formatPrice, formatRelative } from "../utils";

const DEMO_ORDERS = [
  { id:"ORD-2025-001", date: new Date(Date.now()-86400000*2).toISOString(), status:"Delivered", total:1249, items:[{title:"Samsung Galaxy S25 Ultra 512GB",img:"https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=100&q=60",qty:1,price:1249}]},
  { id:"ORD-2025-002", date: new Date(Date.now()-86400000*8).toISOString(), status:"In Transit", total:349, items:[{title:"Sony WH-1000XM6 Wireless Headphones",img:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&q=60",qty:1,price:349}]},
  { id:"ORD-2025-003", date: new Date(Date.now()-86400000*20).toISOString(), status:"Delivered", total:1799, items:[{title:"Apple MacBook Air 15 M3",img:"https://images.unsplash.com/photo-1541807084-1a98b8c0af34?w=100&q=60",qty:1,price:1799}]},
];

const STATUS_COLORS = { Delivered:"badge-green", "In Transit":"badge-blue", Processing:"badge-amber", Cancelled:"badge-red" };

export default function Orders() {
  const { user } = useAuth();
  if (!user) return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <Package size={64} className="text-gray-200 mx-auto mb-4"/>
        <h2 className="font-display font-bold text-2xl mb-2 text-gray-900">Sign in to view orders</h2>
        <Link to="/sign-in" className="btn-primary mt-4">Sign In</Link>
      </div>
    </div>
  );

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container-x py-8 max-w-3xl">
        <h1 className="font-display font-bold text-2xl text-gray-900 mb-6 flex items-center gap-2"><Package size={24}/> My Orders</h1>
        <div className="space-y-4">
          {DEMO_ORDERS.map(order => (
            <div key={order.id} className="bg-white rounded-2xl border border-gray-100 p-5">
              <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                <div>
                  <p className="font-bold text-gray-900">{order.id}</p>
                  <p className="text-xs text-gray-500">{formatRelative(order.date)}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`badge ${STATUS_COLORS[order.status]||"badge-blue"} font-semibold`}>{order.status}</span>
                  <span className="font-bold text-gray-900">{formatPrice(order.total)}</span>
                </div>
              </div>
              {order.items.map((item, i) => (
                <div key={i} className="flex items-center gap-3 py-2 border-t border-gray-100">
                  <img src={item.img} alt={item.title} className="w-14 h-14 object-contain rounded-xl bg-gray-50 p-1"/>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800 line-clamp-1">{item.title}</p>
                    <p className="text-xs text-gray-500">Qty: {item.qty} · {formatPrice(item.price)}</p>
                  </div>
                </div>
              ))}
              <div className="flex gap-2 mt-4">
                <button className="btn-secondary text-sm py-1.5 flex-1 justify-center">Track Package</button>
                <button className="btn-secondary text-sm py-1.5 flex-1 justify-center">Return / Refund</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
