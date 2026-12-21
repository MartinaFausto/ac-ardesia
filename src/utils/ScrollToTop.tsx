import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// A ogni cambio di pagina torna in cima; se il link punta a una sezione
// (/products#stairs) scorre invece fino a quella sezione.
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    // Aspetta che la nuova pagina sia disegnata prima di cercare la sezione
    const timer = window.setTimeout(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView({ block: "start" });
    }, 50);
    return () => window.clearTimeout(timer);
  }, [pathname, hash]);

  return null;
}
