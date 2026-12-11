import React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  HeartHandshake,
  BookOpen,
  Globe2,
  Award,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import SiteShell from "@/components/SiteShell";
import { getPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return getPageMetadata("about", {
    title: "About Noor Quran Academy | Mission, Scholars & Teaching Values",
    description:
      "Learn about Noor Quran Academy's mission to connect children worldwide with certified Hifz and Nazra Quran teachers and authentic Islamic books.",
  });
}

export default function AboutPage() {
  return (
    <SiteShell>
      {/* Hero Banner */}
      <section className="bg-gradient-to-b from-emerald-50/70 to-white border-b border-emerald-100 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-emerald-700 bg-white border border-emerald-200 px-3.5 py-1.5 rounded-full">
              About Noor Quran Academy
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-emerald-950 leading-tight">
              Preserving Sacred Knowledge for the Next Generation
            </h1>
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              Noor Quran Academy was founded with a sincere educational mission:
              to make authentic, high-integrity Quranic instruction accessible
              to Muslim children everywhere—whether they live in bustling cities
              of the United Kingdom, North America, Europe, Australia, the Gulf,
              or South Asia.
            </p>
            <p className="text-slate-700 leading-relaxed">
              What began as a small circle of dedicated Huffaz and Qaris
              mentoring neighborhood families has grown into an international
              digital campus known for structured <strong>Hifz-ul-Quran</strong>{" "}
              memorization, gentle <strong>Nazra Quran</strong> recitation for
              children, and an authentic Islamic bookstore delivering verified
              Quran Pak editions and classical Hadith collections straight to
              family bookshelves.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden border-4 border-white shadow-2xl shadow-emerald-950/10 aspect-[16/10] bg-white">
              <img
                src="/images/about-academy.jpg"
                alt="Noor Quran Academy study studio and Islamic library"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Deep Editorial Content (~850+ words across sections) */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-5 text-slate-700 leading-relaxed">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-emerald-950">
                Why We Built an Academy Centered on Children&apos;s Hifz &amp; Nazra
              </h2>
              <p>
                Teaching the Book of Allah to children requires far more than
                technical fluency in Arabic letters. Young learners thrive when
                they feel respected, encouraged, and spiritually inspired by
                their mentor. Too often, families face a difficult dilemma:
                local mosque classes are overcrowded or clash with after-school
                schedules, while unverified online platforms assign rotating
                instructors with inconsistent pronunciation standards.
              </p>
              <p>
                At Noor Quran Academy, we solved both challenges through a
                strictly curated one-on-one model. Every student is paired with
                a consistent, vetted teacher—male or female—who learns the
                child&apos;s personality, attention span, and school workload.
                In our <strong>Nazra Quran</strong> classes, children never feel
                rushed or embarrassed to repeat a difficult letter; instead, our
                teachers use interactive whiteboards, color-coded Tajweed
                guides, and clear articulation exercises until the student reads
                with effortless confidence.
              </p>
              <p>
                In our <strong>Hifz-ul-Quran</strong> track, we reject chaotic
                rote memorization that leads to quick forgetting. Our curriculum
                is anchored in the centuries-old South Asian and Madani Hifz
                discipline: daily new memorization (<em>Sabaq</em>), continuous
                weekly review (<em>Sabqi</em>), and structured long-term
                consolidation (<em>Manzil</em>). Every completed Juz is
                evaluated by an independent senior examiner so parents have
                complete certainty in the quality of their child&apos;s Hifz.
              </p>

              <h3 className="text-xl font-extrabold text-emerald-950 pt-4">
                Beyond Screen Lessons: Building a Complete Islamic Home Library
              </h3>
              <p>
                We believe that children form a deeper bond with Islam when
                physical books surround them at home. That is why Noor Quran
                Academy operates a dedicated Islamic Products Store alongside
                our live classes. Families can order the exact 15-Line Hifz
                Quran Pak used by our Huffaz, Color-Coded Tajweed Mushafs for
                young Nazra readers, illustrated Noorani Qaida workbooks, and
                heirloom multi-volume Hadith sets including Sahih Al-Bukhari,
                Sahih Muslim, and Riyad-us-Saliheen.
              </p>
              <p>
                By combining structured daily live instruction with physical
                Mushafs and authentic Prophetic traditions, parents create a
                vibrant Islamic household where the Quran is recited accurately,
                memorized with love, and lived through noble character (Adab and
                Akhlaq).
              </p>

              <h3 className="text-xl font-extrabold text-emerald-950 pt-4">
                Our Global Classroom Experience &amp; Parent Partnership
              </h3>
              <p>
                Every class at Noor Quran Academy is designed around transparency
                and partnership with parents. Unlike anonymous platforms where
                parents rarely know what their child covered that week, our
                academic coordinators maintain active communication with
                families via WhatsApp and email. At the end of every month, you
                receive a clear evaluation highlighting Surah or Qaida
                progress, specific Makharij letters your child mastered,
                attendance consistency, and gentle recommendations for brief home
                revision.
              </p>
              <p>
                Whether a child joins from London before school, from Toronto
                right after homework, or from Melbourne on weekend mornings, our
                digital classrooms replicate the warmth and adab of a traditional
                maktab without the stress of traffic or harsh classroom
                environments. Teachers begin each lesson with salam, ask about
                the student&apos;s day, listen carefully to yesterday&apos;s
                review, and end with a short dua for knowledge and blessing.
              </p>

              <h3 className="text-xl font-extrabold text-emerald-950 pt-4">
                Academic Governance &amp; Continuous Quality Assurance
              </h3>
              <p>
                Our curriculum is overseen by senior Huffaz and certified Qira&apos;at
                scholars who regularly audit live recordings and conduct
                independent Juz-by-Juz examinations. This guarantees that
                whether your child studies with a male Qari or a female Alimah,
                the academy&apos;s Tajweed and memorization standards remain
                uniformly high across every single classroom worldwide.
              </p>
              <p>
                Above all, Noor Quran Academy measures success not merely by
                certificates awarded, but by seeing children eagerly run to their
                study desk when class time arrives, recite Surah Al-Fatihah with
                confidence during daily Salah, and develop a lifelong love for
                the words of Allah.
              </p>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="bg-emerald-50/70 border border-emerald-200 rounded-3xl p-7 space-y-5">
                <div className="flex items-center gap-4">
                  <img
                    src="/images/logo.jpg"
                    alt="Noor Quran Academy Emblem"
                    className="w-16 h-16 rounded-full border-2 border-emerald-700/20 object-cover bg-white"
                  />
                  <div>
                    <h3 className="text-lg font-extrabold text-emerald-950">
                      The Meaning of Our Emblem
                    </h3>
                    <p className="text-xs font-semibold text-emerald-700">
                      نُور القُرْآن أَكَادِيمِي
                    </p>
                  </div>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Our circular seal displays an open illuminated Mushaf beneath
                  a golden crescent moon, symbolizing how the light (Noor) of
                  the Holy Quran guides every generation from childhood into
                  lifelong righteousness.
                </p>
                <div className="space-y-2.5 pt-2 border-t border-emerald-200/70 text-sm text-emerald-950 font-medium">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>Zero group crowding — 100% 1-on-1 attention</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>Dedicated female Alimah faculty for sisters &amp; kids</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>Strict child online safety &amp; parent visibility</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>Transparent tuition with 3-day free evaluation</span>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl overflow-hidden border border-emerald-100 shadow-sm aspect-[16/10]">
                <img
                  src="/images/hero-quran-kids.jpg"
                  alt="Online Quran student learning with teacher"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* 4 Core Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: ShieldCheck,
                title: "Child Safeguarding First",
                desc: "Every instructor undergoes identity verification, reference checks, and live teaching observation before meeting any student.",
              },
              {
                icon: Award,
                title: "Authentic Ijazah Lineage",
                desc: "Our senior faculty hold certified Tajweed and Qira'at Ijazah credentials ensuring zero compromise on pronunciation.",
              },
              {
                icon: HeartHandshake,
                title: "Gentle Mentorship",
                desc: "We cultivate love for the Quran through patience, praise, and interactive storytelling—never harshness or fear.",
              },
              {
                icon: Globe2,
                title: "Global Flexibility",
                desc: "Families schedule morning, after-school, or weekend classes seamlessly across London, New York, Toronto, Sydney, and Lahore.",
              },
            ].map((pillar) => (
              <div
                key={pillar.title}
                className="bg-emerald-50/40 border border-emerald-100 rounded-2xl p-6 space-y-3"
              >
                <pillar.icon className="w-7 h-7 text-emerald-700" />
                <h3 className="text-lg font-extrabold text-emerald-950">
                  {pillar.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-emerald-900 rounded-3xl p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2">
              <h2 className="text-2xl font-extrabold">
                Experience Our Teaching Firsthand
              </h2>
              <p className="text-emerald-100 text-sm sm:text-base max-w-xl">
                Reserve three complimentary live trial lessons and let your
                child meet their potential Hifz or Nazra mentor today.
              </p>
            </div>
            <Link
              href="/contact#trial-form"
              className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold px-7 py-3.5 rounded-full text-sm shrink-0"
            >
              <BookOpen className="w-4 h-4" />
              <span>Book 3-Day Free Trial</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
