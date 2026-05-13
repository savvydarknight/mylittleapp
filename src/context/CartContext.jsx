import { createContext, useContext, useReducer, useEffect, useState } from "react";
import { storage, uuid } from "../utils";

const CartContext = createContext(null);

function reducer(state, action) {
  switch(action.type) {
    case "INIT": return action.items;
    case "ADD": {
      const key = action.item.variantKey || action.item.id;
      const ex = state.find(i=>(i.variantKey||i.id)===key);
      if(ex) return state.map(i=>(i.variantKey||i.id)===key?{...i,qty:i.qty+(action.item.qty||1)}:i);
      return [...state,{...action.item,qty:action.item.qty||1,cartId:uuid()}];
    }
    case "REMOVE": return state.filter(i=>i.cartId!==action.cartId);
    case "UPDATE_QTY": return state.map(i=>i.cartId===action.cartId?{...i,qty:Math.max(1,action.qty)}:i);
    case "CLEAR": return [];
    default: return state;
  }
}

export function CartProvider({children}) {
  const [items,dispatch] = useReducer(reducer,[]);
  const [open,setOpen] = useState(false);

  useEffect(()=>{
    const saved = storage.get("cictehro_cart",[]);
    if(saved.length) dispatch({type:"INIT",items:saved});
  },[]);

  useEffect(()=>{ storage.set("cictehro_cart",items); },[items]);

  const subtotal = items.reduce((s,i)=>s+i.price*i.qty,0);
  const count = items.reduce((s,i)=>s+i.qty,0);
  const shipping = subtotal>=50?0:5.99;
  const total = subtotal+shipping;
  const savings = items.reduce((s,i)=>s+(i.originalPrice?(i.originalPrice-i.price)*i.qty:0),0);

  const add = (item) => { dispatch({type:"ADD",item}); setOpen(true); };
  const remove = (cartId) => dispatch({type:"REMOVE",cartId});
  const updateQty = (cartId,qty) => dispatch({type:"UPDATE_QTY",cartId,qty});
  const clear = () => dispatch({type:"CLEAR"});

  return (
    <CartContext.Provider value={{items,dispatch,add,remove,updateQty,clear,subtotal,total,shipping,count,savings,open,setOpen}}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if(!ctx) throw new Error("useCart must be inside CartProvider");
  return ctx;
};
