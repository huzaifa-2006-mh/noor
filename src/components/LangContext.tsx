"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { type Lang, tr as translate } from "@/lib/i18n";

export type { Lang };

interface LangCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
  tr: (key: string) => string;
  dir: "ltr" | "rtl";
}

const LangContext = createContext<LangCtx>({
  lang: "en",
  setLang: () => {},
  tr: (k) => k,
  dir: "ltr",
});

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("nqa_lang") as Lang | null;
      if (saved && ["en", "ur", "ar"].includes(saved)) setLangState(saved);
    } catch {}
  }, []);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("nqa_lang", l); } catch {}
  }, []);

  const tr = useCallback((key: string) => translate(lang, key), [lang]);
  const dir: "ltr" | "rtl" = lang === "en" ? "ltr" : "rtl";

  return (
    <LangContext.Provider value={{ lang, setLang, tr, dir }}>
      <div dir={dir} lang={lang} style={lang !== "en" ? { fontFamily: "'Noto Naskh Arabic', 'Amiri', serif" } : undefined}>
        {children}
      </div>
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
