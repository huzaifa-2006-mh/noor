"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { translations, type Lang, type TranslationKey } from "@/lib/translations";

interface LangCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: TranslationKey) => string;
  dir: "ltr" | "rtl";
}

const LangContext = createContext<LangCtx>({
  lang: "en",
  setLang: () => {},
  t: (k) => translations.en[k],
  dir: "ltr",
});

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const saved = localStorage.getItem("nqa_lang") as Lang | null;
    if (saved && ["en", "ur", "ar"].includes(saved)) setLangState(saved);
  }, []);

  function setLang(l: Lang) {
    setLangState(l);
    localStorage.setItem("nqa_lang", l);
  }

  const t = (key: TranslationKey): string => {
    return (translations[lang] as Record<string, string>)[key] ?? translations.en[key];
  };

  const dir: "ltr" | "rtl" = lang === "en" ? "ltr" : "rtl";

  return (
    <LangContext.Provider value={{ lang, setLang, t, dir }}>
      <div dir={dir} className={lang !== "en" ? "font-urdu" : ""}>
        {children}
      </div>
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
