import { Component } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastProvider } from "./components/common/Toast";
import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import CartDrawer from "./components/cart/CartDrawer";
import Home from "./pages/Home";
import Search from "./pages/Search";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import Account from "./pages/Account";
import Orders from "./pages/Orders";
import Wishlist from "./pages/Wishlist";
import CategoryPage from "./pages/CategoryPage";
import Deals from "./pages/Deals";
import TrackOrder from "./pages/TrackOrder";
import Help from "./pages/Help";
import About from "./pages/About";
import Blog from "./pages/Blog";
import Compare from "./pages/Compare";
import Sell from "./pages/Sell";
import NotFound from "./pages/NotFound";
import NavProgress from "./components/common/NavProgress";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  componentDidCatch(error, info) {
    console.error("App crashed:", error, info.componentStack);
  }
  render() {
    if (this.state.error) {
      return (
        <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 16, padding: 24, fontFamily: "sans-serif" }}>
          <div style={{ fontSize: 48 }}>⚠️</div>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: "#111" }}>Something went wrong</h2>
          <pre style={{ background: "#f3f4f6", padding: 16, borderRadius: 8, fontSize: 12, maxWidth: 600, overflow: "auto", color: "#ef4444" }}>
            {this.state.error.message}
          </pre>
          <button
            onClick={() => { this.setState({ error: null }); window.location.href = "/"; }}
            style={{ padding: "10px 24px", background: "#2563eb", color: "#fff", border: "none", borderRadius: 8, cursor: "pointer", fontWeight: 600 }}>
            Reload App
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AuthProvider>
          <CartProvider>
            <ToastProvider>
              <NavProgress />
              <Routes>
                {/* Auth pages — no header or footer */}
                <Route path="/sign-in" element={<SignIn />} />
                <Route path="/sign-up" element={<SignUp />} />

                {/* All other pages — with header and footer */}
                <Route path="*" element={
                  <div className="flex flex-col min-h-screen bg-gray-50">
                    <Header />
                    <main className="flex-1">
                      <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/search" element={<Search />} />
                        <Route path="/product/:slug" element={<Product />} />
                        <Route path="/category/:id" element={<CategoryPage />} />
                        <Route path="/cart" element={<Cart />} />
                        <Route path="/checkout" element={<Checkout />} />
                        <Route path="/account" element={<Account />} />
                        <Route path="/orders" element={<Orders />} />
                        <Route path="/wishlist" element={<Wishlist />} />
                        <Route path="/deals" element={<Deals />} />
                        <Route path="/track" element={<TrackOrder />} />
                        <Route path="/help" element={<Help />} />
                        <Route path="/contact" element={<Help />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/blog" element={<Blog />} />
                        <Route path="/compare" element={<Compare />} />
                        <Route path="/sell" element={<Sell />} />
                        <Route path="/privacy" element={<StaticPage title="Privacy Policy" />} />
                        <Route path="/terms" element={<StaticPage title="Terms of Use" />} />
                        <Route path="/returns" element={<StaticPage title="Returns & Refunds" />} />
                        <Route path="/shipping" element={<StaticPage title="Shipping Information" />} />
                        <Route path="*" element={<NotFound />} />
                      </Routes>
                    </main>
                    <Footer />
                    <CartDrawer />
                  </div>
                } />
              </Routes>
            </ToastProvider>
          </CartProvider>
        </AuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

function StaticPage({ title }) {
  const CONTENT = {
    "Privacy Policy": "We at Cictehro are committed to protecting your privacy. We collect only the information necessary to process your orders and improve your experience. Your personal data is never sold to third parties. We use industry-standard encryption (TLS/SSL) for all data transmission. You have the right to access, correct, or delete your personal data at any time by contacting our privacy team. We comply fully with GDPR, CCPA, and all applicable data protection regulations worldwide.",
    "Terms of Use": "By using Cictehro, you agree to these terms. You must be 18+ to purchase. All prices are in USD unless otherwise stated. We reserve the right to cancel orders if pricing errors occur. Products are sold subject to availability. Intellectual property on this site belongs to Cictehro Inc. or respective brand owners. Disputes are governed by the laws of the jurisdiction where Cictehro Inc. is registered.",
    "Returns & Refunds": "We offer a 30-day hassle-free return policy on all products. Items must be returned in original condition and packaging. Electronics may be subject to a restocking fee if opened. To initiate a return, go to Orders > Return Item. Refunds are processed within 5–7 business days to your original payment method. Damaged or defective items are replaced at no cost. Free return shipping on all orders.",
    "Shipping Information": "Cictehro ships globally to over 150 countries. Standard shipping (5–10 business days) is free on orders over $50. Express shipping (2–3 business days) is available for $9.99. Same-day delivery is available in select cities. All orders are insured and tracked. Import duties may apply for international orders and are the buyer's responsibility. We partner with DHL, FedEx, and UPS for reliable delivery.",
  };
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container-x max-w-3xl">
        <h1 className="font-display text-3xl font-bold text-gray-900 mb-2">{title}</h1>
        <p className="text-sm text-gray-500 mb-8">Last updated: January 2025</p>
        <div className="card p-8">
          <p className="text-gray-700 leading-relaxed text-base">{CONTENT[title] || "Content coming soon."}</p>
          <div className="mt-8 pt-8 border-t border-gray-100">
            <p className="text-sm text-gray-500">Questions? <a href="/help" className="text-brand-600 hover:underline">Contact our support team</a>.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
