"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Mail,
  MessageCircle,
  BookOpen,
  ShoppingBag,
  ChevronDown,
  Sparkles,
} from "lucide-react";
import type { SiteSettingsRow } from "@/lib/data";
import { useLang } from "./LangContext";
import LangSwitcher from "./LangSwitcher";

export default function Navbar({ settings }: { settings: SiteSettingsRow }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);
  const { t } = useLang();

  const waDigits = settings.whatsapp.replace(/[^0-9]/g, "");

  const PRIMARY_LINKS = [
    { href: "/", label: t("nav_home") },
    { href: "/courses", label: t("nav_courses"), hasDropdown: true },
    { href: "/tutors", label: t("nav_tutors") },
    { href: "/pricing", label: t("nav_pricing") },
    { href: "/products", label: t("nav_products") },
    { href: "/about", label: t("nav_about") },
    { href: "/contact", label: t("nav_contact") },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-emerald-100 shadow-xs">
      {/* Top Utility Bar */}
      <div className="bg-emerald-950 text-emerald-50 text-xs py-2 px-4 hidden md:block border-b border-emerald-900">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span className="font-medium">{t("nav_top_bar")}</span>
          </div>
          <div className="flex items-center gap-5 shrink-0">
            <a
              href={`https://wa.me/${waDigits}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 hover:text-amber-300 transition-colors font-medium"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span>WhatsApp: {settings.whatsapp}</span>
            </a>
            <span className="text-emerald-700">|</span>
            <a
              href={`mailto:${settings.email}`}
              className="flex items-center gap-1.5 hover:text-amber-300 transition-colors font-medium"
            >
              <Mail className="w-3.5 h-3.5 text-emerald-400" />
              <span>{settings.email}</span>
            </a>
            <span className="text-emerald-700">|</span>
            <Link
              href="/products"
              className="flex items-center gap-1.5 text-amber-300 hover:text-amber-200 font-semibold"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>{t("nav_store")}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-6">
          {/* Brand */}
          <Link
            href="/"
            className="flex items-center gap-3 group shrink-0"
            onClick={() => setMobileOpen(false)}
          >
            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-amber-500/50 shadow-sm group-hover:scale-105 transition-transform bg-white shrink-0">
              <img
                src="/images/logo.jpg"
                alt={settings.academy_name}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-extrabold tracking-tight text-emerald-950 leading-none">
                {settings.academy_name}
              </span>
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 mt-1">
                Hifz • Nazra • Ahadis
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center justify-center gap-1.5">
            {PRIMARY_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname === link.href || pathname.startsWith(`${link.href}/`);

              if (link.hasDropdown) {
                return (
                  <div
                    key={link.href}
                    className="relative"
                    onMouseEnter={() => setCoursesOpen(true)}
                    onMouseLeave={() => setCoursesOpen(false)}
                  >
                    <Link
                      href={link.href}
                      className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-full text-sm font-semibold transition-all whitespace-nowrap ${
                        active
                          ? "bg-emerald-700 text-white shadow-xs"
                          : "text-slate-700 hover:text-emerald-900 hover:bg-emerald-50"
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronDown className="w-3.5 h-3.5 opacity-80" />
                    </Link>
                    {coursesOpen && (
                      <div className="absolute left-0 top-full pt-2 w-64 z-50">
                        <div className="bg-white border border-emerald-100 rounded-2xl shadow-xl p-2 space-y-1">
                          <Link href="/courses/hifz" onClick={() => setCoursesOpen(false)}
                            className="block px-3.5 py-2.5 rounded-xl hover:bg-emerald-50 text-sm font-bold text-emerald-950">
                            {t("nav_hifz")}
                            <span className="block text-xs font-normal text-slate-500">سبق، سبقی اور منزل ٹریک</span>
                          </Link>
                          <Link href="/courses/nazra" onClick={() => setCoursesOpen(false)}
                            className="block px-3.5 py-2.5 rounded-xl hover:bg-emerald-50 text-sm font-bold text-emerald-950">
                            {t("nav_nazra")}
                            <span className="block text-xs font-normal text-slate-500">مخارج اور روانی کے ساتھ</span>
                          </Link>
                          <Link href="/courses#noorani-qaida" onClick={() => setCoursesOpen(false)}
                            className="block px-3.5 py-2.5 rounded-xl hover:bg-emerald-50 text-sm font-bold text-emerald-950">
                            {t("nav_qaida")}
                            <span className="block text-xs font-normal text-slate-500">ابتدائی بچوں کے لیے</span>
                          </Link>
                          <Link href="/pricing" onClick={() => setCoursesOpen(false)}
                            className="block px-3.5 py-2.5 rounded-xl hover:bg-emerald-50 text-sm font-bold text-emerald-800 border-t border-emerald-50 mt-1">
                            احادیث اور پریمیم پیکج
                            <span className="block text-xs font-normal text-slate-500">40 حدیث اور سنت مطہرہ</span>
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3.5 py-2 rounded-full text-sm font-semibold transition-all whitespace-nowrap ${
                    active
                      ? "bg-emerald-700 text-white shadow-xs"
                      : "text-slate-700 hover:text-emerald-900 hover:bg-emerald-50"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Lang switcher + CTA + Mobile */}
          <div className="flex items-center gap-2 shrink-0">
            <LangSwitcher />
            <Link
              href="/contact#trial-form"
              className="hidden sm:inline-flex items-center gap-2 bg-gradient-to-r from-emerald-800 to-emerald-700 hover:from-emerald-900 hover:to-emerald-800 text-white text-sm font-bold px-5 py-2.5 rounded-full shadow-sm hover:shadow-md transition-all whitespace-nowrap"
            >
              <BookOpen className="w-4 h-4 text-amber-300 shrink-0" />
              <span>{t("nav_trial_cta")}</span>
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center p-2.5 rounded-xl border border-emerald-200 text-emerald-900 hover:bg-emerald-50 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-emerald-100 px-4 py-4 space-y-1.5 shadow-lg">
          {[
            { href: "/", label: t("nav_home") },
            { href: "/courses", label: t("nav_courses") },
            { href: "/courses/hifz", label: t("nav_hifz") },
            { href: "/courses/nazra", label: t("nav_nazra") },
            { href: "/tutors", label: t("nav_tutors") },
            { href: "/pricing", label: t("nav_pricing") },
            { href: "/products", label: t("nav_products") },
            { href: "/about", label: t("nav_about") },
            { href: "/contact", label: t("nav_contact") },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`block px-4 py-2.5 rounded-xl text-sm font-semibold ${
                pathname === link.href
                  ? "bg-emerald-700 text-white"
                  : "text-slate-700 hover:bg-emerald-50 hover:text-emerald-900"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-3 border-t border-emerald-100 space-y-2">
            <div className="px-1"><LangSwitcher /></div>
            <Link
              href="/contact#trial-form"
              onClick={() => setMobileOpen(false)}
              className="block w-full text-center bg-emerald-700 text-white font-bold py-3 rounded-xl text-sm"
            >
              {t("nav_trial_cta")}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
