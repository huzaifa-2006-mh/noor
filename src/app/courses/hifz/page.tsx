import React from "react";
import Link from "next/link";
import {
  Award,
  CheckCircle2,
  Clock,
  BookOpen,
  Layers,
  ShieldCheck,
  ArrowRight,
  ShoppingBag,
} from "lucide-react";
import SiteShell from "@/components/SiteShell";
import { getPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return getPageMetadata("hifz", {
    title: "Online Hifz-ul-Quran Classes for Kids | Sabaq, Sabqi & Manzil",
    description:
      "Structured online Quran memorization (Hifz) for kids using the proven Sabaq, Sabqi, and Manzil method with certified Huffaz tutors.",
  });
}

export default function HifzCoursePage() {
  return (
    <SiteShell>
      {/* Hero */}
      <section className="bg-gradient-to-br from-emerald-50/70 via-white to-emerald-50/40 border-b border-emerald-100 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-emerald-800 bg-emerald-100 px-3.5 py-1.5 rounded-full">
              Hifz-ul-Quran Program for Children
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-emerald-950 leading-tight">
              Online Hifz-ul-Quran: Memorize the Book of Allah with Retention
            </h1>
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              Every Muslim parent dreams of seeing their child crowned with the
              honor of Hifz-ul-Quran. Yet memorizing 604 pages while attending
              full-time school requires far more than enthusiasm—it demands
              scientific revision spacing, calm daily mentorship, and visual
              Mushaf consistency. Our one-on-one Hifz program brings certified
              Huffaz teachers directly into your home so your child progresses
              confidently without academic burnout.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/contact#trial-form"
                className="inline-flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-7 py-3.5 rounded-full text-sm shadow-sm"
              >
                <BookOpen className="w-4 h-4" />
                <span>Book Free Hifz Evaluation</span>
              </Link>
              <Link
                href="/products/15-line-hifz-quran-pak-emerald"
                className="inline-flex items-center gap-2 bg-white border border-emerald-200 hover:bg-emerald-50 text-emerald-900 font-bold px-6 py-3.5 rounded-full text-sm"
              >
                <ShoppingBag className="w-4 h-4 text-emerald-700" />
                <span>Order 15-Line Hifz Quran Pak</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden border-4 border-white shadow-2xl shadow-emerald-950/15 aspect-[4/3] bg-white">
              <img
                src="/images/hifz-program.jpg"
                alt="Young student memorizing Holy Quran on wooden rehal"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Sabaq, Sabqi, Manzil Methodology (~850+ words total) */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">
              The Classical 3-Pillar Method
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-emerald-950">
              How Our Sabaq, Sabqi &amp; Manzil System Guarantees Retention
            </h2>
            <p className="text-slate-600 leading-relaxed">
              True Hifz is not measured by how fast a child memorizes a new
              page, but by how accurately they recite what they memorized six
              months ago. Every single daily class is structured around three
              interlocking pillars:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {[
              {
                badge: "Pillar 01",
                title: "Sabaq (New Daily Lesson)",
                body: "Your child learns fresh verses—ranging from three lines to half a page or a full page depending on age and stamina. The teacher recites first with crisp Tajweed, breaks difficult connections into rhythmic phrases, and checks pronunciation before assigning it for home review.",
              },
              {
                badge: "Pillar 02",
                title: "Sabqi (Recent 7-Day Review)",
                body: "Before moving forward, the student recites everything memorized during the previous seven days or current Juz. This crucial bridge transfers fragile short-term memorization into durable long-term recall and immediately catches subtle vowel or mutashabihat slips.",
              },
              {
                badge: "Pillar 03",
                title: "Manzil (Cumulative Old Juz)",
                body: "Once a child completes one or more Juz, those earlier chapters are cycled daily in structured Manzil portions (quarter, half, or full Juz per day). Senior examiners also conduct surprise Juz-end tests so your child remains fluent from Al-Fatihah to An-Nas.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-emerald-50/50 border border-emerald-200/80 rounded-3xl p-7 space-y-3"
              >
                <span className="inline-block text-xs font-extrabold uppercase tracking-wider bg-emerald-800 text-amber-300 px-3 py-1 rounded-full">
                  {item.badge}
                </span>
                <h3 className="text-xl font-extrabold text-emerald-950">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>

          {/* Deep Editorial Guide */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-5 text-slate-700 leading-relaxed">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-emerald-950">
                Flexible Hifz Tracks Built Around Modern Schooling
              </h2>
              <p>
                Not every family can pause secular schooling for a traditional
                madrasa schedule, and they do not have to. Noor Quran Academy
                offers three tailored Hifz pathways so children excel both in
                their school academics and in memorizing the Holy Quran.
              </p>
              <p>
                <strong>1. Juz Amma &amp; Selected Surahs Track:</strong> Ideal
                for children aged 5 to 9 or students starting out after Nazra.
                Students memorize the 30th Juz alongside beloved protective
                Surahs such as Surah Al-Mulk, Surah Yasin, Surah Ar-Rahman, and
                the opening and closing verses of Surah Al-Baqarah. Building
                early confidence makes Salah deeply meaningful for young hearts.
              </p>
              <p>
                <strong>2. After-School Complete Hifz (3–5 Years):</strong>{" "}
                Designed for dedicated school-going students aged 7 to 15 who
                study five days a week in focused 45-minute sessions. By
                committing to half a page or one page per day with weekend
                family revision, children steadily complete all 30 Juz without
                compromising homework, sports, or healthy sleep.
              </p>
              <p>
                <strong>3. Accelerated Full-Time Hifz (1.5–2.5 Years):</strong>{" "}
                Tailored for homeschooling families or students taking a gap
                year to complete Hifz. Students meet twice daily (morning Sabaq
                and afternoon Sabqi/Manzil checks) with weekly supervisor audits
                and formal Ijazah-level final certification.
              </p>

              <h3 className="text-xl font-extrabold text-emerald-950 pt-3">
                Why Visual 15-Line Mushaf Consistency Matters
              </h3>
              <p>
                Research and centuries of Hifz tradition agree: switching Quran
                layouts halfway through memorization slows down recall. At Noor
                Quran Academy, we standardize on the classic 15-Line Hifz
                Mushaf where every single page ends at the completion of an
                ayah. Children develop natural photographic memory—recalling
                whether a verse sits at the top right or bottom left of a page.
                Parents can also order our physical{" "}
                <Link
                  href="/products/15-line-hifz-quran-pak-emerald"
                  className="text-emerald-700 font-bold underline"
                >
                  15-Line Emerald Hardcover Hifz Quran Pak
                </Link>{" "}
                directly from our Products Store so the book on your child&apos;s
                wooden rehal matches the teacher&apos;s screen line for line.
              </p>

              <h3 className="text-xl font-extrabold text-emerald-950 pt-3">
                Partnering With Parents for Joyful Long-Term Hifz Success
              </h3>
              <p>
                Successful online Hifz thrives on a warm partnership between the
                student, the Hafiz teacher, and the home environment. Parents do
                not need to know Arabic or be Huffaz themselves to support their
                child effectively. Simply protecting a quiet, screen-free fifteen
                minutes before Fajr or after school for Sabqi listening, playing
                clear Qari audio recitations during the morning commute, and
                celebrating each completed Surah with encouragement builds
                tremendous momentum. Our tutors also adjust daily Sabaq volume
                during school exam weeks so your child stays confident, rested,
                and deeply attached to the Book of Allah throughout their
                childhood.
              </p>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-emerald-200 rounded-3xl p-7 shadow-sm space-y-4">
                <h3 className="text-xl font-extrabold text-emerald-950">
                  Hifz Readiness Checklist for Parents
                </h3>
                <p className="text-sm text-slate-600">
                  Before starting full Hifz, our evaluators gently check four
                  simple readiness foundations during your free trial:
                </p>
                <ul className="space-y-3 text-sm text-slate-700">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-1" />
                    <span>
                      <strong>Basic Nazra Fluency:</strong> Ability to read
                      connected Quranic words accurately without guessing.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-1" />
                    <span>
                      <strong>Consistent 15-Minute Home Review:</strong> A quiet
                      daily window where parents encourage Sabqi repetition.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-1" />
                    <span>
                      <strong>Dedicated 15-Line Mushaf:</strong> Using one
                      consistent edition throughout the entire journey.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-1" />
                    <span>
                      <strong>Positive Encouragement:</strong> Celebrating every
                      completed Surah and Juz as a joyful milestone.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="bg-emerald-900 text-white rounded-3xl p-7 space-y-4">
                <div className="flex items-center gap-3">
                  <Award className="w-8 h-8 text-amber-300" />
                  <div>
                    <h4 className="font-extrabold text-lg">
                      Certified Juz &amp; Khatam Milestones
                    </h4>
                    <p className="text-xs text-emerald-200">
                      Motivation that keeps young Huffaz excited
                    </p>
                  </div>
                </div>
                <p className="text-sm text-emerald-100 leading-relaxed">
                  Every completed Juz earns a signed digital achievement
                  certificate and senior Qari endorsement, culminating in our
                  formal Hifz-ul-Quran Completion Certificate upon mastering all
                  30 Juz.
                </p>
                <Link
                  href="/contact#trial-form"
                  className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold px-5 py-2.5 rounded-full text-sm"
                >
                  <span>Start 3-Day Free Hifz Trial</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Quick Spec Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                icon: Clock,
                title: "30 to 60 Min Daily",
                desc: "Choose 3, 5, or 6 days per week according to your child's school schedule.",
              },
              {
                icon: Layers,
                title: "Mutashabihat Mastery",
                desc: "Special drills to distinguish similar verses across Surahs so students don't mix lines.",
              },
              {
                icon: ShieldCheck,
                title: "Parent Monthly Report",
                desc: "Clear written tracking of Sabaq lines, Sabqi accuracy, and Manzil juz stability.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="bg-emerald-50/40 border border-emerald-100 rounded-2xl p-6 space-y-2"
              >
                <card.icon className="w-6 h-6 text-emerald-700" />
                <h3 className="font-extrabold text-emerald-950">{card.title}</h3>
                <p className="text-sm text-slate-600">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
