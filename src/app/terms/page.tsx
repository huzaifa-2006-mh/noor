import React from "react";
import Link from "next/link";
import { ScrollText, CalendarCheck, CreditCard, PackageCheck, MessageCircle } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import { getPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return getPageMetadata("terms", {
    title: "Terms & Conditions | Noor Quran Academy",
    description:
      "Enrolment, trial class, fee, attendance, and bookstore order terms for Noor Quran Academy online Quran and Ahadis classes.",
  });
}

const SECTIONS: { title: string; body: React.ReactNode }[] = [
  {
    title: "1. Acceptance of These Terms",
    body: (
      <p>
        By booking a trial class, enrolling a student, or placing an order
        through this website, you agree to these Terms &amp; Conditions on
        behalf of yourself and the student. If you do not agree, please contact
        our admissions team before using our services.
      </p>
    ),
  },
  {
    title: "2. Trial Classes",
    body: (
      <ul className="list-disc pl-6 space-y-2">
        <li>The free trial is offered as a set number of introductory classes per student household.</li>
        <li>Trial slots depend on tutor availability and the time zones of our global campus.</li>
        <li>Trials are provided so families can evaluate teaching quality; enrolment after the trial is optional.</li>
      </ul>
    ),
  },
  {
    title: "3. Enrolment & Scheduling",
    body: (
      <ul className="list-disc pl-6 space-y-2">
        <li>Each student receives scheduled, live 1-on-1 online classes with an assigned tutor.</li>
        <li>Class times agreed at enrolment may be rescheduled by giving reasonable advance notice.</li>
        <li>A guardian must be reachable during class hours for young students, especially during initial lessons.</li>
      </ul>
    ),
  },
  {
    title: "4. Fees & Payments",
    body: (
      <ul className="list-disc pl-6 space-y-2">
        <li>Monthly fee plans are listed on our Pricing page in PKR and are confirmed at enrolment.</li>
        <li>Fees are due in advance of each monthly teaching cycle unless another arrangement is agreed in writing.</li>
        <li>Fees cover scheduled teaching time; learning materials and bookstore items are billed separately.</li>
        <li>Refunds for unused teaching time are handled case by case and at the academy's discretion.</li>
      </ul>
    ),
  },
  {
    title: "5. Attendance, Rescheduling & Conduct",
    body: (
      <ul className="list-disc pl-6 space-y-2">
        <li>Missed classes may be rescheduled when notice is given before the lesson start time.</li>
        <li>Classes missed by a tutor will always be rescheduled or credited.</li>
        <li>Students and guardians are expected to treat tutors with respect; abusive or disruptive behaviour may end enrolment.</li>
        <li>A stable internet connection and a quiet study space are needed for effective online learning.</li>
      </ul>
    ),
  },
  {
    title: "6. Bookstore Orders",
    body: (
      <ul className="list-disc pl-6 space-y-2">
        <li>Orders for Quran Pak, Hadith, and related Islamic books are confirmed after our team verifies stock and delivery options.</li>
        <li>Delivery times vary by destination and customs processing; the timelines we share are estimates, not guarantees.</li>
        <li>Damaged or incorrect items should be reported within 7 days of delivery so we can arrange a replacement.</li>
      </ul>
    ),
  },
  {
    title: "7. Intellectual Property",
    body: (
      <p>
        The name Noor Quran Academy, our logo, course structure, teaching
        materials, and site content belong to the academy. They may not be
        copied, republished, or reused commercially without written permission.
        Quranic and Hadith texts remain the sacred property of the Ummah and
        are offered for learning.
      </p>
    ),
  },
  {
    title: "8. Limitation of Liability",
    body: (
      <p>
        Noor Quran Academy provides online education with qualified tutors and
        reasonable care, but results depend on a student's practice, age, and
        consistency. We are not liable for indirect losses arising from
        connectivity problems, third-party platform outages, or delays outside
        our control. Our liability for any claim is limited to the fees paid
        for the affected teaching period or order.
      </p>
    ),
  },
  {
    title: "9. Changes to These Terms",
    body: (
      <p>
        We may revise these Terms from time to time. The current version is
        always published on this page, and material changes affecting enrolled
        families will be shared by email or WhatsApp.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <SiteShell>
      <section className="bg-gradient-to-b from-emerald-50/70 to-white border-b border-emerald-100 py-12 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-emerald-700 bg-white border border-emerald-200 px-3.5 py-1.5 rounded-full">
            <ScrollText className="w-4 h-4" />
            Legal
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-emerald-950 leading-tight">
            Terms &amp; Conditions
          </h1>
          <p className="text-slate-700 leading-relaxed">
            These terms govern trial classes, enrolment, monthly fees,
            attendance, and bookstore orders at Noor Quran Academy. Please read
            them before booking so both families and tutors have clear
            expectations.
          </p>
          <p className="text-xs text-slate-500 font-medium">
            Last updated: {new Date().toLocaleDateString("en-GB", { year: "numeric", month: "long", day: "numeric" })}
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white border border-emerald-100 rounded-2xl p-5 shadow-sm">
              <CalendarCheck className="w-6 h-6 text-emerald-700 mb-2" />
              <h3 className="text-sm font-extrabold text-emerald-950">Flexible scheduling</h3>
              <p className="text-xs text-slate-600 mt-1">Reschedule with advance notice; tutor-missed classes are always credited.</p>
            </div>
            <div className="bg-white border border-emerald-100 rounded-2xl p-5 shadow-sm">
              <CreditCard className="w-6 h-6 text-emerald-700 mb-2" />
              <h3 className="text-sm font-extrabold text-emerald-950">Simple monthly fees</h3>
              <p className="text-xs text-slate-600 mt-1">One clear plan price per month, confirmed before your first paid class.</p>
            </div>
            <div className="bg-white border border-emerald-100 rounded-2xl p-5 shadow-sm">
              <PackageCheck className="w-6 h-6 text-emerald-700 mb-2" />
              <h3 className="text-sm font-extrabold text-emerald-950">Verified book orders</h3>
              <p className="text-xs text-slate-600 mt-1">Authentic Quran Pak and Hadith editions, confirmed with you before dispatch.</p>
            </div>
          </div>

          {SECTIONS.map((section) => (
            <article
              key={section.title}
              className="bg-white border border-emerald-100 rounded-3xl p-6 sm:p-8 shadow-sm"
            >
              <h2 className="text-xl font-extrabold text-emerald-950 mb-4">
                {section.title}
              </h2>
              <div className="text-slate-700 leading-relaxed space-y-3">
                {section.body}
              </div>
            </article>
          ))}

          <div className="bg-mint-soft border border-emerald-200 rounded-3xl p-6 sm:p-8">
            <h2 className="text-xl font-extrabold text-emerald-950 mb-4">
              10. Questions About These Terms
            </h2>
            <div className="flex items-start gap-3 text-sm">
              <MessageCircle className="w-5 h-5 text-emerald-700 shrink-0" />
              <p className="text-slate-700">
                Contact admissions by email at{" "}
                <a href="mailto:huzaifamm70@gmail.com" className="text-emerald-700 font-semibold hover:underline">
                  huzaifamm70@gmail.com
                </a>{" "}
                or on WhatsApp at +92 334 1271463. See also our{" "}
                <Link href="/privacy-policy" className="text-emerald-700 font-semibold hover:underline">
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
