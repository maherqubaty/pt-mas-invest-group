
"use client";

import { createContext, useContext, useEffect, useState } from "react";

const LanguageContext = createContext(null);

export function useSiteLanguage() {
  return useContext(LanguageContext) || {
    lang: "en",
    setLang: () => {},
  };
}

export default function LanguageProvider({ children }) {
  const [lang, setLangState] = useState("en");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const savedLang = localStorage.getItem("site-language");
    const initialLang = savedLang === "ar" ? "ar" : "en";

    setLangState(initialLang);
    document.documentElement.lang = initialLang;
    document.documentElement.dir =
      initialLang === "ar" ? "rtl" : "ltr";

    setReady(true);
  }, []);

  function setLang(newLang) {
    const selectedLang = newLang === "ar" ? "ar" : "en";

    localStorage.setItem("site-language", selectedLang);
    setLangState(selectedLang);

    document.documentElement.lang = selectedLang;
    document.documentElement.dir =
      selectedLang === "ar" ? "rtl" : "ltr";
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}
