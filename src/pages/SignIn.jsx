import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Eye, EyeOff, Shield, Zap } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { isEmail } from "../utils";

export default function SignIn() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || "/";
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const set = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isEmail(form.email)) { setError("Please enter a valid email address."); return; }
    if (!form.password) { setError("Password is required."); return; }
    setLoading(true); setError("");
    try {
      await signIn(form.email, form.password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message || "Sign in failed. Please try again.");
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="bg-amber-400 text-brand-900 font-display font-black text-2xl px-3 py-1 rounded-xl">C</div>
            <span className="font-display font-black text-2xl text-white">ictehro</span>
          </Link>
          <h1 className="font-display font-bold text-2xl text-white mb-1">Welcome back!</h1>
          <p className="text-brand-200 text-sm">Sign in to your account to continue</p>
        </div>

        {/* Demo hint */}
        <div className="bg-amber-400/20 border border-amber-400/40 rounded-2xl p-3 mb-4 flex items-start gap-2">
          <Zap size={16} className="text-amber-300 shrink-0 mt-0.5" />
          <p className="text-amber-200 text-xs leading-relaxed">
            <strong>Demo:</strong> Use <code className="bg-amber-400/20 px-1 rounded">alex@demo.com</code> / <code className="bg-amber-400/20 px-1 rounded">Demo1234</code> to sign in instantly.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-8">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-2xl p-3 mb-5 flex items-center gap-2">
              ⚠️ {error}
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-4">
            <Field label="Email address">
              <input id="email" type="email" value={form.email} onChange={set("email")}
                placeholder="you@example.com" className="input" autoComplete="email" required />
            </Field>
            <Field label="Password" action={<Link to="/help" className="text-xs text-brand-600 hover:underline font-medium">Forgot password?</Link>}>
              <div className="relative">
                <input id="password" type={showPass ? "text" : "password"} value={form.password} onChange={set("password")}
                  placeholder="••••••••" className="input pr-10" autoComplete="current-password" required />
                <button type="button" onClick={() => setShowPass(v => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 transition" tabIndex={-1}>
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </Field>
            <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-600">
              <input type="checkbox" className="rounded border-gray-300" /> Remember me for 30 days
            </label>
            <button type="submit" disabled={loading}
              className="btn-primary w-full justify-center py-3 text-base rounded-2xl mt-2 disabled:opacity-60">
              {loading ? "Signing in…" : "Sign In"}
            </button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200"/></div>
            <div className="relative flex justify-center"><span className="bg-white px-3 text-xs text-gray-500">or continue with</span></div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {["Google","Apple"].map(provider => (
              <button key={provider} className="btn-secondary justify-center text-sm py-2.5 gap-2">
                <span>{provider === "Google" ? "🌐" : "🍎"}</span> {provider}
              </button>
            ))}
          </div>

          <p className="text-center text-sm text-gray-500 mt-6">
            Don't have an account?{" "}
            <Link to="/sign-up" className="text-brand-600 font-semibold hover:underline">Create one free</Link>
          </p>

          <div className="flex items-center justify-center gap-1.5 mt-4 text-xs text-gray-400">
            <Shield size={12} /> Secured with 256-bit SSL encryption
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, action, children }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <label className="text-sm font-semibold text-gray-700">{label}</label>
        {action}
      </div>
      {children}
    </div>
  );
}
