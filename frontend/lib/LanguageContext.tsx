"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Language, translations, TranslationKeys } from "./translations";

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: TranslationKeys;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: "EN",
  setLang: () => {},
  t: translations.EN,
  isRTL: false,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>("EN");

  useEffect(() => {
    const saved = localStorage.getItem("querymind-lang") as Language | null;
    if (saved && (saved === "EN" || saved === "FR" || saved === "AR")) {
      applyLang(saved);
      setLangState(saved);
    }
  }, []);

  const applyLang = (l: Language) => {
    const html = document.documentElement;
    html.setAttribute("lang", l.toLowerCase());
    html.setAttribute("dir", l === "AR" ? "rtl" : "ltr");
  };

  const setLang = (l: Language) => {
    setLangState(l);
    applyLang(l);
    localStorage.setItem("querymind-lang", l);
  };

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        t: translations[lang],
        isRTL: lang === "AR",
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
