import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

/*
  Aggiornamento automatico dopo un deploy.

  Chi tiene il sito aperto (per esempio in una scheda del cellulare) continua a
  usare la versione scaricata la prima volta. Questo componente controlla ogni
  tanto /version.json e, se è uscita una versione nuova, non ricarica subito
  (interromperebbe la lettura): aspetta il primo cambio di pagina e lo fa con
  un caricamento completo, così la nuova pagina arriva già aggiornata.
*/

const CHECK_EVERY_MS = 10 * 60 * 1000; // con la scheda aperta e visibile
const RELOADED_KEY = "app-reloaded-for-version";

async function fetchLatestVersion(): Promise<string | null> {
  try {
    const response = await fetch(`/version.json?t=${Date.now()}`, {
      cache: "no-store",
    });
    if (!response.ok) return null;
    const data: { version?: string } = await response.json();
    return data.version ?? null;
  } catch {
    return null; // offline o rete instabile: si riprova al prossimo controllo
  }
}

export default function UpdateChecker() {
  const { pathname } = useLocation();
  const newVersion = useRef<string | null>(null);
  const firstRender = useRef(true);

  // Controlla quando si torna sulla scheda e, a scheda aperta, ogni 10 minuti
  useEffect(() => {
    if (!import.meta.env.PROD) return;

    const check = async () => {
      const latest = await fetchLatestVersion();
      if (latest && latest !== __APP_VERSION__) newVersion.current = latest;
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") check();
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") check();
    }, CHECK_EVERY_MS);

    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.clearInterval(timer);
    };
  }, []);

  // Al cambio di pagina, se c'è una versione nuova, carica la pagina da zero
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const latest = newVersion.current;
    if (!latest) return;

    // Protezione: una sola ricarica per versione, anche se qualcosa va storto
    if (sessionStorage.getItem(RELOADED_KEY) === latest) return;
    sessionStorage.setItem(RELOADED_KEY, latest);
    window.location.reload();
  }, [pathname]);

  return null;
}
