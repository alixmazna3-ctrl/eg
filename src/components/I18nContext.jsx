import { createContext, useContext, useState, useEffect } from "react";

export const I18nContext = createContext(null);

const translations = {
  en: () => import("../i18n/en.json"),
  ar: () => import("../i18n/ar.json"),
  fr: () => import("../i18n/fr.json"),
};

export function I18nProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("egos-lang");
      if (saved && ["en","ar","fr"].includes(saved)) return saved;
    }
    return "en";
  });
  const [dict, setDict] = useState({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    translations[lang]().then((mod) => {
      setDict(mod.default || mod);
      setLoaded(true);
    });
    if (typeof window !== "undefined") {
      localStorage.setItem("egos-lang", lang);
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
      document.body.classList.toggle("rtl", lang === "ar");
    }
  }, [lang]);

  const setLang = (l) => setLangState(l);

  const t = (key) => {
    const keys = key.split(".");
    let val = dict;
    for (const k of keys) {
      if (val && typeof val === "object" && k in val) val = val[k];
      else return key;
    }
    return val;
  };

  return (
    <I18nContext.Provider value={{ lang, setLang, t, dir: lang === "ar" ? "rtl" : "ltr" }}>
      {loaded ? children : <div className="min-h-screen bg-egos-dark" />}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
