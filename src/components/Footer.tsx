import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, MessageCircle, ShieldCheck } from "lucide-react";
import type { SiteSettingsRow } from "@/lib/data";

const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61597448281223";

function FacebookIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    </svg>
  );
}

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
                <img src="/images/logo.jpg" alt={settings.academy_name} className="w-full h-full object-contain" />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-white">{settings.academy_name}</h3>
                <p className="text-xs text-emerald-300 font-medium">نُور القُرْآن أَكَادِيمِي</p>
              </div>
            </div>
            <p className="text-sm text-emerald-100/85 leading-relaxed">{settings.footer_about}</p>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-amber-300 bg-emerald-900/70 border border-emerald-800 px-3 py-1.5 rounded-full">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>Hifz • Nazra • Ahadis Specialists</span>
            </div>
            {/* Social icons */}
            <div className="flex items-center gap-3 pt-1">
              <a href={FACEBOOK_URL} target="_blank" rel="noreferrer" aria-label="Noor Quran Academy on Facebook"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#1877F2] text-white hover:bg-[#1565d8] transition-colors shadow-sm">
                <FacebookIcon className="w-5 h-5" />
              </a>
              <a href={`https://wa.me/${waDigits}`} target="_blank" rel="noreferrer" aria-label="WhatsApp"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#25D366] text-white hover:bg-[#1db954] transition-colors shadow-sm">
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Programs */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-amber-300 mb-4">Quran &amp; Ahadis Programs</h4>
            <ul className="space-y-2.5 text-sm text-emerald-100/85">
              <li><Link href="/courses/hifz" className="hover:text-white transition-colors">Online Hifz-ul-Quran (Kids)</Link></li>
              <li><Link href="/courses/nazra" className="hover:text-white transition-colors">Nazra Quran Pak Reading</Link></li>
              <li><Link href="/courses#noorani-qaida" className="hover:text-white transition-colors">Noorani Qaida Foundation</Link></li>
              <li><Link href="/courses#tajweed" className="hover:text-white transition-colors">Tajweed, Translation &amp; Ahadis</Link></li>
              <li><Link href="/tutors" className="hover:text-white transition-colors">Female &amp; Male Quran Teachers</Link></li>
              <li><Link href="/pricing" className="hover:text-white transition-colors">Monthly Fee Plans (PKR)</Link></li>
            </ul>
          </div>

          {/* Books & Academy */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-amber-300 mb-4">Books &amp; Academy</h4>
            <ul className="space-y-2.5 text-sm text-emerald-100/85">
              <li><Link href="/products" className="hover:text-white transition-colors">Quran Pak &amp; Hadith Store</Link></li>
              <li><Link href="/products?category=quran-pak" className="hover:text-white transition-colors">15-Line Hifz Quran Pak</Link></li>
              <li><Link href="/products?category=hadith-books" className="hover:text-white transition-colors">Sahih Bukhari &amp; Muslim Sets</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">About Our Academy</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Book 3-Day Free Trial</Link></li>
              <li><Link href="/login" className="hover:text-amber-300 transition-colors">Admin Portal Login</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-amber-300 mb-4">Contact &amp; Admissions</h4>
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
                <span>{settings.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <FacebookIcon className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <a href={FACEBOOK_URL} target="_blank" rel="noreferrer" className="hover:text-amber-300">
                  Facebook: Noor Quran Academy
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-emerald-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-emerald-200/75">
          <p>© {new Date().getFullYear()} {settings.academy_name}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <span className="text-emerald-700">|</span>
            <Link href="/terms" className="hover:text-white transition-colors">Terms &amp; Conditions</Link>
          </div>
          <p>Online Hifz-ul-Quran, Kids Nazra Reading, Ahadis &amp; Authentic Islamic Books.</p>
        </div>
      </div>
    </footer>
  );
}
