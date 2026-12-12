import React from "react";
import { MessageCircle } from "lucide-react";
import { getSiteSettings } from "@/lib/data";
import Navbar from "./Navbar";
import Footer from "./Footer";
import GoogleTranslate from "./GoogleTranslate";

export default async function SiteShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSiteSettings();
  const waDigits = settings.whatsapp.replace(/[^0-9]/g, "");

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Google Translate hidden element (whole-site translation) */}
      <GoogleTranslate />
      <Navbar settings={settings} />
      <main className="flex-1">{children}</main>
      <Footer settings={settings} />

      {/* Floating WhatsApp Quick Connect */}
      <a
        href={`https://wa.me/${waDigits}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-3 rounded-full shadow-xl border-2 border-white transition-transform hover:scale-105 text-sm"
      >
        <MessageCircle className="w-5 h-5 fill-white/20" />
        <span className="hidden sm:inline">WhatsApp Us</span>
      </a>
    </div>
  );
}
