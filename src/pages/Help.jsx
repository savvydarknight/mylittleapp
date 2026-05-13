import { useState } from "react";
import { MessageCircle, Phone, Mail, ChevronDown, ChevronUp, Search } from "lucide-react";

const FAQS = [
  { q:"How do I track my order?", a:"Go to Orders in your account or use our Track Order page. Enter your order ID and email to get real-time tracking updates. You'll also receive SMS and email notifications at every stage." },
  { q:"What is your return policy?", a:"We offer a 30-day hassle-free return policy on all products. Items must be returned in original condition. Simply go to Orders > Return Item and we'll arrange a free pickup." },
  { q:"How long does shipping take?", a:"Standard shipping takes 5–10 business days. Express shipping (2–3 days) is available for $9.99. Same-day delivery is available in Nairobi, Lagos, Johannesburg, and select cities." },
  { q:"Are all products genuine?", a:"Yes, 100%. We only work with verified sellers and official brand partners. Every product comes with the manufacturer's warranty and our Buyer Protection guarantee." },
  { q:"How do I cancel an order?", a:"Orders can be cancelled within 1 hour of placement. After that, please wait for delivery and initiate a return. Go to Orders > Cancel Order or contact our support team immediately." },
  { q:"What payment methods do you accept?", a:"We accept Visa, Mastercard, American Express, PayPal, Apple Pay, Google Pay, M-Pesa, and bank transfers. All payments are 256-bit SSL encrypted." },
  { q:"Can I change my delivery address?", a:"Yes, if the order hasn't shipped yet. Go to Orders > Edit Address or contact support immediately. Once shipped, address changes may incur a fee." },
  { q:"How do I become a seller?", a:"Visit our Sell with Cictehro page and complete the seller registration. We review applications within 2–3 business days. Requirements include business registration and bank account." },
];

const CATEGORIES = ["Orders & Delivery","Returns & Refunds","Payments","Account","Products","Seller Support"];

export default function Help() {
  const [openFaq, setOpenFaq] = useState(null);
  const [search, setSearch] = useState("");
  const filtered = FAQS.filter(f => f.q.toLowerCase().includes(search.toLowerCase()) || f.a.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero */}
      <div className="bg-gradient-to-r from-brand-800 to-brand-600 text-white">
        <div className="container-x py-12 text-center">
          <h1 className="font-display font-black text-4xl mb-3">How can we help?</h1>
          <p className="text-brand-200 mb-6">Search our help center or browse topics below</p>
          <div className="relative max-w-xl mx-auto">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"/>
            <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search help articles…"
              className="input pl-11 py-3 text-gray-900 text-base shadow-lg"/>
          </div>
        </div>
      </div>

      <div className="container-x py-10 max-w-4xl">
        {/* Quick links */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-10">
          {CATEGORIES.map(c => (
            <button key={c} className="card p-4 text-left hover:border-brand-300 transition">
              <p className="font-semibold text-gray-900 text-sm">{c}</p>
              <p className="text-xs text-gray-500 mt-1">Browse articles →</p>
            </button>
          ))}
        </div>

        {/* FAQs */}
        <h2 className="font-display font-bold text-2xl text-gray-900 mb-4">Frequently Asked Questions</h2>
        <div className="space-y-2 mb-10">
          {filtered.map((f, i) => (
            <div key={i} className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
              <button onClick={() => setOpenFaq(openFaq===i?null:i)}
                className="w-full text-left px-5 py-4 flex items-center justify-between gap-3 hover:bg-gray-50 transition">
                <span className="font-medium text-gray-900 text-sm">{f.q}</span>
                {openFaq===i ? <ChevronUp size={16} className="text-brand-600 shrink-0"/> : <ChevronDown size={16} className="text-gray-400 shrink-0"/>}
              </button>
              {openFaq===i && <div className="px-5 pb-4 text-sm text-gray-700 leading-relaxed border-t border-gray-100 pt-3">{f.a}</div>}
            </div>
          ))}
          {filtered.length === 0 && <p className="text-gray-500 text-center py-8">No articles found for "{search}"</p>}
        </div>

        {/* Contact */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <h3 className="font-display font-bold text-xl text-gray-900 mb-2">Still need help?</h3>
          <p className="text-gray-500 text-sm mb-5">Our support team is available 24/7</p>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              {icon:<MessageCircle size={22}/>,title:"Live Chat",sub:"Average 2 min response",action:"Start Chat",color:"bg-brand-50 text-brand-600"},
              {icon:<Mail size={22}/>,title:"Email Support",sub:"support@cictehro.com",action:"Send Email",color:"bg-green-50 text-green-600"},
              {icon:<Phone size={22}/>,title:"Phone Support",sub:"+1 800-CICTEHRO",action:"Call Now",color:"bg-purple-50 text-purple-600"},
            ].map(({icon,title,sub,action,color})=>(
              <div key={title} className="p-4 rounded-2xl bg-gray-50 flex flex-col items-center text-center gap-2">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${color}`}>{icon}</div>
                <p className="font-semibold text-gray-900">{title}</p>
                <p className="text-xs text-gray-500">{sub}</p>
                <button className="btn-secondary text-xs py-1.5 px-4 mt-1">{action}</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
