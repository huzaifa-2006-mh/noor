import React from "react";
import Link from "next/link";
import { ShieldCheck, Lock, Database, Mail, Trash2, Users } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import { getPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return getPageMetadata("privacy-policy", {
    title: "Privacy Policy | Noor Quran Academy",
    description:
      "How Noor Quran Academy collects, uses, stores, and protects student registration, trial booking, and bookstore order data.",
  });
}

const SECTIONS: { title: string; body: React.ReactNode }[] = [
  {
    title: "1. Information We Collect",
    body: (
      <div className="space-y-3">
        <p>
          When you book a free trial class, register a student, place a bookstore
          order, or contact our admissions team, we collect only the information
          needed to deliver our services:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Student &amp; guardian details:</strong> student name, age,
            guardian name, email address, phone/WhatsApp number, country, and
            preferred class times submitted through the trial booking and
            registration forms.
          </li>
          <li>
            <strong>Order details:</strong> product selections, quantities,
            delivery address, and order notes for Quran Pak and Hadith book
            purchases.
          </li>
          <li>
            <strong>Communication records:</strong> messages you send us by email
            or WhatsApp so we can answer enquiries and schedule classes.
          </li>
          <li>
            <strong>Technical data:</strong> basic, aggregated usage information
            our hosting platform records (such as browser type and pages
            visited) to keep the site secure and working correctly.
          </li>
        </ul>
        <p>
          We do not collect payment card details on this website. Where course
          fees or book payments are settled, they are arranged directly with our
          admissions team over WhatsApp or email.
        </p>
      </div>
    ),
  },
  {
    title: "2. How We Use Your Information",
    body: (
      <div className="space-y-3">
        <ul className="list-disc pl-6 space-y-2">
          <li>Scheduling and delivering live 1-on-1 Quran and Ahadis classes.</li>
          <li>Confirming free trial bookings and following up on admissions.</li>
          <li>Processing, packing, and delivering bookstore orders.</li>
          <li>Sending class reminders, schedules, and progress updates.</li>
          <li>Responding to your questions, feedback, and support requests.</li>
          <li>Meeting legal, safety, and record-keeping obligations.</li>
        </ul>
        <p>
          We never sell, rent, or trade your personal information to third
          parties, and we do not use student data for advertising.
        </p>
      </div>
    ),
  },
  {
    title: "3. Children's Privacy",
    body: (
      <p>
        Our classes are designed for children, and we treat minors' data with
        extra care. Trial and registration forms are completed by a parent or
        guardian, and we contact families only through the guardian details
        provided. We collect the minimum information required to teach a child
        safely, and we do not publish any student's name, image, recitation, or
        progress without that guardian's explicit written permission.
      </p>
    ),
  },
  {
    title: "4. Storage, Sharing & Security",
    body: (
      <div className="space-y-3">
        <p>
          Registration, trial, and order records are stored on our managed
          database and hosting infrastructure. Access is restricted to the
          academy administrators and tutors who need it to run your classes and
          orders.
        </p>
        <p>
          We share information only with the service providers that help us
          operate, such as our hosting, email, and messaging providers, and
          only to the extent needed to perform their function. If we are ever
          legally required to disclose information, we will comply with
          applicable law while protecting your rights as far as possible.
        </p>
      </div>
    ),
  },
  {
    title: "5. Your Rights and Choices",
    body: (
      <ul className="list-disc pl-6 space-y-2">
        <li>Ask us what student or order data we hold about you.</li>
        <li>Request corrections to inaccurate details.</li>
        <li>Request deletion of your registration or enquiry records.</li>
        <li>Withdraw consent to further contact at any time.</li>
      </ul>
    ),
  },
  {
    title: "6. Cookies",
    body: (
      <p>
        We use a small number of functional cookies: one remembers your
        preferred site language (English, Urdu, or Arabic) and the translation
        provider stores a cookie that applies your chosen language across
        pages. These cookies do not track you for advertising, and you can
        clear them at any time through your browser settings.
      </p>
    ),
  },
  {
    title: "7. Policy Updates",
    body: (
      <p>
        We may update this Privacy Policy as our services or legal obligations
        change. The revised version will always be published on this page, and
        significant changes will be communicated to enrolled families by email
        or WhatsApp.
      </p>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <SiteShell>
      <section className="bg-gradient-to-b from-emerald-50/70 to-white border-b border-emerald-100 py-12 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-emerald-700 bg-white border border-emerald-200 px-3.5 py-1.5 rounded-full">
            <ShieldCheck className="w-4 h-4" />
            Legal
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-emerald-950 leading-tight">
            Privacy Policy
          </h1>
          <p className="text-slate-700 leading-relaxed">
            Noor Quran Academy respects the privacy of every family that books a
            trial class, registers a student, or orders from our Islamic
            bookstore. This policy explains what information we collect, why we
            collect it, how long we keep it, and the choices you have.
          </p>
          <p className="text-xs text-slate-500 font-medium">
            Last updated: {new Date().toLocaleDateString("en-GB", { year: "numeric", month: "long", day: "numeric" })}
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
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
              8. Contact Us About Privacy
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
              <div className="flex items-start gap-2.5">
                <Mail className="w-5 h-5 text-emerald-700 shrink-0" />
                <a href="mailto:huzaifamm70@gmail.com" className="text-emerald-900 font-semibold hover:underline break-all">
                  huzaifamm70@gmail.com
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Users className="w-5 h-5 text-emerald-700 shrink-0" />
                <span className="text-slate-700">WhatsApp: +92 334 1271463</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Database className="w-5 h-5 text-emerald-700 shrink-0" />
                <span className="text-slate-700">Noor Quran Academy, Global Online Campus</span>
              </div>
            </div>
            <p className="text-xs text-slate-500 mt-4 flex items-center gap-2">
              <Lock className="w-3.5 h-3.5" /> We aim to answer privacy requests
              within 30 days. See also our{" "}
              <Link href="/terms" className="text-emerald-700 font-semibold hover:underline">
                Terms &amp; Conditions
              </Link>{" "}
              and our data retention note below.
            </p>
          </div>

          <p className="text-xs text-slate-500 flex items-start gap-2">
            <Trash2 className="w-3.5 h-3.5 shrink-0 mt-0.5" />
            Registration and order records are kept only as long as needed to
            deliver classes, honour warranties on book orders, and meet legal
            obligations, after which they are deleted on request.
          </p>
        </div>
      </section>
    </SiteShell>
  );
}
