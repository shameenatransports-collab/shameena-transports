import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { clientLogger } from "./lib/client-logger.ts";
import { initAnalytics } from "./lib/analytics.ts";
import { lang } from "./i18n/lang.ts";
import { setDictionary } from "./i18n/translate.ts";

// Install global error / rejection / console capture as early as possible.
clientLogger.install();

// Loads gtag.js with the real GA4 Measurement ID (from the Lovable connector
// env var). Consent Mode v2 defaults are already denied in index.html.
initAnalytics();

async function start() {
  // Tamil text loads only for Tamil pages. If it cannot load, the page still opens in English.
  const tamil = lang === "ta" ? await import("./i18n/ta.json").catch(() => null) : null;
  if (tamil) {
    setDictionary(tamil.default);
    document.documentElement.lang = "ta-IN";
    document.querySelector('meta[property="og:locale"]')?.setAttribute("content", "ta_IN");
    document.querySelector('meta[http-equiv="content-language"]')?.setAttribute("content", "ta-IN");
    document.querySelector('meta[name="language"]')?.setAttribute("content", "Tamil");
    const font = document.createElement("link");
    font.rel = "stylesheet";
    font.href = "https://fonts.googleapis.com/css2?family=Noto+Sans+Tamil:wght@400;500;600;700&display=swap";
    document.head.appendChild(font);
  }
  createRoot(document.getElementById("root")!).render(<App />);
}

void start();
