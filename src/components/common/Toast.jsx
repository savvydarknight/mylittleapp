import { createContext, useContext, useState, useCallback } from "react";
import { CheckCircle, XCircle, Info, X } from "lucide-react";
import { cn, uuid } from "../../utils";

const ToastCtx = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const add = useCallback((msg, type = "success", duration = 3000) => {
    const id = uuid();
    setToasts(p => [...p, { id, msg, type }]);
    setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), duration);
  }, []);

  const remove = (id) => setToasts(p => p.filter(t => t.id !== id));

  const ICONS = { success: <CheckCircle size={16} />, error: <XCircle size={16} />, info: <Info size={16} /> };
  const COLORS = { success: "bg-green-600", error: "bg-red-600", info: "bg-brand-600" };

  return (
    <ToastCtx.Provider value={add}>
      {children}
      <div className="fixed bottom-4 right-4 z-[200] flex flex-col gap-2 max-w-xs w-full pointer-events-none">
        {toasts.map(t => (
          <div key={t.id}
            className={cn("flex items-center gap-3 px-4 py-3 rounded-2xl text-white text-sm shadow-2xl pointer-events-auto animate-slide-up", COLORS[t.type])}>
            {ICONS[t.type]}
            <span className="flex-1">{t.msg}</span>
            <button onClick={() => remove(t.id)} className="opacity-70 hover:opacity-100 transition"><X size={14} /></button>
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}

export const useToast = () => {
  const ctx = useContext(ToastCtx);
  if (!ctx) throw new Error("useToast must be inside ToastProvider");
  return ctx;
};
