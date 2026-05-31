import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Package, Heart, MapPin, Shield, Bell, LogOut, Edit2, Check } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const TABS = [
  {id:"profile",icon:<User size={16}/>,label:"Profile"},
  {id:"orders",icon:<Package size={16}/>,label:"Orders"},
  {id:"addresses",icon:<MapPin size={16}/>,label:"Addresses"},
  {id:"security",icon:<Shield size={16}/>,label:"Security"},
  {id:"notifications",icon:<Bell size={16}/>,label:"Notifications"},
];

export default function Account() {
  const { user, signOut, updateProfile } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState("profile");
  const [editing, setEditing] = useState(false);
  const displayName = user?.user_metadata?.name || user?.email?.split("@")[0] || "User";
  const [form, setForm] = useState({ name: displayName, email: user?.email||"", phone: user?.phone||"" });
  const [saved, setSaved] = useState(false);

  if (!user) return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <User size={64} className="text-gray-200 mx-auto mb-4"/>
        <h2 className="font-display font-bold text-2xl mb-2 text-gray-900">Sign in to access your account</h2>
        <Link to="/sign-in" className="btn-primary mt-4">Sign In</Link>
      </div>
    </div>
  );

  const handleSave = () => {
    updateProfile(form);
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container-x py-8">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-16 h-16 rounded-2xl bg-brand-100 flex items-center justify-center font-display font-black text-brand-700 text-3xl">
            {displayName[0]}
          </div>
          <div>
            <h1 className="font-display font-bold text-2xl text-gray-900">{displayName}</h1>
            <p className="text-gray-500 text-sm">{user.email}</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-[220px_1fr] gap-6">
          {/* Sidebar */}
          <aside className="space-y-1">
            {TABS.map(t => (
              <button key={t.id} onClick={() => setTab(t.id)}
                className={`w-full text-left flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition ${tab===t.id?"bg-brand-600 text-white":"text-gray-700 hover:bg-white hover:shadow-sm"}`}>
                {t.icon} {t.label}
              </button>
            ))}
            <button onClick={() => { signOut(); navigate("/"); }}
              className="w-full text-left flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition mt-4">
              <LogOut size={16}/> Sign Out
            </button>
          </aside>

          {/* Content */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            {tab === "profile" && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-display font-bold text-xl text-gray-900">Personal Information</h2>
                  {!editing ? (
                    <button onClick={() => setEditing(true)} className="btn-secondary text-sm py-2 gap-2"><Edit2 size={14}/> Edit</button>
                  ) : (
                    <div className="flex gap-2">
                      <button onClick={() => setEditing(false)} className="btn-secondary text-sm py-2">Cancel</button>
                      <button onClick={handleSave} className="btn-primary text-sm py-2"><Check size={14}/> Save</button>
                    </div>
                  )}
                </div>
                {saved && <div className="bg-green-50 border border-green-200 text-green-700 text-sm rounded-xl p-3 mb-4 flex items-center gap-2"><Check size={14}/> Profile updated successfully!</div>}
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    {label:"Full Name",key:"name",type:"text"},
                    {label:"Email Address",key:"email",type:"email"},
                    {label:"Phone Number",key:"phone",type:"tel"},
                  ].map(({label,key,type}) => (
                    <div key={key} className={key==="phone"?"sm:col-span-2":""}>
                      <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">{label}</label>
                      {editing ? (
                        <input type={type} value={form[key]} onChange={e=>setForm(p=>({...p,[key]:e.target.value}))} className="input"/>
                      ) : (
                        <p className="text-gray-900 font-medium py-2.5 border-b border-gray-100">{form[key]||<span className="text-gray-400 font-normal">Not set</span>}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
            {tab === "orders" && (
              <div>
                <h2 className="font-display font-bold text-xl text-gray-900 mb-4">My Orders</h2>
                <Link to="/orders" className="btn-primary">View All Orders</Link>
              </div>
            )}
            {tab === "addresses" && (
              <div>
                <h2 className="font-display font-bold text-xl text-gray-900 mb-4">Saved Addresses</h2>
                <div className="border-2 border-dashed border-gray-200 rounded-2xl p-8 text-center text-gray-500">
                  <MapPin size={40} className="mx-auto mb-3 text-gray-300"/>
                  <p className="font-medium mb-1">No saved addresses</p>
                  <p className="text-sm">Add an address to speed up checkout</p>
                  <button className="btn-primary mt-4">Add Address</button>
                </div>
              </div>
            )}
            {tab === "security" && (
              <div className="space-y-4">
                <h2 className="font-display font-bold text-xl text-gray-900 mb-4">Security Settings</h2>
                <div className="card p-4 flex items-center justify-between">
                  <div><p className="font-semibold text-gray-900">Password</p><p className="text-sm text-gray-500">Last changed 30 days ago</p></div>
                  <button className="btn-secondary text-sm py-2">Change Password</button>
                </div>
                <div className="card p-4 flex items-center justify-between">
                  <div><p className="font-semibold text-gray-900">Two-Factor Authentication</p><p className="text-sm text-gray-500">Add an extra layer of security</p></div>
                  <button className="btn-primary text-sm py-2">Enable 2FA</button>
                </div>
              </div>
            )}
            {tab === "notifications" && (
              <div className="space-y-4">
                <h2 className="font-display font-bold text-xl text-gray-900 mb-4">Notification Preferences</h2>
                {[
                  {label:"Order Updates",sub:"Shipping and delivery notifications",on:true},
                  {label:"Deals & Promotions",sub:"Flash sales and exclusive offers",on:true},
                  {label:"Price Drop Alerts",sub:"When wishlisted items go on sale",on:false},
                  {label:"Newsletter",sub:"Weekly tech news and reviews",on:false},
                ].map(({label,sub,on}) => (
                  <div key={label} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                    <div><p className="font-medium text-gray-900">{label}</p><p className="text-xs text-gray-500 mt-0.5">{sub}</p></div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked={on} className="sr-only peer"/>
                      <div className="w-11 h-6 bg-gray-200 peer-focus:ring-4 peer-focus:ring-brand-100 rounded-full peer peer-checked:bg-brand-600 peer-checked:after:translate-x-5 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"/>
                    </label>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
