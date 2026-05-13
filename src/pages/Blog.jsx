import { Link } from "react-router-dom";

const POSTS = [
  {id:1,title:"The Best Smartphones of 2025: Our Complete Rankings",excerpt:"We tested over 50 phones this year. Here are the absolute best picks across every price range.",category:"Smartphones",img:"https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&q=80&fit=crop",date:"May 8, 2025",read:"8 min read"},
  {id:2,title:"MacBook vs Windows Laptops: The 2025 Comparison",excerpt:"Apple Silicon has changed the game. But are Windows laptops finally catching up? We dig deep.",category:"Laptops",img:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=80&fit=crop",date:"May 5, 2025",read:"12 min read"},
  {id:3,title:"Best Noise-Cancelling Headphones Under $300",excerpt:"You don't need to spend a fortune for great ANC. These picks prove that.",category:"Audio",img:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80&fit=crop",date:"May 2, 2025",read:"6 min read"},
  {id:4,title:"Gaming PC vs Console 2025: Which Should You Buy?",excerpt:"The age-old debate continues. We break down the real costs, games libraries, and performance.",category:"Gaming",img:"https://images.unsplash.com/photo-1538481199005-9709dbee9c0c?w=600&q=80&fit=crop",date:"April 28, 2025",read:"10 min read"},
  {id:5,title:"How to Build the Ultimate Smart Home on Any Budget",excerpt:"From $50 to $5,000 — we show you how to automate your home at every price point.",category:"Smart Home",img:"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80&fit=crop",date:"April 24, 2025",read:"15 min read"},
  {id:6,title:"OLED vs QLED vs Mini-LED: Which TV Technology Wins?",excerpt:"TV buying in 2025 is confusing. We cut through the marketing jargon.",category:"TVs",img:"https://images.unsplash.com/photo-1593784842333-a8c8e5b6e8c0?w=600&q=80&fit=crop",date:"April 20, 2025",read:"9 min read"},
];

export default function Blog() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-gradient-to-r from-brand-800 to-brand-600 text-white">
        <div className="container-x py-12">
          <h1 className="font-display font-black text-4xl mb-2">Tech Insights</h1>
          <p className="text-brand-200">Expert reviews, buying guides, and the latest in tech</p>
        </div>
      </div>
      <div className="container-x py-10 max-w-5xl">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {POSTS.map(post=>(
            <article key={post.id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg transition group">
              <img src={post.img} alt={post.title} className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-500"/>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-3">
                  <span className="badge badge-blue text-xs">{post.category}</span>
                  <span className="text-xs text-gray-400">{post.read}</span>
                </div>
                <h2 className="font-bold text-gray-900 leading-snug line-clamp-2 mb-2 group-hover:text-brand-600 transition">{post.title}</h2>
                <p className="text-sm text-gray-500 line-clamp-2">{post.excerpt}</p>
                <div className="flex items-center justify-between mt-4">
                  <span className="text-xs text-gray-400">{post.date}</span>
                  <button className="text-xs text-brand-600 font-semibold hover:underline">Read more →</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
