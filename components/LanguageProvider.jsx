
"use client";

import { createContext, useContext, useEffect, useState } from "react";

const LanguageContext = createContext(null);
const LANGUAGE_KEY = "pt-mas-invest-group-language";

export function useSiteLanguage() {
  return useContext(LanguageContext) || {
    lang: "en",
    setLang: () => {},
  };
}

export default function LanguageProvider({ children }) {
  const [lang, setLang] = useState("en");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(LANGUAGE_KEY);

      if (saved === "en" || saved === "ar") {
        setLang(saved);
      }
    } catch (_) {}

    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    try {
      window.localStorage.setItem(LANGUAGE_KEY, lang);
    } catch (_) {}
  }, [lang, ready]);

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}
