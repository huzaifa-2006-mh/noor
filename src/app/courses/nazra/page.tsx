import React from "react";
import Link from "next/link";
import {
  BookOpen,
  CheckCircle2,
  Sparkles,
  Volume2,
  Award,
  ArrowRight,
  ShoppingBag,
} from "lucide-react";
import SiteShell from "@/components/SiteShell";
import { getPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return getPageMetadata("nazra", {
    title: "Online Nazra Quran Classes for Kids | Fluent Recitation & Tajweed",
    description:
      "Teach your child fluent Quran Pak reading (Nazra) with accurate Makharij and Tajweed rules through warm, engaging 1-on-1 online lessons.",
  });
}

export default function NazraCoursePage() {
  return (
    <SiteShell>
      {/* Hero */}
      <section className="bg-gradient-to-br from-white via-emerald-50/50 to-emerald-100/30 border-b border-emerald-100 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-emerald-800 bg-emerald-100 px-3.5 py-1.5 rounded-full">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              Nazra Quran Pak Program for Kids
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-emerald-950 leading-tight">
              Online Nazra Quran: Fluent, Confident Recitation From Day One
            </h1>
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              Learning to read the Holy Quran Pak fluently by sight—known as{" "}
              <strong>Nazra Quran</strong>—is the foundational gift every Muslim
              parent gives their child. Through cheerful one-on-one live
              classes, our certified male and female teachers guide children
              step by step from Noorani Qaida letter recognition all the way to
              reading all 30 Juz smoothly with authentic Makharij and basic
              Tajweed.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/contact#trial-form"
                className="inline-flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-7 py-3.5 rounded-full text-sm shadow-sm"
              >
                <BookOpen className="w-4 h-4" />
                <span>Book 3-Day Free Nazra Trial</span>
              </Link>
              <Link
                href="/products/color-coded-tajweed-quran-pak"
                className="inline-flex items-center gap-2 bg-white border border-emerald-200 hover:bg-emerald-50 text-emerald-900 font-bold px-6 py-3.5 rounded-full text-sm"
              >
                <ShoppingBag className="w-4 h-4 text-emerald-700" />
                <span>Shop Tajweed Quran Pak</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden border-4 border-white shadow-2xl shadow-emerald-950/10 bg-white aspect-[16/10] p-2">
              <img
                src="/images/nazra-program.svg"
                alt="Interactive Online Nazra Quran Classroom"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum & Deep Guide (~850+ words) */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 aspect-[16/10] rounded-3xl border border-emerald-100 shadow-md bg-emerald-50/30 p-2 overflow-hidden">
              <img
                src="/images/qaida-tajweed.svg"
                alt="Noorani Qaida to Nazra progression steps"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="lg:col-span-7 space-y-5 text-slate-700 leading-relaxed">
              <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">
                Zero Guesswork, Pure Articulation
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-emerald-950">
                Why Proper Nazra Foundations Prevent Lifelong Recitation Errors
              </h2>
              <p>
                Many adults wish they had learned correct Arabic pronunciation
                when they were young. Because English and Urdu lack several
                distinct Arabic throat and emphatic letters—such as{" "}
                <em>Ain (ع)</em>, <em>Ha (ح)</em>, <em>Qaf (ق)</em>, and{" "}
                <em>Dad (ض)</em>—children often substitute familiar sounds if
                not corrected early. In Quranic recitation, changing a single
                letter or vowel length can unintentionally alter the meaning of a
                verse.
              </p>
              <p>
                At Noor Quran Academy, our Nazra instructors are specially
                trained to teach children in plain, relatable language. Instead
                of overwhelming a six-year-old with dense linguistic terminology,
                teachers demonstrate mouth shapes visually on webcam, use
                color-coded screen highlighting, and gently guide each syllable
                until correct pronunciation becomes natural muscle memory.
              </p>
              <p>
                Once a child graduates from Noorani Qaida, they transition into
                Surah Al-Fatihah and Juz 1 (or Juz 30 for younger learners to
                build immediate recognition of Salah Surahs). Every class mixes
                warm recitation practice, brief Tajweed pointers, and short
                character-building lessons from the Prophetic Sunnah.
              </p>
            </div>
          </div>

          {/* 4-Stage Nazra Roadmap */}
          <div className="space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <h2 className="text-3xl font-extrabold text-emerald-950">
                The 4-Stage Nazra Quran Mastery Path
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Every student progresses through clear milestones with monthly
                parent feedback so you always know exactly where your child
                stands.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  stage: "Stage 1",
                  title: "Qaida & Letter Makharij",
                  desc: "Mastering all 29 Arabic letters, joined shapes, short vowels (Harakaat), and distinguishing heavy vs. light letters accurately.",
                },
                {
                  stage: "Stage 2",
                  title: "Word Joining & Short Surahs",
                  desc: "Reading full words smoothly with Sukoon, Tashdeed, and Tanween while memorizing Surah Al-Fatihah and the final 10 Surahs for Salah.",
                },
                {
                  stage: "Stage 3",
                  title: "Guided Juz Recitation",
                  desc: "Reading consecutive pages across Juz 1–15 while applying Ghunnah, Qalqalah, Madd counts, and proper stopping rules (Waqf).",
                },
                {
                  stage: "Stage 4",
                  title: "Complete Khatam-ul-Quran",
                  desc: "Independent, melodic fluency across all 30 Juz, qualifying the student for Hifz-ul-Quran or advanced Tajweed & Translation.",
                },
              ].map((s) => (
                <div
                  key={s.stage}
                  className="bg-emerald-50/40 border border-emerald-200/80 rounded-3xl p-6 space-y-3"
                >
                  <span className="inline-block text-xs font-extrabold uppercase tracking-wider bg-emerald-700 text-white px-3 py-1 rounded-full">
                    {s.stage}
                  </span>
                  <h3 className="text-lg font-extrabold text-emerald-950">
                    {s.title}
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Bonus Islamic Essentials + Physical Book Recommendation */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-emerald-50/60 border border-emerald-100 rounded-3xl p-7 sm:p-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-emerald-950">
                Included With Every Nazra Enrollment: Salah, Duas &amp; Adab
              </h2>
              <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
                Parents love that our Nazra classes go beyond reading words on a
                page. During the final five minutes of each lesson, teachers
                nurture practical Islamic habits suited to your child&apos;s
                age:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-800 font-medium">
                {[
                  "Step-by-step Wudu & Five Daily Prayers",
                  "Six Kalimas & Iman-e-Mufassal",
                  "Daily Masnoon Duas (eating, sleeping, travel)",
                  "Respect for parents, honesty & kindness",
                  "Short stories of Prophets & Companions",
                  "Etiquette of handling the Holy Quran Pak",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div className="pt-3 flex flex-wrap gap-3">
                <Link
                  href="/contact#trial-form"
                  className="inline-flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-6 py-3 rounded-full text-sm"
                >
                  <span>Start Free Nazra Classes</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/products/illustrated-noorani-qaida-kids-duas-bundle"
                  className="inline-flex items-center gap-2 bg-white border border-emerald-200 text-emerald-900 font-bold px-5 py-3 rounded-full text-sm hover:bg-emerald-50"
                >
                  <span>Order Kids Noorani Qaida Bundle</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="bg-white border border-emerald-100 rounded-2xl p-5 space-y-2 text-center shadow-xs">
                <Volume2 className="w-7 h-7 text-emerald-700 mx-auto" />
                <h4 className="font-extrabold text-emerald-950 text-sm">
                  Crystal Audio Drills
                </h4>
                <p className="text-xs text-slate-600">
                  Slow, clear teacher modeling for every Arabic vowel.
                </p>
              </div>
              <div className="bg-white border border-emerald-100 rounded-2xl p-5 space-y-2 text-center shadow-xs">
                <Award className="w-7 h-7 text-amber-500 mx-auto" />
                <h4 className="font-extrabold text-emerald-950 text-sm">
                  Khatam Certificate
                </h4>
                <p className="text-xs text-slate-600">
                  Official academy diploma upon completing all 30 Juz.
                </p>
              </div>
                <div className="bg-emerald-50/70 border border-emerald-100 rounded-2xl p-4 flex items-center gap-4 shadow-xs col-span-2">
                <img
                  src="/images/product-tajweed-quran.svg"
                  alt="Color Coded Tajweed Quran Pak"
                  className="w-20 h-16 object-contain rounded-lg bg-emerald-50 p-1"
                />
                <div>
                  <p className="text-xs font-bold uppercase text-emerald-700">
                    Recommended Companion
                  </p>
                  <p className="text-sm font-extrabold text-emerald-950">
                    Color-Coded Tajweed Quran Pak
                  </p>
                  <Link
                    href="/products"
                    className="text-xs font-bold text-emerald-700 underline"
                  >
                    Available in our Products Store →
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Editorial Section for Nazra Depth */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start bg-white border border-emerald-100 rounded-3xl p-8 shadow-xs">
            <div className="lg:col-span-6 space-y-4 text-slate-700 leading-relaxed">
              <h2 className="text-2xl font-extrabold text-emerald-950">
                Common Nazra Reading Mistakes Our Teachers Gently Correct
              </h2>
              <p>
                Children who previously rushed through Quran reading without
                structured guidance frequently develop habits that are hard to
                undo later in life—such as skipping Sukoon stops, rushing over
                Shaddah letters, lengthening short Harakaat vowels into Madd, or
                confusing similar letters like <em>Seen (س)</em> and{" "}
                <em>Saad (ص)</em> or <em>Ta (ت)</em> and <em>Taa (ط)</em>.
              </p>
              <p>
                During the initial assessment of our Nazra Quran program, our
                teachers politely diagnose these exact areas and incorporate
                short 5-minute targeted drills at the start of every lesson.
                Within weeks, parents notice a remarkable transformation:
                hesitant, choppy word-by-word guessing evolves into calm,
                confident, melodic recitation that brings peace to the entire
                home.
              </p>
            </div>
            <div className="lg:col-span-6 space-y-4 text-slate-700 leading-relaxed">
              <h2 className="text-2xl font-extrabold text-emerald-950">
                Building a Daily Tilawat Habit Beyond the Screen
              </h2>
              <p>
                Our goal is never merely completing 30 Juz as a one-time
                checklist; we want your child to open the Quran Pak willingly
                for the rest of their lives. Teachers encourage students to
                recite Surah Al-Kahf on Fridays, Ayat-ul-Kursi after every
                prayer, and protective Quls before bedtime.
              </p>
              <p>
                Many families pair our live online classes with a physical{" "}
                <Link
                  href="/products/color-coded-tajweed-quran-pak"
                  className="text-emerald-700 font-bold underline"
                >
                  Color-Coded Tajweed Quran Pak
                </Link>{" "}
                or{" "}
                <Link
                  href="/products/illustrated-noorani-qaida-kids-duas-bundle"
                  className="text-emerald-700 font-bold underline"
                >
                  Illustrated Noorani Qaida
                </Link>{" "}
                from our bookstore so children hold their own sacred Mushaf
                respectfully on a wooden rehal while learning online.
              </p>
              <p>
                Parents frequently ask whether younger kids ages five to seven
                can focus for a full thirty-minute Nazra session. Our teachers
                keep energy light and varied—splitting class time into ten
                minutes of fresh recitation, ten minutes of revision from
                yesterday&apos;s page, five minutes of letter-sound recognition,
                and five minutes of Masnoon Duas or a short story from the
                Prophetic Seerah. This gentle rhythm maintains curiosity, builds
                steady confidence, and prepares children seamlessly if they
                later decide to join our Hifz-ul-Quran track.
              </p>
              <p>
                Every month, mothers and fathers receive a structured Nazra
                progress summary noting exact Surahs completed, Makharij letters
                mastered, and short home reading tips so the whole family stays
                proudly involved in the child&apos;s journey toward Khatam-ul-Quran.
              </p>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
