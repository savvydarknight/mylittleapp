import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Shield, Check, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { isEmail, isStrongPassword } from "../utils";

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" xmlns="http://www.w3.org/2000/svg">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
      <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.7 9.05 7.42c1.29.07 2.18.73 2.94.75.98-.19 1.92-.87 2.98-.79 1.27.1 2.22.63 2.85 1.58-2.63 1.57-2.17 5.03.48 6.05-.57 1.59-1.32 3.17-2.25 4.27zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
    </svg>
  );
}

export default function SignUp() {
  const { signUp } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name:"", email:"", password:"", confirm:"" });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const set = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }));

  const pwChecks = [
    { label:"At least 8 characters",      ok: form.password.length >= 8 },
    { label:"At least one uppercase letter", ok: /[A-Z]/.test(form.password) },
    { label:"At least one number",         ok: /[0-9]/.test(form.password) },
  ];
  const pwStrength = pwChecks.filter(c => c.ok).length;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim())              { setError("Please enter your full name."); return; }
    if (!isEmail(form.email))           { setError("Please enter a valid email address."); return; }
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
            <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-2xl p-3 mb-5 flex items-center gap-2">
              <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 shrink-0 text-red-500"><path fillRule="evenodd" d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.458-1.515-2.625L8.485 2.495zM10 5a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 0110 5zm0 9a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd"/></svg>
              {error}
            </div>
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
            <button className="btn-secondary justify-center text-sm py-2.5 gap-2">
              <GoogleIcon /> Google
            </button>
            <button className="btn-secondary justify-center text-sm py-2.5 gap-2">
              <AppleIcon /> Apple
            </button>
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
