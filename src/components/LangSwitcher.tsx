"use client";

import React, { useState, useRef, useEffect } from "react";
import { Globe2, ChevronDown } from "lucide-react";

type LangOption = { code: string; label: string; gtCode: string };

const LANGS: LangOption[] = [
  { code: "en", label: "English", gtCode: "en" },
  { code: "ur", label: "اردو", gtCode: "ur" },
  { code: "ar", label: "العربية", gtCode: "ar" },
];

function setCookie(name: string, value: string) {
  document.cookie = `${name}=${value}; path=/`;
  document.cookie = `${name}=${value}; path=/; domain=${window.location.hostname}`;
}

export default function LangSwitcher() {
  const [current, setCurrent] = useState<LangOption>(LANGS[0]);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem("nqa_lang");
    const found = LANGS.find((l) => l.code === saved);
    if (found) setCurrent(found);

    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  function selectLang(lang: LangOption) {
    setCurrent(lang);
    localStorage.setItem("nqa_lang", lang.code);
    setOpen(false);

    if (lang.gtCode === "en") {
      setCookie("googtrans", "/en/en");
    } else {
      setCookie("googtrans", `/en/${lang.gtCode}`);
    }

    const selectEl = document.querySelector(
      ".goog-te-combo"
    ) as HTMLSelectElement | null;
    if (selectEl) {
      selectEl.value = lang.gtCode;
      selectEl.dispatchEvent(new Event("change"));
    } else {
      window.location.reload();
    }
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-emerald-200 bg-white text-sm font-semibold text-emerald-900 hover:bg-emerald-50 transition-colors"
        aria-label="Select language"
      >
        <Globe2 className="w-4 h-4 text-emerald-700" />
        <span>{current.label}</span>
        <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-1.5 w-36 bg-white border border-emerald-100 rounded-2xl shadow-xl z-50 overflow-hidden">
          {LANGS.map((l) => (
            <button
              key={l.code}
              type="button"
              onClick={() => selectLang(l)}
              className={`w-full text-left px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-emerald-50 ${
                current.code === l.code
                  ? "bg-emerald-700 text-white"
                  : "text-slate-800"
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
