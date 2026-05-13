import { Link } from "react-router-dom";
import { Globe, Users, Package, Award, TrendingUp, Heart } from "lucide-react";

const STATS = [
  {icon:<Users size={24}/>,value:"12M+",label:"Happy Customers"},
  {icon:<Package size={24}/>,value:"2M+",label:"Products Sold"},
  {icon:<Globe size={24}/>,value:"150+",label:"Countries Served"},
  {icon:<Award size={24}/>,value:"98.7%",label:"Satisfaction Rate"},
];

const TEAM = [
  {name:"Michael Chen",role:"CEO & Co-founder",img:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80"},
  {name:"Aisha Kamau",role:"CTO & Co-founder",img:"https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&q=80"},
  {name:"David Osei",role:"Head of Operations",img:"https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=200&q=80"},
  {name:"Sofia Martinez",role:"Head of Design",img:"https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80"},
];

export default function About() {
  return (
    <div className="bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 text-white">
        <div className="container-x py-20 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-brand-200 text-sm mb-6">
            <Heart size={14} className="fill-red-400 text-red-400"/> Trusted by 12 million customers worldwide
          </div>
          <h1 className="font-display font-black text-5xl mb-4">Bringing the World's Best Electronics to You</h1>
          <p className="text-brand-200 text-lg leading-relaxed">
            Cictehro was founded with a simple mission: make premium electronics accessible to everyone, everywhere. From Nairobi to New York, we deliver authentic products at fair prices.
          </p>
        </div>
      </div>

      <div className="container-x py-16 max-w-5xl">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {STATS.map(({icon,value,label})=>(
            <div key={label} className="bg-white rounded-2xl border border-gray-100 p-6 text-center">
              <div className="w-12 h-12 bg-brand-50 text-brand-600 rounded-2xl flex items-center justify-center mx-auto mb-3">{icon}</div>
              <p className="font-display font-black text-3xl text-gray-900">{value}</p>
              <p className="text-sm text-gray-500 mt-1">{label}</p>
            </div>
          ))}
        </div>

        {/* Story */}
        <div className="grid md:grid-cols-2 gap-10 items-center mb-16">
          <div>
            <h2 className="font-display font-bold text-3xl text-gray-900 mb-4">Our Story</h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>Founded in 2020 in Nairobi, Kenya, Cictehro started as a small online shop selling refurbished smartphones. Today, we're one of Africa's fastest-growing electronics marketplaces, serving customers in over 150 countries.</p>
              <p>We believe everyone deserves access to genuine, high-quality electronics — regardless of where they live. Our platform connects buyers directly with verified sellers and official brand partners to ensure authenticity at every step.</p>
              <p>From flagship smartphones to professional cameras, gaming rigs to smart home devices — Cictehro is your one-stop destination for all things tech.</p>
            </div>
            <Link to="/sell" className="btn-primary mt-6 inline-flex">Join Us as a Seller</Link>
          </div>
          <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=700&q=80&fit=crop"
            alt="Team" className="rounded-2xl shadow-xl w-full h-64 md:h-80 object-cover"/>
        </div>

        {/* Team */}
        <div className="mb-16">
          <h2 className="font-display font-bold text-3xl text-gray-900 mb-8 text-center">Meet the Team</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {TEAM.map(({name,role,img})=>(
              <div key={name} className="bg-white rounded-2xl border border-gray-100 p-5 text-center">
                <img src={img} alt={name} className="w-20 h-20 rounded-full object-cover mx-auto mb-3"/>
                <p className="font-semibold text-gray-900">{name}</p>
                <p className="text-xs text-gray-500 mt-0.5">{role}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Values */}
        <div className="bg-brand-700 text-white rounded-2xl p-8 text-center">
          <h2 className="font-display font-bold text-2xl mb-2">Our Values</h2>
          <p className="text-brand-200 mb-6">Everything we do is guided by these principles</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {["Authenticity","Accessibility","Reliability","Innovation"].map(v=>(
              <div key={v} className="bg-white/10 rounded-2xl py-4 px-3">
                <p className="font-bold text-amber-300 text-lg">{v}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
