import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Shield, Check, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { isEmail, isStrongPassword } from "../utils";

export default function SignUp() {
  const { signUp } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name:"", email:"", password:"", confirm:"" });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const set = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }));

  const pwChecks = [
    { label:"At least 8 characters", ok: form.password.length >= 8 },
    { label:"At least one uppercase letter", ok: /[A-Z]/.test(form.password) },
    { label:"At least one number", ok: /[0-9]/.test(form.password) },
  ];
  const pwStrength = pwChecks.filter(c => c.ok).length;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) { setError("Please enter your full name."); return; }
    if (!isEmail(form.email)) { setError("Please enter a valid email address."); return; }
    if (!isStrongPassword(form.password)) { setError("Password doesn't meet requirements."); return; }
    if (form.password !== form.confirm) { setError("Passwords do not match."); return; }
    setLoading(true); setError("");
    try {
      await signUp({ name: form.name, email: form.email, password: form.password });
      navigate("/");
    } catch (err) {
      setError(err.message || "Registration failed. Please try again.");
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="bg-amber-400 text-brand-900 font-display font-black text-2xl px-3 py-1 rounded-xl">C</div>
            <span className="font-display font-black text-2xl text-white">ictehro</span>
          </Link>
          <h1 className="font-display font-bold text-2xl text-white mb-1">Create your account</h1>
          <p className="text-brand-200 text-sm">Join millions of happy customers worldwide</p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-8">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-2xl p-3 mb-5">⚠️ {error}</div>
          )}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full name</label>
              <input value={form.name} onChange={set("name")} className="input" placeholder="John Doe" autoComplete="name" required />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email address</label>
              <input type="email" value={form.email} onChange={set("email")} className="input" placeholder="you@example.com" autoComplete="email" required />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Password</label>
              <div className="relative">
                <input type={showPass ? "text" : "password"} value={form.password} onChange={set("password")}
                  className="input pr-10" placeholder="Min. 8 characters" autoComplete="new-password" required />
                <button type="button" onClick={() => setShowPass(v => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 transition" tabIndex={-1}>
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {/* Strength bar */}
              {form.password && (
                <div className="mt-2">
                  <div className="flex gap-1 mb-1.5">
                    {[0,1,2].map(i => (
                      <div key={i} className={`h-1 flex-1 rounded-full transition-all ${i < pwStrength ? pwStrength===1?"bg-red-400":pwStrength===2?"bg-amber-400":"bg-green-500" : "bg-gray-200"}`} />
                    ))}
                  </div>
                  <div className="space-y-0.5">
                    {pwChecks.map(c => (
                      <p key={c.label} className={`text-xs flex items-center gap-1.5 ${c.ok ? "text-green-600" : "text-gray-400"}`}>
                        {c.ok ? <Check size={10}/> : <X size={10}/>} {c.label}
                      </p>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Confirm password</label>
              <input type="password" value={form.confirm} onChange={set("confirm")}
                className={`input ${form.confirm && form.confirm !== form.password ? "border-red-400 focus:border-red-400 focus:ring-red-100" : ""}`}
                placeholder="Repeat your password" autoComplete="new-password" required />
              {form.confirm && form.confirm !== form.password && <p className="text-xs text-red-500 mt-1">Passwords do not match</p>}
            </div>
            <p className="text-xs text-gray-500 leading-relaxed">
              By creating an account, you agree to our{" "}
              <Link to="/terms" className="text-brand-600 hover:underline">Terms of Use</Link> and{" "}
              <Link to="/privacy" className="text-brand-600 hover:underline">Privacy Policy</Link>.
            </p>
            <button type="submit" disabled={loading}
              className="btn-primary w-full justify-center py-3 text-base rounded-2xl mt-2 disabled:opacity-60">
              {loading ? "Creating account…" : "Create Account — It's Free"}
            </button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200"/></div>
            <div className="relative flex justify-center"><span className="bg-white px-3 text-xs text-gray-500">or sign up with</span></div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {["Google","Apple"].map(p => (
              <button key={p} className="btn-secondary justify-center text-sm py-2.5">
                <span>{p === "Google" ? "🌐" : "🍎"}</span> {p}
              </button>
            ))}
          </div>
          <p className="text-center text-sm text-gray-500 mt-6">
            Already have an account?{" "}
            <Link to="/sign-in" className="text-brand-600 font-semibold hover:underline">Sign in</Link>
          </p>
          <div className="flex items-center justify-center gap-1.5 mt-4 text-xs text-gray-400">
            <Shield size={12} /> Your data is encrypted and never sold
          </div>
        </div>
      </div>
    </div>
  );
}
