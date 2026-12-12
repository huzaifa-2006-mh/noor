"use client";

import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, MessageCircle, ShieldCheck, Award } from "lucide-react";
import type { SiteSettingsRow } from "@/lib/data";
import { useLang } from "./LangContext";

export default function Footer({ settings }: { settings: SiteSettingsRow }) {
  const waDigits = settings.whatsapp.replace(/[^0-9]/g, "");
  const { t } = useLang();

  return (
    <footer className="bg-emerald-950 text-emerald-50 border-t-4 border-amber-500/80 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-amber-400/70 bg-white shrink-0">
                <img
                  src="/images/logo.jpg"
                  alt={settings.academy_name}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-white">{settings.academy_name}</h3>
                <p className="text-xs text-emerald-300 font-medium">نُور القُرْآن أَكَادِيمِي</p>
              </div>
            </div>
            <p className="text-sm text-emerald-100/85 leading-relaxed">{settings.footer_about}</p>
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-amber-300 bg-emerald-900/70 border border-emerald-800 px-3 py-1.5 rounded-full">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>Hifz • Nazra • Ahadis Specialists</span>
              </div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-amber-300 bg-emerald-900/70 border border-emerald-800 px-3 py-1.5 rounded-full">
                <Award className="w-4 h-4 shrink-0" />
                <span>{t("cert_title")}</span>
              </div>
            </div>
          </div>

          {/* Courses */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-amber-300 mb-4">
              {t("footer_programs")}
            </h4>
            <ul className="space-y-2.5 text-sm text-emerald-100/85">
              <li><Link href="/courses/hifz" className="hover:text-white transition-colors">{t("footer_hifz")}</Link></li>
              <li><Link href="/courses/nazra" className="hover:text-white transition-colors">{t("footer_nazra")}</Link></li>
              <li><Link href="/courses#noorani-qaida" className="hover:text-white transition-colors">{t("footer_qaida")}</Link></li>
              <li><Link href="/courses#tajweed" className="hover:text-white transition-colors">{t("footer_tajweed")}</Link></li>
              <li><Link href="/tutors" className="hover:text-white transition-colors">{t("footer_tutors")}</Link></li>
              <li><Link href="/pricing" className="hover:text-white transition-colors">{t("footer_pricing")}</Link></li>
            </ul>
          </div>

          {/* Store & Academy */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-amber-300 mb-4">
              {t("footer_books")}
            </h4>
            <ul className="space-y-2.5 text-sm text-emerald-100/85">
              <li><Link href="/products" className="hover:text-white transition-colors">Quran Pak &amp; Hadith Store</Link></li>
              <li><Link href="/products?category=quran-pak" className="hover:text-white transition-colors">15-Line Hifz Quran Pak</Link></li>
              <li><Link href="/products?category=hadith-books" className="hover:text-white transition-colors">Sahih Bukhari &amp; Muslim Sets</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">{t("nav_about")}</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">{t("nav_trial_cta")}</Link></li>
              <li><Link href="/login" className="hover:text-amber-300 transition-colors">Admin Portal</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-amber-300 mb-4">
              {t("footer_contact")}
            </h4>
            <ul className="space-y-3 text-sm text-emerald-100/85">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <a href={`mailto:${settings.email}`} className="hover:text-white break-all">{settings.email}</a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <a href={`tel:${settings.phone}`} className="hover:text-white">{settings.phone}</a>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <a href={`https://wa.me/${waDigits}`} target="_blank" rel="noreferrer" className="hover:text-amber-300 font-semibold">
                  WhatsApp: {settings.whatsapp}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Karachi (Offline) &amp; All Pakistan (Online)</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-emerald-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-emerald-200/75">
          <p>© {new Date().getFullYear()} {settings.academy_name}. {t("footer_rights")}</p>
          <p>{t("footer_tagline")}</p>
        </div>
      </div>
    </footer>
  );
}
