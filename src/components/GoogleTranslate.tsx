"use client";

import React, { useEffect, useRef } from "react";
import { useLang, type Lang } from "./LangContext";

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: {
      translate?: {
        TranslateElement?: new (
          opts: { pageLanguage: string; includedLanguages: string; autoDisplay: boolean; layout: number },
          element: string
        ) => void;
      };
    };
  }
}

const GT_LANG: Record<Lang, string> = { en: "en", ur: "ur", ar: "ar" };

function hideGoogleBar() {
  // Remove the top bar Google injects by pushing body down
  const style = document.getElementById("gt-hide-style");
  if (!style) {
    const s = document.createElement("style");
    s.id = "gt-hide-style";
    s.textContent = `
      .goog-te-banner-frame { display:none!important; }
      body { top:0!important; }
      .goog-te-gadget { display:none!important; }
      #goog-gt-tt, .goog-tooltip { display:none!important; }
      .goog-te-balloon-frame { display:none!important; }
      .goog-text-highlight { background:none!important; box-shadow:none!important; }
    `;
    document.head.appendChild(s);
  }
  // Also force body top to 0
  document.body.style.top = "0px";
}

export default function GoogleTranslate() {
  const { lang } = useLang();
  const initialized = useRef(false);

  // Initialize widget once
  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    hideGoogleBar();

    window.googleTranslateElementInit = function () {
      const TE = window.google?.translate?.TranslateElement;
      if (!TE) return;
      new TE(
        { pageLanguage: "en", includedLanguages: "en,ur,ar", autoDisplay: false, layout: 0 },
        "google_translate_element"
      );
      hideGoogleBar();
    };

    if (!document.getElementById("gt-script")) {
      const s = document.createElement("script");
      s.id = "gt-script";
      s.src = "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      s.async = true;
      document.head.appendChild(s);
    }

    // Keep hiding bar if it appears later
    const obs = new MutationObserver(hideGoogleBar);
    obs.observe(document.body, { childList: true, subtree: false });
    return () => obs.disconnect();
  }, []);

  // Switch language when lang changes
  useEffect(() => {
    const targetLang = GT_LANG[lang];

    function trySwitch() {
      const combo = document.querySelector(".goog-te-combo") as HTMLSelectElement | null;
      if (combo) {
        combo.value = targetLang;
        combo.dispatchEvent(new Event("change"));
        hideGoogleBar();
        return true;
      }
      return false;
    }

    if (!trySwitch()) {
      // Widget not ready yet — retry after script loads
      let tries = 0;
      const id = setInterval(() => {
        tries++;
        if (trySwitch() || tries > 20) clearInterval(id);
      }, 300);
    }
  }, [lang]);

  return <div id="google_translate_element" style={{ display: "none" }} aria-hidden="true" />;
}
