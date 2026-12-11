import React from "react";
import { BookOpen, ShieldCheck, Truck, Sparkles } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import ProductsStorefront from "@/components/ProductsStorefront";
import { getPageMetadata } from "@/lib/seo";
import { getCategories, getProducts } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return getPageMetadata("products", {
    title: "Quran Pak & Hadith Books Store | Noor Quran Academy",
    description:
      "Shop authentic 15-Line Hifz Quran Pak, Color-Coded Tajweed Quran, Sahih Al-Bukhari, Sahih Muslim, Riyad-us-Saliheen, and Noorani Qaida books.",
  });
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const sp = await searchParams;
  const initialCategory = sp.category || "all";

  const [products, categories] = await Promise.all([
    getProducts(),
    getCategories(),
  ]);

  return (
    <SiteShell>
      {/* Hero Banner */}
      <section className="bg-gradient-to-br from-emerald-50/80 via-white to-emerald-50/40 border-b border-emerald-100 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-emerald-800 bg-white border border-emerald-200 px-3.5 py-1.5 rounded-full">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              Noor Quran Academy Islamic Bookstore
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-emerald-950 leading-tight">
              Authentic Quran Pak Editions &amp; Classical Hadith Collections
            </h1>
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
              Every book in our store is scholar-verified for script accuracy,
              crisp printing, and durable binding. Order the exact 15-Line Hifz
              Quran Pak, Color-Coded Tajweed Mushaf, Noorani Qaida workbooks,
              and multi-volume Sahih Al-Bukhari &amp; Sahih Muslim sets for your
              home library.
            </p>
            <div className="flex flex-wrap gap-6 pt-2 text-xs sm:text-sm font-semibold text-emerald-900">
              <span className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-700" />
                Verified Uthmani &amp; Indo-Pak Scripts
              </span>
              <span className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-emerald-700" />
                Complete Authentic Hadith Volumes
              </span>
              <span className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-emerald-700" />
                Worldwide Tracked Dispatch
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic Storefront */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProductsStorefront
            initialProducts={products}
            categories={categories}
            initialCategory={initialCategory}
          />
        </div>
      </section>

      {/* Rich Editorial Buyer's Guide (~800+ words on page) */}
      <section className="py-16 bg-emerald-50/40 border-t border-emerald-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-5 text-slate-700 leading-relaxed">
            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">
              Scholar&apos;s Guide to Islamic Books
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-emerald-950">
              How to Choose the Right Quran Pak &amp; Hadith Books for Your Family
            </h2>
            <p>
              Selecting the proper printed edition of the Holy Quran Pak or
              classical Hadith literature makes a tremendous difference in your
              child&apos;s daily learning habit. At Noor Quran Academy, our
              teachers work with thousands of students across Hifz, Nazra, and
              Noorani Qaida tracks, and we carefully stock the exact physical
              volumes that complement online study without eye strain or layout
              confusion.
            </p>
            <p>
              <strong>Choosing Between 15-Line Hifz &amp; Tajweed Quran Pak:</strong>{" "}
              If your child is enrolled in our{" "}
              <strong>Hifz-ul-Quran program</strong>, always select the{" "}
              <em>15-Line Hifz Quran Pak</em>. In this classical layout, every
              page ends cleanly on a complete ayah and each Juz spans an exact
              twenty pages. This uniform structure builds rapid visual memory so
              students remember exactly where each verse sits on the right or
              left page. Conversely, if your child is learning{" "}
              <strong>Nazra Quran</strong> or refining pronunciation, our{" "}
              <em>Color-Coded Tajweed Quran Pak</em> highlights Ghunnah, Madd,
              Qalqalah, and Ikhfa rules directly in the calligraphy, giving young
              readers instant visual reminders during daily recitation.
            </p>
            <p>
              <strong>Building a Prophetic Hadith Library at Home:</strong>{" "}
              Alongside memorizing and reciting the Quran, children and parents
              need direct access to the authentic Sunnah of Prophet Muhammad
              (peace be upon him). Our bookstore offers complete collector-grade
              multi-volume sets of <em>Sahih Al-Bukhari</em> (9 volumes) and{" "}
              <em>Sahih Muslim</em> (7 volumes) with full vocalized Arabic text
              paired alongside faithful English translation. For families seeking
              accessible daily reading after Maghrib or Isha prayer,{" "}
              <em>Riyad-us-Saliheen</em> and Imam al-Nawawi&apos;s{" "}
              <em>40 Hadith</em> provide timeless chapters on sincerity, filial
              respect, honesty, mercy, and worship.
            </p>
            <p>
              <strong>Early Childhood Foundations (Noorani Qaida &amp; Duas):</strong>{" "}
              For children aged four to nine starting from scratch, holding a
              large-print physical Noorani Qaida at their desk reinforces what
              they practice on screen with their teacher. Combined with our
              illustrated Daily Masnoon Duas booklet, young learners naturally
              connect Arabic letters to everyday acts of gratitude—waking up,
              eating meals, entering the home, and seeking beneficial knowledge.
            </p>
            <p>
              <strong>Reverent Handling &amp; Gift Presentation:</strong> Every
              Mushaf and Hadith volume ordered through Noor Quran Academy is
              inspected page by page prior to dispatch, cushioned in clean
              protective wrapping, and shipped via tracked courier. Whether you
              are preparing a child&apos;s study desk for their very first
              Nazra lesson or selecting an heirloom Sahih Al-Bukhari and
              Riyad-us-Saliheen gift set for Ramadan, Eid, or a Hifz Ameen
              celebration, our bookstore ensures enduring beauty and scholarly
              reliability.
            </p>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white border border-emerald-200 rounded-3xl p-7 shadow-xs space-y-4">
              <h3 className="text-xl font-extrabold text-emerald-950">
                Why Order From Noor Quran Bookstore?
              </h3>
              <ul className="space-y-3 text-sm text-slate-700 leading-relaxed">
                <li>
                  <strong className="text-emerald-900">
                    1. Proofread Islamic Text:
                  </strong>{" "}
                  Every Mushaf and Hadith volume is sourced from reputable,
                  scholar-checked Islamic publishers with clear diacritics.
                </li>
                <li>
                  <strong className="text-emerald-900">
                    2. Heirloom Hardcover Quality:
                  </strong>{" "}
                  Stitched bindings and cream glare-free paper ensure books open
                  flat on a wooden rehal and endure years of daily revision.
                </li>
                <li>
                  <strong className="text-emerald-900">
                    3. Safe Protective Packaging:
                  </strong>{" "}
                  Orders are wrapped with reverence in sturdy moisture-resistant
                  packaging for worldwide delivery.
                </li>
                <li>
                  <strong className="text-emerald-900">
                    4. Ideal for Hifz Ameen Gifts:
                  </strong>{" "}
                  Our emerald-and-gold embossed sets make cherished gifts for
                  Khatam ceremonies, Ramadan, and Eid.
                </li>
              </ul>
            </div>

            <div className="rounded-3xl overflow-hidden border border-emerald-200 bg-white aspect-[16/10]">
              <img
                src="/images/about-academy.jpg"
                alt="Islamic library of Quran Pak and Hadith volumes"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
