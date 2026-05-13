import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

export default function NavProgress() {
  const location = useLocation();
  const [active, setActive] = useState(false);
  const [key, setKey] = useState(0);

  useEffect(() => {
    setActive(true);
    setKey(k => k + 1);
    const t = setTimeout(() => setActive(false), 650);
    return () => clearTimeout(t);
  }, [location.pathname, location.search]);

  if (!active) return null;
  return <div key={key} className="nav-progress-bar" style={{ width: 0 }} />;
}
