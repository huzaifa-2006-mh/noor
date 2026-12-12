import React from "react";
import Link from "next/link";
import {
  BookOpen,
  Award,
  ShieldCheck,
  Clock,
  Users,
  Star,
  CheckCircle2,
  ArrowRight,
  ShoppingBag,
  Sparkles,
  GraduationCap,
  BookMarked,
} from "lucide-react";
import SiteShell from "@/components/SiteShell";
import { getPageMetadata } from "@/lib/seo";
import { getProducts, getSiteSettings } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return getPageMetadata("home", {
    title: "Noor Quran Academy | Online Hifz, Nazra & Ahadis Classes",
    description:
      "Enroll your children in live 1-on-1 online Hifz-ul-Quran, Nazra Quran, and Ahadis classes with certified male & female tutors.",
  });
}

export default async function HomePage() {
  const [settings, featuredProducts] = await Promise.all([
    getSiteSettings(),
    getProducts({ featuredOnly: true }),
  ]);

  return (
    <SiteShell>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-emerald-50/50 to-emerald-100/40 border-b border-emerald-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-900 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>Karachi Offline · Pakistan Online · Certificate Awarded</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-extrabold text-emerald-950 leading-[1.12] tracking-tight">
                Karachi Aur Pakistan Mein{" "}
                <span className="text-emerald-700">Hifz</span>,{" "}
                <span className="text-emerald-700">Nazra</span> &amp;{" "}
                <span className="text-emerald-700">Ahadis</span> Ki Taleem
              </h1>

              <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                Noor Quran Academy mein bacho ko ون آن ون Hifz-ul-Quran, Nazra
                Quran aur Ahadis ki classes di jati hain. Karachi mein offline
                aur poore Pakistan mein online. Har course mukammal karne par
                baaqaida <strong>Certificate</strong> diya jata hai. Sirf
                certified male Qari aur Huffaz ustaad — Rs. 2,000/month se
                shuru.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  href="/contact#trial-form"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-800 to-emerald-700 hover:from-emerald-900 hover:to-emerald-800 text-white font-bold px-7 py-3.5 rounded-full shadow-md shadow-emerald-900/15 transition-all text-sm sm:text-base"
                >
                  <span>{settings.trial_cta_text}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 bg-white hover:bg-emerald-50 text-emerald-900 border border-emerald-200 font-bold px-6 py-3.5 rounded-full transition-all text-sm sm:text-base shadow-xs"
                >
                  <ShoppingBag className="w-4 h-4 text-emerald-700" />
                  <span>Shop Quran &amp; Hadith Books</span>
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-5 border-t border-emerald-100">
                <div>
                  <p className="text-2xl font-extrabold text-emerald-900">1-on-1</p>
                  <p className="text-xs font-medium text-slate-600">Male Certified Tutors</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-emerald-900">Rs. 2,000</p>
                  <p className="text-xs font-medium text-slate-600">Monthly Plans Start From</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-emerald-900">Certificate</p>
                  <p className="text-xs font-medium text-slate-600">Awarded on Completion</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden border-4 border-white shadow-2xl shadow-emerald-950/15 bg-white">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src="/images/hero-quran-kids.jpg"
                    alt="Child attending live one-on-one online Quran class with certified tutor"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="p-4 sm:p-5 bg-white border-t border-emerald-100 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <img
                      src="/images/logo.jpg"
                      alt="Noor Quran Academy Crest"
                      className="w-11 h-11 rounded-full object-contain border border-emerald-200 bg-white shrink-0"
                    />
                    <div>
                      <p className="text-sm font-extrabold text-emerald-950">
                        Hifz, Nazra &amp; Ahadis for Ages 4–16
                      </p>
                      <p className="text-xs text-emerald-700 font-medium">
                        Male &amp; Female Ijazah-Certified Teachers
                      </p>
                    </div>
                  </div>
                  <span className="hidden sm:inline-flex items-center gap-1 bg-emerald-800 text-white text-xs font-bold px-3 py-1.5 rounded-full shrink-0">
                    <Star className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />
                    4.9/5 Parents
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Specialized Services: Hifz, Nazra & Ahadis */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-100">
              Our Flagship Programs
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-emerald-950">
              Structured Hifz, Nazra &amp; Ahadis Education for Children
            </h2>
            <div className="gold-divider mx-auto" />
            <p className="text-slate-600 leading-relaxed">
              Every child has a unique pace. Rather than crowded group calls,
              we design a personalized 1-on-1 pathway covering Noorani Qaida,
              fluent Nazra reading, complete Hifz-ul-Quran memorization, and
              authentic Prophetic Ahadis studies.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Hifz Card */}
            <div className="bg-emerald-50/40 border border-emerald-200/80 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-emerald-50">
                <img
                  src="/images/hifz-program.jpg"
                  alt="Online Hifz-ul-Quran memorization class for children"
                  className="w-full h-full object-cover object-top"
                />
                <span className="absolute top-4 left-4 bg-emerald-900 text-amber-300 text-xs font-bold px-3.5 py-1.5 rounded-full shadow-xs">
                  Memorization Track
                </span>
              </div>
              <div className="p-7 sm:p-8 flex-1 flex flex-col space-y-4">
                <h3 className="text-2xl font-extrabold text-emerald-950">
                  Online Hifz-ul-Quran Program for Kids
                </h3>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  Our Hifz-ul-Quran program helps children memorize the entire
                  Holy Quran—or selected Surahs and Juz Amma—alongside regular
                  school studies. Using <strong>Sabaq</strong> (new lesson),{" "}
                  <strong>Sabqi</strong> (7-day review), and{" "}
                  <strong>Manzil</strong> (long-term retention), our Huffaz
                  teachers ensure rock-solid memory and authentic Tajweed.
                </p>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>15-Line Hifz Mushaf alignment with visual memory cues</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>Weekly Juz tests &amp; monthly parent progress scorecards</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>Available with Ahadis Studies in our Rs. 7,000 Premium plan</span>
                  </li>
                </ul>
                <div className="pt-2 mt-auto">
                  <Link
                    href="/courses/hifz"
                    className="inline-flex items-center gap-2 text-emerald-800 font-bold hover:text-emerald-950 text-sm"
                  >
                    <span>Explore Hifz Curriculum</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Nazra Card */}
            <div className="bg-white border border-emerald-200/80 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-emerald-50/40 p-2">
                <img
                  src="/images/nazra-program.svg"
                  alt="Online Nazra Quran reading classroom interface for kids"
                  className="w-full h-full object-contain rounded-2xl"
                />
                <span className="absolute top-4 left-4 bg-emerald-700 text-white text-xs font-bold px-3.5 py-1.5 rounded-full shadow-xs">
                  Fluent Reading Track
                </span>
              </div>
              <div className="p-7 sm:p-8 flex-1 flex flex-col space-y-4">
                <h3 className="text-2xl font-extrabold text-emerald-950">
                  Nazra Quran Pak Reading for Children
                </h3>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  Our Nazra Quran course takes young beginners from learning the
                  Arabic alphabet in Noorani Qaida to reading the complete 30
                  Juz of the Holy Quran fluently by sight. Teachers demonstrate
                  exact articulation points (Makharij) on camera so children
                  master vowels, Sukoon, Shaddah, and Tajweed rules accurately.
                </p>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>Seamless transition from Noorani Qaida to Surah reading</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>Practical application of Ghunnah, Qalqalah, and Madd</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>Daily Masnoon Duas, Six Kalimas &amp; Salah essentials included</span>
                  </li>
                </ul>
                <div className="pt-2 mt-auto">
                  <Link
                    href="/courses/nazra"
                    className="inline-flex items-center gap-2 text-emerald-800 font-bold hover:text-emerald-950 text-sm"
                  >
                    <span>Explore Nazra Curriculum</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Ahadis Studies Highlight Strip */}
          <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-emerald-900 rounded-3xl p-7 sm:p-9 text-white grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-lg">
            <div className="lg:col-span-8 space-y-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider bg-amber-400 text-emerald-950 px-3 py-1 rounded-full">
                <BookMarked className="w-3.5 h-3.5" />
                Included in Premium Package (Rs. 7,000/mo)
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold">
                Authentic Ahadis &amp; Sunnah Character Classes for Kids
              </h3>
              <p className="text-sm sm:text-base text-emerald-100 leading-relaxed">
                Alongside Hifz and Nazra recitation, our academy teaches
                children authentic Prophetic traditions from{" "}
                <strong>40 Hadith Nawawi</strong> and{" "}
                <strong>Riyad-us-Saliheen</strong>—building sincere faith,
                respect for parents, honesty, and daily Sunnah habits.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold px-6 py-3.5 rounded-full text-sm transition-colors"
              >
                <span>View 2k, 5k &amp; 7k PKR Plans</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Parents Choose Noor Quran Academy */}
      <section className="py-16 lg:py-20 islamic-pattern-bg border-y border-emerald-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-3xl overflow-hidden border-4 border-white shadow-xl bg-white aspect-[16/10]">
                <img
                  src="/images/tutors-banner.jpg"
                  alt="Certified Quran tutor teaching live online class"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="rounded-3xl overflow-hidden border-4 border-white shadow-lg bg-white aspect-[16/10] p-2">
                <img
                  src="/images/qaida-tajweed.svg"
                  alt="4-step Noorani Qaida and Tajweed learning path"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">
                Why Families Trust Us
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-emerald-950 leading-tight">
                A Safe, Engaging &amp; Scholarly Islamic Learning Environment
              </h2>
              <p className="text-slate-700 leading-relaxed">
                Raising confident Muslim children today requires compassionate
                mentorship. Parents choose Noor Quran Academy because our
                educators blend traditional Islamic scholarship with gentle
                child pedagogy. Every lesson begins with warm encouragement,
                reviews yesterday&apos;s portion with patience, and introduces
                new verses or Noorani Qaida exercises at an age-appropriate
                pace.
              </p>
              <p className="text-slate-700 leading-relaxed">
                Whether your five-year-old is discovering Arabic letters for the
                very first time or your eleven-year-old is memorizing Surah
                Al-Baqarah after school, our one-on-one classrooms eliminate
                commute fatigue and classroom distractions. Parents can sit
                beside their child anytime and review our monthly evaluations
                detailing pronunciation milestones, attendance, and Hifz
                retention accuracy.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {[
                  {
                    icon: ShieldCheck,
                    title: "Vetted Male Tutors Only",
                    desc: "Background-checked Hafiz and Qari instructors fluent in Urdu and Arabic — no female staff.",
                  },
                  {
                    icon: Clock,
                    title: "Karachi Offline & Pakistan Online",
                    desc: "In-person classes in Karachi and online classes for all Pakistani cities.",
                  },
                  {
                    icon: GraduationCap,
                    title: "Certificate on Completion",
                    desc: "Every student receives an official Noor Quran Academy completion certificate signed by the principal.",
                  },
                  {
                    icon: Users,
                    title: "Sibling Family Discounts",
                    desc: "15% reduced monthly tuition when two or more children enroll together.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="bg-white border border-emerald-100 rounded-2xl p-5 shadow-xs space-y-2"
                  >
                    <item.icon className="w-6 h-6 text-emerald-700" />
                    <h3 className="font-bold text-emerald-950 text-base">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works (3 Steps) */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">
              Simple 3-Step Admission
            </span>
            <h2 className="text-3xl font-extrabold text-emerald-950">
              Begin Your Child&apos;s Quran Journey in Minutes
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: "01",
                title: "Register for Free Evaluation",
                body: "Submit our quick trial form or message us on WhatsApp (+92 334 1271463) with your child's age and course preference.",
              },
              {
                step: "02",
                title: "Attend 3 Free Trial Classes",
                body: "Meet your assigned certified male teacher in a live 1-on-1 session to test teaching warmth and pronunciation clarity — online or offline in Karachi.",
              },
              {
                step: "03",
                title: "Enroll & Earn Certificate",
                body: "Choose Rs. 2,000, Rs. 5,000, or Rs. 7,000 (with Ahadis) plan. On course completion, receive your official Noor Quran Academy certificate.",
              },
            ].map((s) => (
              <div
                key={s.step}
                className="relative bg-emerald-50/50 border border-emerald-100 rounded-3xl p-7 space-y-3"
              >
                <span className="inline-block text-xs font-extrabold tracking-widest bg-emerald-800 text-amber-300 px-3 py-1 rounded-full">
                  STEP {s.step}
                </span>
                <h3 className="text-xl font-extrabold text-emerald-950">
                  {s.title}
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {s.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Quran Pak & Hadith Books Store Preview */}
      <section className="py-16 lg:py-20 bg-emerald-50/40 border-y border-emerald-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">
                Noor Islamic Bookstore
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-emerald-950">
                Authentic Quran Pak &amp; Hadith Books
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Equip your home with our 15-Line Hifz Quran Pak, Color-Coded
                Tajweed editions, and hardcover Sahih Al-Bukhari &amp; Sahih
                Muslim volumes.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-6 py-3 rounded-full text-sm shrink-0"
            >
              <span>Browse All Products</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {featuredProducts.slice(0, 6).map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.slug}`}
                className="group bg-white border border-emerald-100 rounded-3xl overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col"
              >
                <div className="aspect-[4/3] bg-white p-5 relative overflow-hidden border-b border-emerald-50">
                  <img
                    src={product.image_url}
                    alt={product.title}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                  {product.badge && (
                    <span className="absolute top-3 left-3 bg-emerald-800 text-amber-300 text-[11px] font-bold px-3 py-1 rounded-full">
                      {product.badge}
                    </span>
                  )}
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
                    {product.category_name}
                  </span>
                  <h3 className="text-lg font-extrabold text-emerald-950 mt-1 group-hover:text-emerald-700">
                    {product.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 line-clamp-2 flex-1">
                    {product.short_description}
                  </p>
                  <div className="mt-4 pt-3 border-t border-emerald-50 flex items-center justify-between">
                    <span className="text-xl font-extrabold text-emerald-900">
                      Rs. {Math.round(Number(product.price)).toLocaleString("en-US")}
                    </span>
                    <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                      View Book <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Parent Testimonials & Final CTA */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">
              Parent Voices Worldwide
            </span>
            <h2 className="text-3xl font-extrabold text-emerald-950">
              Loved by Muslim Parents Across the Globe
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                quote:
                  "My 8-year-old son completed Noorani Qaida in four months and is now reading Surah Al-Baqarah in Nazra with remarkable Makharij. His teacher is patient and always punctual.",
                parent: "Sister Fatima K. — Lahore / London",
              },
              {
                quote:
                  "The Rs. 7,000 Premium package with Hifz and Ahadis has been a blessing. My daughter memorized 7 Juz and now practices daily Sunnah duas and 40 Hadith with joy.",
                parent: "Brother Tariq M. — Islamabad / Toronto",
              },
              {
                quote:
                  "Both my children attend Nazra classes online, and we also ordered the 15-Line Hifz Quran Pak and Sahih Al-Bukhari hardcover set from their store—exceptional print quality.",
                parent: "Dr. Amina S. — Karachi / Chicago",
              },
            ].map((t) => (
              <div
                key={t.parent}
                className="bg-emerald-50/40 border border-emerald-100 rounded-3xl p-7 space-y-4"
              >
                <div className="flex gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-slate-700 leading-relaxed italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <p className="text-xs font-extrabold text-emerald-950 uppercase tracking-wider">
                  {t.parent}
                </p>
              </div>
            ))}
          </div>

          {/* CTA Banner */}
          <div className="bg-emerald-950 rounded-3xl p-8 sm:p-12 text-white flex flex-col lg:flex-row items-center justify-between gap-8 shadow-xl border border-emerald-800">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-amber-300 text-xs font-bold uppercase tracking-wider">
                <Award className="w-4 h-4" />
                <span>3-Day Risk-Free Evaluation</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold">
                Ready to Start Your Child&apos;s Hifz, Nazra &amp; Ahadis Classes?
              </h2>
              <p className="text-emerald-100/90 text-sm sm:text-base">
                Book three complimentary one-on-one trial lessons today in
                Karachi (offline) or anywhere in Pakistan (online). Contact us
                on WhatsApp ({settings.whatsapp}).
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/contact#trial-form"
                className="bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold px-7 py-3.5 rounded-full text-sm transition-colors inline-flex items-center gap-2"
              >
                <BookOpen className="w-4 h-4" />
                <span>{settings.trial_cta_text}</span>
              </Link>
              <Link
                href="/pricing"
                className="bg-emerald-800 hover:bg-emerald-700 text-white border border-emerald-700 font-bold px-6 py-3.5 rounded-full text-sm transition-colors"
              >
                View Monthly Plans
              </Link>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
