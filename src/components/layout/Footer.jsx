import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Youtube, Linkedin, Shield, Truck, RotateCcw, Headphones } from "lucide-react";

const COLS = [
  { title:"Shop", links:[
    {label:"Smartphones",to:"/category/smartphones"},{label:"Laptops",to:"/category/laptops"},
    {label:"Audio",to:"/category/audio"},{label:"Tablets",to:"/category/tablets"},
    {label:"TVs & Displays",to:"/category/tvs"},{label:"Gaming",to:"/category/gaming"},
    {label:"Cameras",to:"/category/cameras"},{label:"Wearables",to:"/category/wearables"},
    {label:"Smart Home",to:"/category/smart-home"},{label:"Today's Deals",to:"/deals"},
  ]},
  { title:"Customer Service", links:[
    {label:"Help Center",to:"/help"},{label:"Track Your Order",to:"/track"},
    {label:"Returns & Refunds",to:"/returns"},{label:"Shipping Information",to:"/shipping"},
    {label:"Product Recalls",to:"/help"},{label:"Contact Us",to:"/help"},
    {label:"Report a Problem",to:"/help"},{label:"Accessibility",to:"/help"},
  ]},
  { title:"Business", links:[
    {label:"Sell with Cictehro",to:"/sell"},{label:"Seller Center",to:"/sell"},
    {label:"Advertise Products",to:"/sell"},{label:"Bulk / B2B Orders",to:"/sell"},
    {label:"Affiliate Program",to:"/sell"},{label:"Partner API",to:"/sell"},
    {label:"Become a Supplier",to:"/sell"},
  ]},
  { title:"Company", links:[
    {label:"About Cictehro",to:"/about"},{label:"Careers",to:"/about"},
    {label:"Press Room",to:"/about"},{label:"Blog",to:"/blog"},
    {label:"Investor Relations",to:"/about"},{label:"Sustainability",to:"/about"},
    {label:"Our Policies",to:"/privacy"},{label:"Contact Press",to:"/help"},
  ]},
];

const TRUST = [
  { icon:<Truck size={22}/>, title:"Free Shipping", sub:"On orders over $50" },
  { icon:<RotateCcw size={22}/>, title:"30-Day Returns", sub:"Hassle-free returns" },
  { icon:<Shield size={22}/>, title:"Secure Checkout", sub:"SSL encrypted payments" },
  { icon:<Headphones size={22}/>, title:"24/7 Support", sub:"Always here to help" },
];

const PAYMENT = ["VISA","MC","AMEX","PayPal","Apple Pay","Google Pay","Klarna","Stripe"];
const SOCIAL = [
  {icon:<Facebook size={16}/>,href:"#",label:"Facebook"},
  {icon:<Twitter size={16}/>,href:"#",label:"Twitter"},
  {icon:<Instagram size={16}/>,href:"#",label:"Instagram"},
  {icon:<Youtube size={16}/>,href:"#",label:"YouTube"},
  {icon:<Linkedin size={16}/>,href:"#",label:"LinkedIn"},
];

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      {/* Trust badges */}
      <div className="bg-gray-50 border-b border-gray-100">
        <div className="container-x py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          {TRUST.map(({icon,title,sub}) => (
            <div key={title} className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-50 flex items-center justify-center text-brand-600 shrink-0">{icon}</div>
              <div>
                <p className="font-semibold text-sm text-gray-900">{title}</p>
                <p className="text-xs text-gray-500">{sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Newsletter */}
      <div className="bg-brand-700 text-white">
        <div className="container-x py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display font-bold text-xl mb-1">Stay in the loop</h3>
            <p className="text-brand-200 text-sm">Get exclusive deals, new arrivals, and tech news delivered to you.</p>
          </div>
          <form className="flex gap-2 w-full md:w-auto" onSubmit={e=>e.preventDefault()}>
            <input type="email" placeholder="Enter your email" className="input bg-brand-800/60 border-brand-500 text-white placeholder-brand-300 focus:border-amber-400 w-full md:w-72" />
            <button type="submit" className="btn-accent shrink-0">Subscribe</button>
          </form>
        </div>
      </div>

      {/* Main columns */}
      <div className="container-x py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {COLS.map(col => (
            <div key={col.title}>
              <h4 className="font-display font-bold text-sm uppercase tracking-wide text-gray-900 mb-4">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map(l => (
                  <li key={l.to}>
                    <Link to={l.to} className="text-sm text-gray-500 hover:text-brand-600 transition">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-100">
        <div className="container-x py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo + copy */}
          <div className="flex items-center gap-3">
            <div className="bg-amber-400 text-brand-900 font-display font-black px-2 py-0.5 rounded-lg text-lg leading-tight">C</div>
            <div>
              <span className="font-display font-bold text-gray-900">Cictehro</span>
              <span className="text-xs text-gray-500 ml-2">© {new Date().getFullYear()} Cictehro Inc. All rights reserved.</span>
            </div>
          </div>

          {/* Legal links */}
          <div className="flex items-center gap-4 text-xs text-gray-500">
            <Link to="/privacy" className="hover:text-brand-600 transition">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-brand-600 transition">Terms of Use</Link>
            <Link to="/returns" className="hover:text-brand-600 transition">Returns</Link>
            <Link to="/shipping" className="hover:text-brand-600 transition">Shipping</Link>
          </div>

          {/* Social */}
          <div className="flex items-center gap-2">
            {SOCIAL.map(({icon,href,label}) => (
              <a key={label} href={href} aria-label={label}
                className="w-8 h-8 rounded-full bg-gray-100 hover:bg-brand-600 hover:text-white text-gray-500 flex items-center justify-center transition">
                {icon}
              </a>
            ))}
          </div>
        </div>

        {/* Payment methods */}
        <div className="container-x pb-6 flex flex-wrap items-center gap-2">
          <span className="text-xs text-gray-400 mr-2">Accepted payments:</span>
          {PAYMENT.map(p => (
            <span key={p} className="px-2.5 py-1 bg-gray-100 text-gray-600 text-xs font-semibold rounded-lg border border-gray-200">{p}</span>
          ))}
        </div>
      </div>
    </footer>
  );
}
