import React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Award,
  UserCheck,
  Heart,
  CheckCircle2,
  ArrowRight,
  BookOpen,
  MapPin,
} from "lucide-react";
import SiteShell from "@/components/SiteShell";
import { getPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return getPageMetadata("tutors", {
    title: "Certified Male Online Quran Tutors | Noor Quran Academy Pakistan",
    description:
      "Meet our vetted, Ijazah-certified male Qaris and Huffaz at Noor Quran Academy. Online classes across Pakistan and offline classes in Karachi.",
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
              ہمارے اساتذہ کرام
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-emerald-950 leading-tight">
              Certified Male Quran Tutors — Karachi &amp; All Pakistan
            </h1>
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              Noor Quran Academy ke tamam ustaad certified male Qari aur Huffaz
              hain. Sirf 12% applicants hamare academic, Tajweed aur pedagogy
              screening se guzar pate hain. Karachi mein offline aur poore
              Pakistan mein online classes dili jati hain — Urdu aur Arabic
              zaban mein, bacho ke liye sabr aur mohabbat ke sath.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/contact#trial-form"
                className="inline-flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-7 py-3.5 rounded-full text-sm shadow-sm"
              >
                <BookOpen className="w-4 h-4" />
                <span>Apne Ustaad Se Milein — Free Trial Mein</span>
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

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left content */}
            <div className="lg:col-span-7 space-y-5 text-slate-700 leading-relaxed">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-emerald-950">
                5-Marhala Ustaad Intikhab Ka Amal
              </h2>
              <p>
                Waldin apne sab se qeemti amanah — apne bachon ko — hamare
                supurd karte hain. Isliye Noor Quran Academy kabhi bhi ghair
                tassdeqshuda freelancers ko class nahi dene deti. Hamare har
                male Qari aur Hafiz ko panch marhalon mein sakhti jaanch se
                guzarna parta hai:
              </p>
              <p>
                <strong>Marhala 1 — Ilmi Sanad Ki Tassdeq:</strong> Umeedwar
                apni asli Sanad, Ijazah, ya Wifaq-ul-Madaris certificates
                pesh karte hain jo mukammal Quran hifz aur tajweed ki mastery
                sabit karti hain.
              </p>
              <p>
                <strong>Marhala 2 — Tilawat Aur Makhaarij Ki Jaanch:</strong>{" "}
                Baruzbaan imtihan mein mushkil mutashabihat, ghunnah, madd aur
                qalqalah maqamaat par talaffuz ki jaanch hoti hai.
              </p>
              <p>
                <strong>Marhala 3 — Urdu Aur Arabic Communication Test:</strong>{" "}
                Kyunki hamare talaba Pakistan ke har shahar se hain, ustaad ko
                tajweed ke qawaid aur islami aadab ko saaf, qudrati Urdu aur
                Arabic mein bayan karna aana chahiye.
              </p>
              <p>
                <strong>Marhala 4 — Bacho Ki Psychology Aur Sabr Ka Demo:</strong>{" "}
                Umeedwar bachon ke liye nazra aur hifz ke mock sabaq dete hain
                — warmth, positive reinforcement aur interactive whiteboard par
                sakhti se parkha jata hai.
              </p>
              <p>
                <strong>Marhala 5 — Background Check Aur Musammar Quality Audit:</strong>{" "}
                Identity verification, reference screening aur monthly spot
                checks yaqeeni banate hain ke har class mahfuz, mutawaqif aur
                mufiid rahe.
              </p>

              <h3 className="text-xl font-extrabold text-emerald-950 pt-3">
                Karachi Mein Offline — Pakistan Mein Online
              </h3>
              <p>
                Noor Quran Academy Karachi mein bachon ke ghar aur academy
                dono jagah offline ek-on-ek Quran classes deti hai. Poore
                Pakistan mein — Lahore, Islamabad, Rawalpindi, Faisalabad,
                Multan, Peshawar, Quetta, Hyderabad — online Zoom aur Google
                Meet ke zariye classes hoti hain. Pakistan ke bahar rehne wale
                families bhi WhatsApp par rabta kar ke online join kar sakti
                hain.
              </p>
              <p>
                Tamam ustaad Urdu aur Arabic mein rawan guftagoo karte hain.
                Classes bacho ke school schedule, exam time aur Ramadan ke
                hisab se asani se reschedule ho sakti hain.
              </p>
              <p>
                Tin din ke free trial mein parents seedha assigned ustaad se
                mil sakte hain, bacche ki Qaida, Nazra ya Hifz level dekhi
                jati hai, aur phir permanent schedule tay hota hai.
              </p>
            </div>

            {/* Right: Certificate card */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-emerald-50/70 border border-emerald-200 rounded-3xl p-7 space-y-4">
                <span className="inline-block text-xs font-extrabold uppercase tracking-wider bg-emerald-800 text-amber-300 px-3 py-1 rounded-full">
                  Completion Certificate
                </span>
                <h3 className="text-2xl font-extrabold text-emerald-950">
                  Har Talib-e-Ilm Ko Certificate Diya Jata Hai
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Jo bhi bacha Hifz-ul-Quran, Nazra Quran, ya Noorani Qaida
                  mukammal karta hai use Noor Quran Academy ka baaqaida
                  completion certificate diya jata hai — Principal aur Academic
                  Supervisor ke dastkhaton ke sath.
                </p>
                <ul className="space-y-2 text-sm text-emerald-950 font-medium">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>Hifz-ul-Quran completion certificate</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>Nazra Quran Khatam certificate</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>Noorani Qaida completion certificate</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>Principal aur supervisor ke dastkhaton ke sath</span>
                  </li>
                </ul>
              </div>

              <div className="bg-emerald-900/10 border border-emerald-200 rounded-3xl p-6 space-y-3">
                <MapPin className="w-6 h-6 text-emerald-700" />
                <h3 className="text-lg font-extrabold text-emerald-950">Karachi Offline Classes</h3>
                <p className="text-sm text-slate-700">
                  Karachi mein ghar aur campus dono jagah ek-on-ek offline
                  Quran classes dastiyaab hain. Seat book karne ke liye
                  WhatsApp karen.
                </p>
              </div>

              <div className="rounded-3xl overflow-hidden border border-emerald-100 shadow-sm aspect-[16/10]">
                <img
                  src="/images/about-academy.jpg"
                  alt="Noor Quran Academy classroom"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Faculty Standards */}
          <div className="space-y-6">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <h2 className="text-3xl font-extrabold text-emerald-950">
                Teaching Teams — Har Course Ka Specialist
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Har talib-e-ilm ko uske course ke mutabiq specialist ustaad
                ke sath match kiya jata hai.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  icon: Award,
                  role: "Senior Hifz-ul-Quran Supervisors",
                  qual: "Hafiz & Qari • 10+ Saal Tajruba",
                  desc: "Sabaq-Sabqi-Manzil pacing, Mutashabihat differentiation, aur Juz-end assessments mein mahir — 6 se 16 saal ke bacho ke liye.",
                },
                {
                  icon: Heart,
                  role: "Nazra & Noorani Qaida Specialists",
                  qual: "Hafiz & Qari • Urdu & Arabic Rawan",
                  desc: "Chhote bacho ke liye Noorani Qaida drills, visual Makhaarij demonstrations, aur dilchasp Nazra reading habits ka tarbiyat.",
                },
                {
                  icon: ShieldCheck,
                  role: "Tajweed & Ahadis Scholars",
                  qual: "Ijazah in Hafs 'an Asim • Islamic Studies",
                  desc: "Mushkil tajweed qawaid, tilawat ka andaaz aur 40 hadith nawawi ki taalim — buzurg naujawano aur parents ke liye.",
                },
              ].map((team) => (
                <div
                  key={team.role}
                  className="bg-emerald-50/40 border border-emerald-100 rounded-3xl p-7 space-y-3"
                >
                  <team.icon className="w-7 h-7 text-emerald-700" />
                  <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">{team.qual}</p>
                  <h3 className="text-xl font-extrabold text-emerald-950">{team.role}</h3>
                  <p className="text-sm text-slate-700 leading-relaxed">{team.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="bg-emerald-900 rounded-3xl p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-2xl">
              <UserCheck className="w-10 h-10 text-amber-300 shrink-0" />
              <div className="space-y-1">
                <h3 className="text-2xl font-extrabold">
                  Free Trial Mein Apne Ustaad Se Milein
                </h3>
                <p className="text-emerald-100 text-sm">
                  Apne bacche ki umar aur course batayein — hum ghanton mein
                  ideal ustaad match kar denge. Karachi offline ya Pakistan
                  online — dono dastiyaab hain.
                </p>
              </div>
            </div>
            <Link
              href="/contact#trial-form"
              className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold px-7 py-3.5 rounded-full text-sm shrink-0"
            >
              <span>Trial Class Schedule Karein</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
