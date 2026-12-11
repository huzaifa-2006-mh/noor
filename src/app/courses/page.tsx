import React from "react";
import Link from "next/link";
import { BookOpen, CheckCircle2, ArrowRight, Sparkles } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import { getPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return getPageMetadata("courses", {
    title: "Online Quran Courses for Kids | Hifz, Nazra, Qaida & Tajweed",
    description:
      "Browse our structured 1-on-1 online Quran programs for kids: Hifz-ul-Quran, Nazra Quran Pak reading, Noorani Qaida, and Tajweed & Translation.",
  });
}

export default function CoursesPage() {
  return (
    <SiteShell>
      {/* Header */}
      <section className="bg-gradient-to-b from-emerald-50/70 to-white border-b border-emerald-100 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-4xl space-y-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-emerald-700 bg-white border border-emerald-200 px-3.5 py-1.5 rounded-full">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            Comprehensive 1-on-1 Curriculum
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-emerald-950">
            Online Quran Courses Designed for Every Child&apos;s Stage
          </h1>
          <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
            Whether your child is taking their very first step with Arabic
            letters in Noorani Qaida, building confident fluent reading in Nazra
            Quran Pak, or embarking on complete Hifz-ul-Quran memorization, our
            curriculum adapts to their age, school schedule, and learning speed.
          </p>
        </div>
      </section>

      {/* Main Courses Showcase */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Course 1: Hifz */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-emerald-50/40 border border-emerald-200/80 rounded-3xl p-6 sm:p-8">
            <div className="lg:col-span-5 aspect-[4/3] overflow-hidden rounded-2xl shadow-md bg-white">
              <img
                src="/images/hifz-program.jpg"
                alt="Online Hifz-ul-Quran Course for Children"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-block text-xs font-bold uppercase tracking-wider bg-emerald-900 text-amber-300 px-3 py-1 rounded-full">
                Flagship Program • Ages 6–16
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-emerald-950">
                1. Hifz-ul-Quran (Complete &amp; Partial Memorization)
              </h2>
              <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
                Our Hifz-ul-Quran course equips children to memorize the entire
                30 Juz of the Holy Quran—or selected chapters such as Juz Amma,
                Surah Yasin, and Surah Al-Mulk—using a disciplined yet
                child-friendly framework. Students follow the proven three-part
                daily cycle of <strong>Sabaq</strong> (fresh memorization),{" "}
                <strong>Sabqi</strong> (recent revision), and{" "}
                <strong>Manzil</strong> (older Juz retention) using a standard
                15-Line Mushaf so visual page memory locks verses firmly in the
                heart.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-700">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Full-time &amp; after-school Hifz tracks</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Senior Qari Juz-by-Juz assessment</span>
                </div>
              </div>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href="/courses/hifz"
                  className="inline-flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-6 py-2.5 rounded-full text-sm"
                >
                  <span>Full Hifz Details</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact#trial-form"
                  className="inline-flex items-center gap-2 bg-white border border-emerald-200 text-emerald-900 font-bold px-6 py-2.5 rounded-full text-sm hover:bg-emerald-50"
                >
                  Book Free Hifz Trial
                </Link>
              </div>
            </div>
          </div>

          {/* Course 2: Nazra */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white border border-emerald-200/80 rounded-3xl p-6 sm:p-8 shadow-sm">
            <div className="lg:col-span-7 space-y-4 order-2 lg:order-1">
              <span className="inline-block text-xs font-bold uppercase tracking-wider bg-emerald-700 text-white px-3 py-1 rounded-full">
                Flagship Program • Ages 5–15
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-emerald-950">
                2. Nazra Quran Pak Reading (Khatam-ul-Quran)
              </h2>
              <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
                Nazra means reading the Holy Quran accurately while looking at
                the Arabic text. Designed for kids who have completed Qaida or
                already recognize Arabic words slowly, our Nazra Quran program
                builds smooth recitation fluency across all 30 Juz. Teachers
                correct vowel lengths, throat letters, heavy and light
                pronunciation, and stopping rules (Waqf) gently in real time so
                your child grows up loving daily Tilawat.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-700">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Step-by-step Paras 1 to 30 completion</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Daily Salah &amp; Masnoon Duas included</span>
                </div>
              </div>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href="/courses/nazra"
                  className="inline-flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-6 py-2.5 rounded-full text-sm"
                >
                  <span>Full Nazra Details</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact#trial-form"
                  className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-900 font-bold px-6 py-2.5 rounded-full text-sm hover:bg-emerald-100"
                >
                  Book Free Nazra Trial
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5 order-1 lg:order-2 aspect-[16/10] rounded-2xl border border-emerald-100 bg-emerald-50/40 p-2 overflow-hidden">
              <img
                src="/images/nazra-program.svg"
                alt="Online Nazra Quran Pak reading classroom"
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          {/* Course 3 & 4: Qaida & Tajweed */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div
              id="noorani-qaida"
              className="bg-white border border-emerald-100 rounded-3xl overflow-hidden shadow-sm flex flex-col"
            >
              <div className="aspect-[16/10] w-full bg-emerald-50/40 p-2 border-b border-emerald-100">
                <img
                  src="/images/qaida-tajweed.svg"
                  alt="Noorani Qaida step by step course"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="p-7 space-y-3 flex-1 flex flex-col">
                <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
                  Foundation Course • Ages 4–9
                </span>
                <h3 className="text-2xl font-extrabold text-emerald-950">
                  3. Noorani Qaida for Young Beginners
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed flex-1">
                  Before reading the Holy Quran, children need a rock-solid
                  foundation in Arabic phonics. Our Noorani Qaida curriculum
                  teaches individual and joined letter forms, short vowels
                  (Fatha, Kasra, Damma), Tanween, Sukoon, Tashdeed, and Madd
                  signs through visual drills and interactive games. Most
                  children graduate from Qaida to Surah Al-Fatihah and Juz 1
                  within 3 to 5 months.
                </p>
                <Link
                  href="/contact#trial-form"
                  className="inline-flex items-center gap-2 text-emerald-800 font-bold text-sm pt-2"
                >
                  <span>Enroll in Noorani Qaida</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div
              id="tajweed"
              className="bg-white border border-emerald-100 rounded-3xl overflow-hidden shadow-sm flex flex-col"
            >
              <div className="aspect-[16/10] w-full overflow-hidden border-b border-emerald-100">
                <img
                  src="/images/hero-quran-kids.jpg"
                  alt="Tajweed and Quran translation online course"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="p-7 space-y-3 flex-1 flex flex-col">
                <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
                  Refinement &amp; Ahadis Track • Ages 9–18 &amp; Adults
                </span>
                <h3 className="text-2xl font-extrabold text-emerald-950">
                  4. Tajweed, Translation &amp; Ahadis Studies
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed flex-1">
                  For older children and teenagers who already read the Quran
                  but wish to perfect melodic recitation and understand Allah&apos;s
                  message alongside Prophetic Sunnah, this course dives into
                  Makharij-ul-Huruf, Noon and Meem Sakinah rules, word-by-word
                  translation, and <strong>Ahadis Studies</strong> (40 Hadith
                  Nawawi &amp; Riyad-us-Saliheen—also included in our Rs. 7,000
                  Premium Package).
                </p>
                <Link
                  href="/contact#trial-form"
                  className="inline-flex items-center gap-2 text-emerald-800 font-bold text-sm pt-2"
                >
                  <span>Enroll in Tajweed &amp; Translation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Age Roadmap Editorial Guide */}
          <div className="bg-emerald-50/60 border border-emerald-100 rounded-3xl p-8 space-y-6">
            <div className="max-w-3xl space-y-2">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-emerald-950">
                Choosing the Right Course for Your Child&apos;s Age &amp; Goal
              </h2>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                During your 3-day free trial assessment, our senior coordinator
                evaluates letter recognition, fluency, and memory comfort to
                recommend the ideal pathway. Below is how most families progress
                with Noor Quran Academy across elementary and middle school
                years:
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  age: "Ages 4 to 6",
                  track: "Noorani Qaida + Short Surahs",
                  desc: "25–30 minute gentle sessions focused on Arabic letter shapes, joyful repetition, Bismillah, Surah Al-Fatihah, and daily bedtime Duas.",
                },
                {
                  age: "Ages 7 to 11",
                  track: "Nazra Completion or Juz Amma Hifz",
                  desc: "Structured daily reading across the Mushaf with practical Tajweed rules, or gradual Hifz of the final Juz alongside school studies.",
                },
                {
                  age: "Ages 12 to 16+",
                  track: "Full Hifz-ul-Quran or Tajweed & Translation",
                  desc: "Dedicated 45–60 minute Hifz blocks using Sabaq-Sabqi-Manzil, or deep Tajweed refinement paired with Surah meaning and Islamic etiquette.",
                },
              ].map((item) => (
                <div
                  key={item.age}
                  className="bg-white border border-emerald-100 rounded-2xl p-6 space-y-2"
                >
                  <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
                    {item.age}
                  </span>
                  <h3 className="text-lg font-extrabold text-emerald-950">
                    {item.track}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
            <div className="pt-2">
              <Link
                href="/contact#trial-form"
                className="inline-flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-7 py-3 rounded-full text-sm"
              >
                <BookOpen className="w-4 h-4" />
                <span>Schedule Free Placement Assessment</span>
              </Link>
            </div>
          </div>

          {/* Detailed Classroom Methodology & Course Comparison */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start bg-white border border-emerald-100 rounded-3xl p-8 shadow-xs">
            <div className="lg:col-span-6 space-y-4 text-slate-700 leading-relaxed">
              <h2 className="text-2xl font-extrabold text-emerald-950">
                Inside Our Live 1-on-1 Online Quran Classroom
              </h2>
              <p>
                Parents who are new to online Islamic schooling often wonder how
                a teacher keeps a six- or ten-year-old focused over video. Our
                instructors use screen-shared interactive Mushafs and Noorani
                Qaida boards equipped with real-time digital pointers. As your
                child reads, the tutor highlights individual vowels, Madd
                elongations, and stopping symbols directly on the page while
                demonstrating exact tongue and lip positions on webcam.
              </p>
              <p>
                Because the session is strictly one-on-one, zero minutes are
                wasted waiting for other students to finish their turns. Shy
                children speak up comfortably without peer pressure, and bright
                fast learners move ahead as quickly as their accuracy allows.
                Every lesson also weaves in practical Salah etiquette, Wudu
                steps, and short daily Masnoon Duas so Quranic reading translates
                into joyful worship at home.
              </p>
              <p>
                Parents also receive clear monthly study summaries detailing the
                exact Surah, ayah range, or Qaida lesson completed, along with
                specific home practice pointers. Whether your family prefers
                morning slots before school, afternoon sessions, or weekend
                intensives, our scheduling team ensures seamless consistency
                year-round including during school holidays and Ramadan.
              </p>
              <p>
                Additionally, families can pair every online course with
                matching physical books from our{" "}
                <Link href="/products" className="text-emerald-700 font-bold underline">
                  Islamic Products Store
                </Link>
                —including the 15-Line Hifz Quran Pak, Color-Coded Tajweed
                Mushaf, and Illustrated Noorani Qaida—so your child reads from
                the exact same layout at their study desk and on screen.
              </p>
            </div>
            <div className="lg:col-span-6 space-y-4">
              <h3 className="text-xl font-extrabold text-emerald-950">
                Quick Program Comparison for Parents
              </h3>
              <div className="space-y-3 text-sm">
                {[
                  {
                    name: "Noorani Qaida",
                    detail:
                      "3–5 Months • 3 to 5 classes/week • Ideal for complete beginners learning Arabic letters and joining.",
                  },
                  {
                    name: "Nazra Quran Pak",
                    detail:
                      "1.5–2.5 Years • 3 to 5 classes/week • Covers fluent recitation of all 30 Juz with Makharij and basic Tajweed.",
                  },
                  {
                    name: "Hifz-ul-Quran",
                    detail:
                      "1.5–4 Years • 5 to 6 classes/week • Complete or Juz Amma memorization via Sabaq, Sabqi, and Manzil.",
                  },
                  {
                    name: "Tajweed & Translation",
                    detail:
                      "6–12 Months • 2 to 3 classes/week • Deep articulation mastery, Qira'at flow, and word-by-word meaning.",
                  },
                ].map((row) => (
                  <div
                    key={row.name}
                    className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-100"
                  >
                    <p className="font-extrabold text-emerald-950">{row.name}</p>
                    <p className="text-slate-600 mt-0.5">{row.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
