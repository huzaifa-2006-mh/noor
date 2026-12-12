import React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Award,
  Languages,
  UserCheck,
  Heart,
  CheckCircle2,
  ArrowRight,
  BookOpen,
} from "lucide-react";
import SiteShell from "@/components/SiteShell";
import { getPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return getPageMetadata("tutors", {
    title: "Certified Male & Female Online Quran Tutors | Noor Quran Academy",
    description:
      "Meet our vetted, Ijazah-certified male Qaris and female Alimah Quran teachers trained in child-friendly online Hifz and Nazra instruction.",
  });
}

export default function TutorsPage() {
  return (
    <SiteShell>
      {/* Hero */}
      <section className="bg-gradient-to-b from-emerald-50/70 to-white border-b border-emerald-100 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-emerald-800 bg-emerald-100 px-3.5 py-1.5 rounded-full">
              Our Scholarly Faculty
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-emerald-950 leading-tight">
              Certified Male &amp; Female Quran Tutors Who Inspire Children
            </h1>
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              A great Quran teacher shapes how a child feels about Islam for the
              rest of their life. At Noor Quran Academy, less than 12% of
              applicants pass our academic, Tajweed, and child-pedagogy
              screening. Every instructor holds verified Hifz, Qira&apos;at, or
              Alim/Alimah credentials and is trained to conduct engaging,
              patient, English-fluent one-on-one classes online.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/contact#trial-form"
                className="inline-flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-7 py-3.5 rounded-full text-sm shadow-sm"
              >
                <BookOpen className="w-4 h-4" />
                <span>Meet Your Tutor in a Free Trial</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden border-4 border-white shadow-2xl shadow-emerald-950/15 aspect-[16/10] bg-white">
              <img
                src="/images/tutors-banner.jpg"
                alt="Certified Qari teaching live online Quran class"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vetting Process & Dedicated Female Teachers (~850+ words) */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-5 text-slate-700 leading-relaxed">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-emerald-950">
                Our 5-Stage Teacher Selection &amp; Safeguarding Standard
              </h2>
              <p>
                Parents entrust us with their most precious amanah—their
                children. That is why Noor Quran Academy never outsources
                classes to unverified freelancers. Every male Qari and female
                Alimah on our teaching roster completes a rigorous five-stage
                evaluation led by our principal and senior Qira&apos;at panel:
              </p>
              <p>
                <strong>Stage 1 — Scholarly Credential Verification:</strong>{" "}
                Candidates submit original Sanad, Ijazah, Huffaz, or Wifaq-ul-Madaris
                certificates confirming complete Quran memorization and formal
                Tajweed mastery.
              </p>
              <p>
                <strong>Stage 2 — Live Recitation &amp; Makharij Audit:</strong>{" "}
                Senior examiners test the applicant&apos;s live recitation across
                complex mutashabihat, Ghunnah, Madd, and Qalqalah passages to
                guarantee crystal-clear pronunciation.
              </p>
              <p>
                <strong>Stage 3 — English &amp; Urdu Communication Test:</strong>{" "}
                Because many students grow up in the UK, USA, Canada, or
                Australia, instructors must explain Tajweed rules, Duas, and
                Islamic manners clearly in warm, natural English as well as
                Urdu or Arabic when families prefer.
              </p>
              <p>
                <strong>Stage 4 — Child Psychology &amp; Patience Demo:</strong>{" "}
                Applicants deliver mock Nazra and Hifz lessons for young
                children, evaluated strictly on warmth, positive reinforcement,
                clear webcam eye contact, and digital whiteboard engagement.
              </p>
                <p>
                <strong>Stage 5 — Background Checks &amp; Quality Audits:</strong>{" "}
                Identity verification, reference screening, and ongoing monthly
                academic spot-checks ensure every classroom stays safe,
                respectful, and consistently productive.
              </p>

              <h3 className="text-xl font-extrabold text-emerald-950 pt-3">
                Languages, Cultural Understanding &amp; Consistent Mentorship
              </h3>
              <p>
                Children raised in London, New York, Toronto, Sydney, or Dubai
                frequently think and ask questions in English, while grandparents
                at home may cherish Urdu or Arabic recitation traditions. Our
                faculty bridges that gap effortlessly. Every instructor speaks
                clear, encouraging English alongside fluent Arabic recitation
                and Urdu where requested, helping young minds grasp Islamic
                concepts without language barriers.
              </p>
              <p>
                Equally important is teacher continuity. When your child bonds
                with an ustadh or ustadha over months and years, that mentor
                becomes a trusted Islamic role model—noticing when a student is
                tired after school, celebrating a tough Surah mastered, and
                praying for their success. Unlike marketplaces that assign random
                substitutes every week, Noor Quran Academy protects your child&apos;s
                permanent tutor pairing while offering seamless backup coverage
                only when a family explicitly requests a change.
              </p>
              <p>
                Every tutor also attends quarterly internal workshops covering
                online whiteboard pacing, interactive memory cues for young
                Huffaz, and gentle motivational techniques tailored for ages
                four through sixteen.
              </p>
              <p>
                Before finalizing your permanent schedule during the three-day
                trial period, parents receive direct feedback from the assigned
                teacher regarding the child&apos;s starting Qaida, Nazra, or
                Hifz level. If at any point you prefer switching between a male
                Qari and a female Alimah—or trying a different teaching pace as
                your child matures—our academic desk handles the transition
                smoothly within twenty-four hours without interrupting lessons.
              </p>
              <p>
                Above all, our instructors uphold the highest standards of adab,
                punctuality, and warmth in every online session. Parents often
                tell us their children look forward to class time because their
                teacher remembers their school milestones, greets them kindly,
                and celebrates every new Surah and Tajweed rule they master.
                Every child receives patient guidance tailored to their reading
                speed, age, and family goals.
              </p>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="bg-emerald-50/70 border border-emerald-200 rounded-3xl p-7 space-y-4">
                <span className="inline-block text-xs font-extrabold uppercase tracking-wider bg-emerald-800 text-amber-300 px-3 py-1 rounded-full">
                  Dedicated Sister Faculty
                </span>
                <h3 className="text-2xl font-extrabold text-emerald-950">
                  Qualified Female Quran Teachers for Kids &amp; Sisters
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Many mothers prefer female instructors for their daughters,
                  young sons, or themselves. Our female Hafizah and Alimah
                  teachers conduct lessons from quiet, private home studios with
                  full privacy, gentle nurturing energy, and deep expertise in
                  early-childhood Nazra and Hifz.
                </p>
                <ul className="space-y-2 text-sm text-emerald-950 font-medium">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>100% private female-to-female / kids sessions</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>Patient support for shy or first-time learners</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>Flexible tutor switching anytime at zero extra cost</span>
                  </li>
                </ul>
              </div>

              <div className="rounded-3xl overflow-hidden border border-emerald-100 shadow-sm aspect-[16/10]">
                <img
                  src="/images/about-academy.jpg"
                  alt="Online Quran teacher studio"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Highlighted Faculty Profiles (Representative Senior Roles) */}
          <div className="space-y-6">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <h2 className="text-3xl font-extrabold text-emerald-950">
                Faculty Standards Across Our Teaching Teams
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Each student is matched with a specialist suited to their exact
                course—whether Noorani Qaida, Nazra completion, or intensive
                Hifz-ul-Quran.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  icon: Award,
                  role: "Senior Hifz-ul-Quran Supervisors",
                  qual: "Hafiz & Qari • 10+ Years Experience",
                  desc: "Specialize in Sabaq-Sabqi-Manzil pacing, Mutashabihat differentiation, and Juz-end assessments for children ages 6 to 16.",
                },
                {
                  icon: Heart,
                  role: "Female Alimah & Kids Nazra Specialists",
                  qual: "Alimah & Hafizah • English & Urdu Fluent",
                  desc: "Trained in playful early-childhood Noorani Qaida drills, visual Makharij demonstrations, and encouraging Nazra reading habits.",
                },
                {
                  icon: Languages,
                  role: "Tajweed & Translation Scholars",
                  qual: "Ijazah in Hafs 'an Asim • B.A. Islamic Studies",
                  desc: "Guide older youth and parents through intricate Tajweed rules, melodic Tilawat, and word-by-word Quranic comprehension.",
                },
              ].map((team) => (
                <div
                  key={team.role}
                  className="bg-emerald-50/40 border border-emerald-100 rounded-3xl p-7 space-y-3"
                >
                  <team.icon className="w-7 h-7 text-emerald-700" />
                  <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
                    {team.qual}
                  </p>
                  <h3 className="text-xl font-extrabold text-emerald-950">
                    {team.role}
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {team.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Strip */}
          <div className="bg-emerald-900 rounded-3xl p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-2xl">
              <UserCheck className="w-10 h-10 text-amber-300 shrink-0" />
              <div className="space-y-1">
                <h3 className="text-2xl font-extrabold">
                  Request a Male or Female Tutor During Your Free Trial
                </h3>
                <p className="text-emerald-100 text-sm">
                  Tell us your child&apos;s age and language preference, and we
                  will match the ideal mentor within hours.
                </p>
              </div>
            </div>
            <Link
              href="/contact#trial-form"
              className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold px-7 py-3.5 rounded-full text-sm shrink-0"
            >
              <span>Schedule Trial Class</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
