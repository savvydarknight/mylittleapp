import { Link } from "react-router-dom";
import { TrendingUp, Shield, Globe, Zap, Package, Users, CheckCircle } from "lucide-react";

const BENEFITS = [
  {icon:<Globe size={24}/>,title:"Sell to 150+ Countries",text:"Reach millions of buyers globally with our established logistics network."},
  {icon:<Shield size={24}/>,title:"Secure Payments",text:"Get paid reliably. We handle payment processing, fraud, and chargebacks."},
  {icon:<TrendingUp size={24}/>,title:"Powerful Analytics",text:"Real-time sales data, customer insights, and inventory management tools."},
  {icon:<Zap size={24}/>,title:"Fast Onboarding",text:"List your first product within 24 hours of registration approval."},
  {icon:<Package size={24}/>,title:"Fulfillment Support",text:"Use our warehouses or ship yourself. Flexible fulfillment options."},
  {icon:<Users size={24}/>,title:"Dedicated Support",text:"Your own account manager and seller support team from day one."},
];

const PLANS = [
  {name:"Starter",price:"Free",period:"No monthly fee",features:["Up to 50 listings","Standard commission (8%)","Email support","Basic analytics","Standard visibility"],cta:"Start Free"},
  {name:"Professional",price:"$49",period:"/month",features:["Unlimited listings","Reduced commission (5%)","Priority support","Advanced analytics","Featured placement","Bulk listing tools"],cta:"Go Pro",popular:true},
  {name:"Enterprise",price:"Custom",period:"",features:["Everything in Pro","Custom commission","Dedicated account manager","API access","Custom integrations","White-label options"],cta:"Contact Sales"},
];

export default function Sell() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero */}
      <div className="bg-gradient-to-br from-brand-900 to-brand-700 text-white">
        <div className="container-x py-16 text-center max-w-3xl mx-auto">
          <span className="badge bg-amber-400 text-brand-900 font-bold text-sm px-3 py-1 mb-4 inline-block">🚀 Grow your business</span>
          <h1 className="font-display font-black text-5xl mb-4">Sell with Cictehro</h1>
          <p className="text-brand-200 text-lg mb-8">Join 50,000+ sellers reaching millions of buyers across Africa and beyond.</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a href="#register" className="btn-accent px-8 py-3 text-base rounded-2xl">Start Selling Today</a>
            <a href="#plans" className="btn-secondary border-white/30 text-white hover:bg-white/10 px-8 py-3 text-base rounded-2xl">View Plans</a>
          </div>
          <p className="text-brand-300 text-xs mt-4">✓ No setup fees · ✓ Free to list · ✓ Paid in 48 hours</p>
        </div>
      </div>

      <div className="container-x py-16 max-w-5xl">
        {/* Benefits */}
        <h2 className="font-display font-bold text-3xl text-center text-gray-900 mb-10">Why Sell with Us?</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
          {BENEFITS.map(({icon,title,text})=>(
            <div key={title} className="bg-white rounded-2xl border border-gray-100 p-6">
              <div className="w-12 h-12 bg-brand-50 text-brand-600 rounded-2xl flex items-center justify-center mb-4">{icon}</div>
              <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{text}</p>
            </div>
          ))}
        </div>

        {/* Plans */}
        <div id="plans">
          <h2 className="font-display font-bold text-3xl text-center text-gray-900 mb-10">Choose Your Plan</h2>
          <div className="grid md:grid-cols-3 gap-5 mb-16">
            {PLANS.map(plan=>(
              <div key={plan.name} className={`bg-white rounded-2xl border p-6 relative ${plan.popular?"border-brand-500 shadow-lg":"border-gray-100"}`}>
                {plan.popular && <div className="absolute -top-3 left-1/2 -translate-x-1/2 badge bg-brand-600 text-white px-3 py-1 text-xs font-bold">Most Popular</div>}
                <h3 className="font-display font-bold text-xl text-gray-900">{plan.name}</h3>
                <div className="mt-2 mb-4">
                  <span className="font-display font-black text-3xl text-gray-900">{plan.price}</span>
                  <span className="text-gray-500 text-sm">{plan.period}</span>
                </div>
                <ul className="space-y-2.5 mb-6">
                  {plan.features.map(f=>(
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-700">
                      <CheckCircle size={15} className="text-green-500 shrink-0"/>{f}
                    </li>
                  ))}
                </ul>
                <button className={plan.popular?"btn-primary w-full justify-center py-3":"btn-secondary w-full justify-center py-3"}>{plan.cta}</button>
              </div>
            ))}
          </div>
        </div>

        {/* Register form */}
        <div id="register" className="bg-white rounded-2xl border border-gray-100 p-8 max-w-xl mx-auto">
          <h3 className="font-display font-bold text-2xl text-gray-900 mb-2">Register as a Seller</h3>
          <p className="text-gray-500 text-sm mb-6">Fill out the form below and we'll review your application within 48 hours.</p>
          <form className="space-y-4" onSubmit={e=>e.preventDefault()}>
            <div className="grid sm:grid-cols-2 gap-4">
              <div><label className="block text-xs font-semibold text-gray-700 mb-1.5">Business Name</label><input className="input" placeholder="Acme Electronics"/></div>
              <div><label className="block text-xs font-semibold text-gray-700 mb-1.5">Contact Name</label><input className="input" placeholder="John Doe"/></div>
            </div>
            <div><label className="block text-xs font-semibold text-gray-700 mb-1.5">Business Email</label><input type="email" className="input" placeholder="business@example.com"/></div>
            <div><label className="block text-xs font-semibold text-gray-700 mb-1.5">Country</label>
              <select className="input"><option>Kenya</option><option>Nigeria</option><option>Ghana</option><option>South Africa</option><option>United States</option><option>Other</option></select>
            </div>
            <div><label className="block text-xs font-semibold text-gray-700 mb-1.5">Product Category</label>
              <select className="input"><option>Smartphones</option><option>Laptops</option><option>Audio</option><option>Gaming</option><option>Accessories</option><option>Multiple Categories</option></select>
            </div>
            <button type="submit" className="btn-primary w-full justify-center py-3 text-base">Submit Application</button>
            <p className="text-xs text-gray-500 text-center">By submitting, you agree to our Seller Terms & Conditions</p>
          </form>
        </div>
      </div>
    </div>
  );
}
