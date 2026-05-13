import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { storage, uuid } from "../utils";

const AuthContext = createContext(null);

const DEMO_USERS = [
  { id:"u1", name:"Alex Johnson", email:"alex@demo.com", password:"Demo1234", avatar:"", phone:"+1 555-0101", addresses:[], orders:[], wishlist:[] },
];

export function AuthProvider({children}) {
  const [user,setUser] = useState(null);
  const [loading,setLoading] = useState(true);
  const [wishlist,setWishlist] = useState([]);

  useEffect(()=>{
    const saved = storage.get("cictehro_user");
    const wl = storage.get("cictehro_wishlist",[]);
    if(saved) setUser(saved);
    setWishlist(wl);
    setLoading(false);
  },[]);

  const signIn = useCallback(async(email,password) => {
    await new Promise(r=>setTimeout(r,600));
    const found = DEMO_USERS.find(u=>u.email===email&&u.password===password);
    if(!found) throw new Error("Invalid email or password");
    const {password:_,...safe} = found;
    setUser(safe);
    storage.set("cictehro_user",safe);
    return safe;
  },[]);

  const signUp = useCallback(async({name,email,password}) => {
    await new Promise(r=>setTimeout(r,800));
    if(DEMO_USERS.find(u=>u.email===email)) throw new Error("Email already registered");
    const newUser = { id:uuid(), name, email, avatar:"", phone:"", addresses:[], orders:[], wishlist:[] };
    DEMO_USERS.push({...newUser,password});
    setUser(newUser);
    storage.set("cictehro_user",newUser);
    return newUser;
  },[]);

  const signOut = useCallback(()=>{
    setUser(null);
    storage.remove("cictehro_user");
  },[]);

  const updateProfile = useCallback((updates)=>{
    const updated = {...user,...updates};
    setUser(updated);
    storage.set("cictehro_user",updated);
  },[user]);

  const toggleWishlist = useCallback((productId)=>{
    setWishlist(prev=>{
      const next = prev.includes(productId)?prev.filter(i=>i!==productId):[...prev,productId];
      storage.set("cictehro_wishlist",next);
      return next;
    });
  },[]);

  const isWishlisted = useCallback((id)=>wishlist.includes(id),[wishlist]);

  return (
    <AuthContext.Provider value={{user,loading,signIn,signUp,signOut,updateProfile,wishlist,toggleWishlist,isWishlisted}}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if(!ctx) throw new Error("useAuth must be inside AuthProvider");
  return ctx;
};
