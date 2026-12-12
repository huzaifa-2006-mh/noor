import React from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Sparkles,
  Users,
  ShieldCheck,
  Calendar,
  ArrowRight,
  BookMarked,
} from "lucide-react";
import SiteShell from "@/components/SiteShell";
import { getPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return getPageMetadata("pricing", {
    title: "Monthly Fee Plans (PKR 2k, 5k, 7k) | Noor Quran Academy",
    description:
      "Affordable PKR monthly plans for online Hifz, Nazra Quran, and Ahadis classes for kids: Basic Rs. 2,000, Standard Rs. 5,000, and Premium Rs. 7,000 with Ahadis Studies.",
  });
}

const PLANS = [
  {
    name: "Basic Package",
    subtitle: "3 Classes / Week (12 Classes / Month)",
    price: "Rs. 2,000",
    period: "/month",
    duration: "30 Minutes • 1-on-1 Live Class",
    popular: false,
    features: [
      "Noorani Qaida & Nazra Quran Starter track",
      "Dedicated certified male tutor (Qari / Hafiz)",
      "Basic Arabic letters & Makharij correction",
      "Monthly progress update for parents",
      "3-day free trial included before billing",
      "Completion certificate awarded on finishing",
    ],
  },
  {
    name: "Standard Package",
    subtitle: "5 Classes / Week (20 Classes / Month)",
    price: "Rs. 5,000",
    period: "/month",
    duration: "30 Minutes • 1-on-1 Live Class",
    popular: true,
    features: [
      "Complete Nazra Quran Pak + Tajweed Rules",
      "Daily Salah, Wudu, 6 Kalimas & Masnoon Duas",
      "Interactive screen-shared Mushaf & Qaida",
      "15% sibling discount for 2nd & 3rd child",
      "3-day free trial included before billing",
      "Completion certificate awarded on finishing",
    ],
  },
  {
    name: "Premium Package",
    subtitle: "Hifz + Nazra + Ahadis Studies (5–6 Days/Week)",
    price: "Rs. 7,000",
    period: "/month",
    duration: "45 Minutes • Complete Islamic Mentorship",
    popular: false,
    highlightBadge: "Includes Ahadis Studies",
    features: [
      "Complete Hifz-ul-Quran (Sabaq, Sabqi, Manzil)",
      "Ahadis Classes (40 Hadith Nawawi & Riyad-us-Saliheen)",
      "Fluent Nazra & Advanced Tajweed supervision",
      "Senior Qari Juz-by-Juz tests & monthly report",
      "Priority slot & 3-day free trial included",
      "Completion certificate awarded on finishing",
    ],
  },
];

export default function PricingPage() {
  return (
    <SiteShell>
      {/* Header */}
      <section className="bg-gradient-to-b from-emerald-50/80 via-white to-white border-b border-emerald-100 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl space-y-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-emerald-800 bg-emerald-100/80 border border-emerald-200 px-4 py-1.5 rounded-full">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            Affordable Monthly Tuition in PKR
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-emerald-950">
            Simple, Transparent Fee Plans: 2k, 5k &amp; 7k PKR
          </h1>
          <div className="gold-divider mx-auto" />
          <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
            Every enrollment begins with three completely free one-on-one trial
            classes—no advance payment required. Once your child is comfortable
            with their teacher, select our Basic (Rs. 2,000), Standard (Rs.
            5,000), or Premium Hifz + Ahadis (Rs. 7,000) package.
          </p>
        </div>
      </section>

      {/* Pricing Cards + Detailed Tuition Guide */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-3xl p-8 flex flex-col border transition-all ${
                  plan.popular
                    ? "bg-emerald-950 text-white border-emerald-900 shadow-2xl shadow-emerald-950/20 lg:-translate-y-2"
                    : plan.highlightBadge
                    ? "bg-gradient-to-b from-emerald-50/80 to-white text-slate-900 border-amber-400/70 shadow-lg"
                    : "bg-white text-slate-900 border-emerald-200/80 shadow-sm"
                }`}
              >
                <div className="space-y-2 pb-6 border-b border-emerald-800/15">
                  {plan.popular && (
                    <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider bg-amber-400 text-emerald-950 px-3 py-1 rounded-full mb-2">
                      Most Popular for Nazra
                    </span>
                  )}
                  {plan.highlightBadge && (
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider bg-emerald-800 text-amber-300 px-3 py-1 rounded-full mb-2">
                      <BookMarked className="w-3.5 h-3.5" />
                      {plan.highlightBadge}
                    </span>
                  )}
                  <h2 className="text-2xl font-extrabold">{plan.name}</h2>
                  <p
                    className={`text-sm font-medium ${
                      plan.popular ? "text-emerald-200" : "text-emerald-700"
                    }`}
                  >
                    {plan.subtitle}
                  </p>
                  <div className="pt-3 flex items-baseline gap-1.5">
                    <span className="text-4xl font-extrabold">{plan.price}</span>
                    <span
                      className={`text-sm font-semibold ${
                        plan.popular ? "text-emerald-200" : "text-slate-500"
                      }`}
                    >
                      {plan.period}
                    </span>
                  </div>
                  <p
                    className={`text-xs font-semibold ${
                      plan.popular ? "text-amber-300" : "text-slate-600"
                    }`}
                  >
                    {plan.duration}
                  </p>
                </div>

                <ul className="py-6 space-y-3 flex-1 text-sm">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          plan.popular ? "text-amber-300" : "text-emerald-700"
                        }`}
                      />
                      <span
                        className={
                          plan.popular ? "text-emerald-50" : "text-slate-700"
                        }
                      >
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/contact#trial-form"
                  className={`w-full text-center font-extrabold py-3.5 rounded-full text-sm transition-colors ${
                    plan.popular
                      ? "bg-amber-400 hover:bg-amber-300 text-emerald-950"
                      : "bg-emerald-700 hover:bg-emerald-800 text-white"
                  }`}
                >
                  Start 3-Day Free Trial
                </Link>
              </div>
            ))}
          </div>

          {/* Policies & Ahadis Premium Explanation (~850 words total) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-5 text-slate-700 leading-relaxed">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-emerald-950">
                Why Our Premium Package Includes Ahadis Studies Alongside Hifz &amp; Nazra
              </h2>
              <p>
                Memorizing and reciting the Holy Quran Pak is the core of every
                Muslim child&apos;s spiritual education, yet the Quran itself
                commands us to follow the blessed example of the Messenger of
                Allah (peace be upon him). That is why our{" "}
                <strong>Premium Package (Rs. 7,000/month)</strong> combines
                daily Hifz-ul-Quran or advanced Nazra Tajweed with dedicated{" "}
                <strong>Ahadis Studies</strong>.
              </p>
              <p>
                In the Ahadis component of our Premium Package, students learn
                authentic Prophetic traditions tailored to their age—starting
                with Imam al-Nawawi&apos;s <em>40 Hadith</em> and selected
                chapters from <em>Riyad-us-Saliheen</em>, alongside practical
                Sunnah manners regarding truthfulness, respect for parents,
                cleanliness, greeting with Salam, and kindness to siblings and
                neighbors. Connecting Quranic verses with authentic Ahadis helps
                children understand not only how to recite beautifully, but how
                to live Islam gracefully every day.
              </p>
              <p>
                <strong>Choosing Between Basic (2k), Standard (5k) &amp; Premium (7k):</strong>{" "}
                Our <strong>Basic Package (Rs. 2,000/month)</strong> gives
                young beginners three focused one-on-one classes per week in
                Noorani Qaida and early Nazra reading. Families seeking faster
                daily fluency choose our{" "}
                <strong>Standard Package (Rs. 5,000/month)</strong> with five
                classes weekly covering full Nazra Quran Pak, Tajweed rules,
                Salah, and Masnoon Duas. For families committed to{" "}
                <strong>Hifz-ul-Quran</strong> or a complete{" "}
                <strong>Quran + Ahadis</strong> Islamic curriculum, the{" "}
                <strong>Premium Package (Rs. 7,000/month)</strong> provides
                extended 45-minute sessions, senior Qari Juz-by-Juz reviews, and
                weekly Hadith instruction.
              </p>
              <p>
                <strong>Easy Payments &amp; Overseas Support:</strong> Families
                across Pakistan pay easily via JazzCash, EasyPaisa, SadaPay,
                NayaPay, or bank transfer. Parents living in the UK, USA,
                Canada, Europe, UAE, or Saudi Arabia can pay the equivalent
                amount seamlessly in GBP, USD, CAD, or AED. Every family
                enrolling two or more siblings receives an automatic{" "}
                <strong>15% sibling discount</strong>, and missed classes can be
                rescheduled smoothly with just three hours&apos; prior notice on
                WhatsApp (+92 334 1271463).
              </p>
            </div>

            <div className="lg:col-span-5 space-y-5">
              {[
                {
                  icon: BookMarked,
                  title: "Ahadis Included in Premium (7k)",
                  desc: "40 Hadith Nawawi, Riyad-us-Saliheen & daily Prophetic Sunnah alongside Hifz & Nazra.",
                },
                {
                  icon: Users,
                  title: "15% Sibling Discount",
                  desc: "Save automatically when enrolling two or more children in Basic, Standard, or Premium plans.",
                },
                {
                  icon: Calendar,
                  title: "Month-to-Month Flexibility",
                  desc: "Zero lock-in contracts—upgrade, pause during travel, or reschedule make-up classes anytime.",
                },
                {
                  icon: ShieldCheck,
                  title: "3-Day Free Trial First",
                  desc: "Experience 3 full 1-on-1 live sessions before paying a single rupee.",
                },
              ].map((b) => (
                <div
                  key={b.title}
                  className="bg-emerald-50/50 border border-emerald-100 rounded-2xl p-5 flex items-start gap-4"
                >
                  <b.icon className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-extrabold text-emerald-950">{b.title}</h3>
                    <p className="text-sm text-slate-600 mt-1">{b.desc}</p>
                  </div>
                </div>
              ))}

              <div className="bg-emerald-950 text-white rounded-2xl p-6 space-y-3 border border-emerald-800">
                <h3 className="font-extrabold text-lg">
                  Questions About Fee Plans or Custom Timings?
                </h3>
                <p className="text-sm text-emerald-100">
                  Message us directly on WhatsApp (+92 334 1271463) or email
                  huzaifamm70@gmail.com to pick your preferred package.
                </p>
                <Link
                  href="/contact#trial-form"
                  className="inline-flex items-center gap-2 text-amber-300 font-bold text-sm hover:underline"
                >
                  <span>Book 3-Day Free Trial Now</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
