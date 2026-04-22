"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { translations, defaultLang } from "./translations";

const LanguageContext = createContext(null);
const STORAGE_KEY = "ajm-lang";

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(defaultLang);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored =
      typeof window !== "undefined" ? localStorage.getItem(STORAGE_KEY) : null;
    if (stored && translations[stored]) setLangState(stored);
    setMounted(true);
  }, []);

  const setLang = (next) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
      document.documentElement.lang = next;
    } catch {}
  };

  const toggleLang = () => setLang(lang === "pt" ? "en" : "pt");

  const value = {
    lang,
    t: translations[lang],
    setLang,
    toggleLang,
    mounted,
  };

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx)
    throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
