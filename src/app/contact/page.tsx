import React from "react";
import { Mail, Phone, MessageCircle, MapPin, HelpCircle } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import TrialBookingForm from "@/components/TrialBookingForm";
import { getPageMetadata } from "@/lib/seo";
import { getSiteSettings } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return getPageMetadata("contact", {
    title: "Book a Free Trial & Contact Us | Noor Quran Academy",
    description:
      "Schedule your child's free 3-day online Hifz or Nazra Quran trial class or contact Noor Quran Academy for scheduling and Islamic book orders.",
  });
}

const FAQS = [
  {
    q: "How do the 3-day free trial classes work?",
    a: "Once you submit the form on this page, our academic coordinator contacts you via WhatsApp or email within two hours to finalize a time slot that matches your local timezone. Your child meets a certified male or female tutor in a live 1-on-1 video session for three complimentary days so you can evaluate teaching warmth, pronunciation clarity, and technical setup before paying anything.",
  },
  {
    q: "What software or device does my child need for online Quran classes?",
    a: "Classes run smoothly on any laptop, desktop computer, iPad, tablet, or smartphone using Zoom, Microsoft Teams, or Google Meet. Our tutors share high-resolution digital copies of Noorani Qaida and the 15-Line Quran Pak directly on screen while demonstrating Makharij on camera.",
  },
  {
    q: "Can I request a qualified female Quran teacher for my daughter or young kids?",
    a: "Yes! Nearly half of our faculty consists of vetted female Hafizah and Alimah teachers. Simply select Female Quran Teacher on the trial form and we will pair your child or sister with a patient, English- and Urdu-fluent female instructor.",
  },
  {
    q: "How long does it take a child to complete Nazra Quran or Hifz-ul-Quran?",
    a: "A young beginner typically completes Noorani Qaida in 3 to 5 months and finishes full Nazra Quran Pak reading within 1.5 to 2.5 years depending on weekly frequency. After-school Hifz-ul-Quran generally takes 3 to 4.5 years with steady daily Sabaq, Sabqi, and Manzil discipline, whereas full-time Hifz students often complete all 30 Juz within 1.5 to 2.5 years.",
  },
  {
    q: "Can we order the physical 15-Line Hifz Quran Pak and Hadith books you recommend?",
    a: "Yes! Visit our Products page to order the 15-Line Hifz Quran Pak, Color-Coded Tajweed Quran, Noorani Qaida workbooks, and authentic Sahih Al-Bukhari, Sahih Muslim, and Riyad-us-Saliheen hardcover sets with worldwide courier tracking.",
  },
];

export default async function ContactPage() {
  const settings = await getSiteSettings();

  return (
    <SiteShell>
      {/* Header */}
      <section className="bg-gradient-to-b from-emerald-50/70 to-white border-b border-emerald-100 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl space-y-4">
          <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-emerald-700 bg-white border border-emerald-200 px-3.5 py-1.5 rounded-full">
            Admissions &amp; Support
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-emerald-950">
            Book Your Child&apos;s Free Trial or Contact Our Team
          </h1>
          <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
            Have questions about Hifz-ul-Quran schedules, Nazra classes for
            kids, female teachers, or ordering Quran Pak &amp; Hadith volumes?
            Reach our admissions desk anytime—we serve Muslim families 24/7
            across all global timezones.
          </p>
        </div>
      </section>

      {/* Form & Contact Cards */}
      <section id="trial-form" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <TrialBookingForm />
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-emerald-950 text-white rounded-3xl p-7 space-y-5 shadow-xl">
              <h2 className="text-2xl font-extrabold">Direct Contact Desk</h2>
              <p className="text-sm text-emerald-100/90 leading-relaxed">
                Prefer speaking directly with an academic coordinator before
                enrolling your child? Message us on WhatsApp or send an email
                for immediate schedule matching.
              </p>

              <div className="space-y-4 text-sm pt-2">
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-emerald-300 font-bold">
                      Admissions Email
                    </p>
                    <p className="font-semibold">{settings.email}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-emerald-300 font-bold">
                      Phone Helpline
                    </p>
                    <p className="font-semibold">{settings.phone}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MessageCircle className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-emerald-300 font-bold">
                      WhatsApp Support
                    </p>
                    <p className="font-semibold">{settings.whatsapp}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-emerald-300 font-bold">
                      Global Coverage
                    </p>
                    <p className="font-semibold">{settings.address}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden border border-emerald-100 shadow-sm aspect-[16/10]">
              <img
                src="/images/hero-quran-kids.jpg"
                alt="Online Quran class for kids"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* What Happens After You Submit & Global Support Guide */}
      <section className="py-12 bg-white border-t border-emerald-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 text-slate-700 leading-relaxed">
          <div className="bg-emerald-50/40 border border-emerald-100 rounded-3xl p-7 space-y-3">
            <h2 className="text-2xl font-extrabold text-emerald-950">
              What Happens After You Request a Free Trial?
            </h2>
            <p className="text-sm sm:text-base">
              Within two hours of submitting your registration form, a dedicated
              academic advisor reaches out via WhatsApp or email to confirm your
              child&apos;s age, current reading level, and preferred days. We
              never hand your details to automated spam bots or aggressive sales
              callers. Instead, we carefully match your child with a certified
              male or female tutor suited to their temperament and timezone.
            </p>
            <p className="text-sm sm:text-base">
              During your three complimentary evaluation sessions, parents are
              encouraged to sit nearby for the first few minutes to meet the
              instructor, observe how gently they teach Arabic articulation, and
              verify audio-video clarity. Only after you and your child feel
              completely comfortable do we finalize your ongoing monthly plan.
            </p>
          </div>

          <div className="bg-emerald-50/40 border border-emerald-100 rounded-3xl p-7 space-y-3">
            <h2 className="text-2xl font-extrabold text-emerald-950">
              24/7 Support Across Timezones &amp; Book Store Orders
            </h2>
            <p className="text-sm sm:text-base">
              Because our students join from the United Kingdom, United States,
              Canada, Australia, Europe, the Middle East, and Pakistan, our
              admissions and scheduling support operates seven days a week. You
              can also contact us directly for bulk mosque or Islamic school
              orders of our 15-Line Hifz Quran Pak, Color-Coded Tajweed Mushaf,
              Noorani Qaida bundles, and multi-volume Sahih Al-Bukhari or Sahih
              Muslim Hadith collections.
            </p>
            <p className="text-sm sm:text-base">
              Need to adjust class timings for Daylight Saving shifts, Ramadan
              Taraweeh schedules, or school exams? Simply send a quick WhatsApp
              message to our coordinator desk and we will rearrange your
              slot seamlessly at zero extra charge. We also assist parents
              selecting between our 15-Line Hifz Quran Pak, Color-Coded Tajweed
              Mushaf, and classical Sahih Bukhari or Sahih Muslim Hadith sets
              for family study and children&apos;s gifts. Our team responds
              promptly to every inquiry so your child can begin learning with
              confidence and peace of mind.
            </p>
          </div>
        </div>
      </section>

      {/* Admissions FAQs (~850 words total across page) */}
      <section className="py-16 bg-emerald-50/40 border-t border-emerald-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-emerald-700">
              <HelpCircle className="w-4 h-4" />
              Frequently Asked Questions
            </span>
            <h2 className="text-3xl font-extrabold text-emerald-950">
              Everything Parents Ask Before Starting
            </h2>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq) => (
              <div
                key={faq.q}
                className="bg-white border border-emerald-100 rounded-2xl p-6 shadow-xs space-y-2"
              >
                <h3 className="text-lg font-extrabold text-emerald-950">
                  {faq.q}
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
