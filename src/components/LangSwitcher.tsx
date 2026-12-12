"use client";

import React, { useState, useRef, useEffect } from "react";
import { Globe2, ChevronDown } from "lucide-react";
import { useLang } from "./LangContext";
import type { Lang } from "@/lib/translations";

const LANGS: { code: Lang; label: string; native: string }[] = [
  { code: "en", label: "English", native: "English" },
  { code: "ur", label: "Urdu", native: "اردو" },
  { code: "ar", label: "Arabic", native: "العربية" },
];

export default function LangSwitcher() {
  const { lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const current = LANGS.find((l) => l.code === lang) ?? LANGS[0];

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-emerald-200 bg-white text-sm font-semibold text-emerald-900 hover:bg-emerald-50 transition-colors"
        aria-label="Select language"
      >
        <Globe2 className="w-4 h-4 text-emerald-700" />
        <span>{current.native}</span>
        <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-1.5 w-36 bg-white border border-emerald-100 rounded-2xl shadow-xl z-50 overflow-hidden">
          {LANGS.map((l) => (
            <button
              key={l.code}
              type="button"
              onClick={() => { setLang(l.code); setOpen(false); }}
              className={`w-full text-left px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-emerald-50 ${
                lang === l.code
                  ? "bg-emerald-700 text-white"
                  : "text-slate-800"
              }`}
            >
              {l.native}
              <span className="block text-xs font-normal opacity-70">{l.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
