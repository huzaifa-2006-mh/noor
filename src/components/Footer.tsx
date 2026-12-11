import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, MessageCircle, ShieldCheck } from "lucide-react";
import type { SiteSettingsRow } from "@/lib/data";

export default function Footer({ settings }: { settings: SiteSettingsRow }) {
  const waDigits = settings.whatsapp.replace(/[^0-9]/g, "");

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
                <h3 className="text-lg font-extrabold text-white">
                  {settings.academy_name}
                </h3>
                <p className="text-xs text-emerald-300 font-medium">
                  نُور القُرْآن أَكَادِيمِي
                </p>
              </div>
            </div>
            <p className="text-sm text-emerald-100/85 leading-relaxed">
              {settings.footer_about}
            </p>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-amber-300 bg-emerald-900/70 border border-emerald-800 px-3 py-1.5 rounded-full">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>Hifz • Nazra • Ahadis Specialists</span>
            </div>
          </div>

          {/* Courses */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-amber-300 mb-4">
              Quran &amp; Ahadis Programs
            </h4>
            <ul className="space-y-2.5 text-sm text-emerald-100/85">
              <li>
                <Link href="/courses/hifz" className="hover:text-white transition-colors">
                  Online Hifz-ul-Quran (Kids)
                </Link>
              </li>
              <li>
                <Link href="/courses/nazra" className="hover:text-white transition-colors">
                  Nazra Quran Pak Reading
                </Link>
              </li>
              <li>
                <Link href="/courses#noorani-qaida" className="hover:text-white transition-colors">
                  Noorani Qaida Foundation
                </Link>
              </li>
              <li>
                <Link href="/courses#tajweed" className="hover:text-white transition-colors">
                  Tajweed, Translation &amp; Ahadis
                </Link>
              </li>
              <li>
                <Link href="/tutors" className="hover:text-white transition-colors">
                  Female &amp; Male Quran Teachers
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-white transition-colors">
                  Monthly Fee Plans (PKR)
                </Link>
              </li>
            </ul>
          </div>

          {/* Islamic Store & Academy */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-amber-300 mb-4">
              Books &amp; Academy
            </h4>
            <ul className="space-y-2.5 text-sm text-emerald-100/85">
              <li>
                <Link href="/products" className="hover:text-white transition-colors">
                  Quran Pak &amp; Hadith Store
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=quran-pak"
                  className="hover:text-white transition-colors"
                >
                  15-Line Hifz Quran Pak
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=hadith-books"
                  className="hover:text-white transition-colors"
                >
                  Sahih Bukhari &amp; Muslim Sets
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Our Academy
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Book 3-Day Free Trial
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-amber-300 transition-colors">
                  Admin Portal Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-amber-300 mb-4">
              Contact &amp; Admissions
            </h4>
            <ul className="space-y-3 text-sm text-emerald-100/85">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <a
                  href={`mailto:${settings.email}`}
                  className="hover:text-white break-all"
                >
                  {settings.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <a href={`tel:${settings.phone}`} className="hover:text-white">
                  {settings.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <a
                  href={`https://wa.me/${waDigits}`}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-amber-300 font-semibold"
                >
                  WhatsApp: {settings.whatsapp}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{settings.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-emerald-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-emerald-200/75">
          <p>
            © {new Date().getFullYear()} {settings.academy_name}. All rights reserved.
          </p>
          <p>
            Online Hifz-ul-Quran, Kids Nazra Reading, Ahadis &amp; Authentic Islamic Books.
          </p>
        </div>
      </div>
    </footer>
  );
}
