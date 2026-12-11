import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  ShieldCheck,
  Truck,
  BookOpen,
} from "lucide-react";
import SiteShell from "@/components/SiteShell";
import { getProductBySlug } from "@/lib/data";
import ProductQuickOrder from "@/components/ProductQuickOrder";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) {
    return { title: "Book Not Found | Noor Quran Academy" };
  }
  return {
    title: product.meta_title || `${product.title} | Noor Quran Store`,
    description:
      product.meta_description || product.short_description || product.title,
    keywords: product.meta_keywords
      ? product.meta_keywords.split(",").map((k) => k.trim()).filter(Boolean)
      : undefined,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) {
    notFound();
  }

  return (
    <SiteShell>
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm font-bold text-emerald-800 hover:text-emerald-950"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Quran Pak &amp; Hadith Store</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Image */}
            <div className="lg:col-span-6 bg-emerald-50/40 border border-emerald-100 rounded-3xl p-8 flex items-center justify-center relative">
              <img
                src={product.image_url}
                alt={product.title}
                className="w-full max-h-[440px] object-contain"
              />
              {product.badge && (
                <span className="absolute top-5 left-5 bg-emerald-800 text-amber-300 text-xs font-bold px-3.5 py-1.5 rounded-full">
                  {product.badge}
                </span>
              )}
            </div>

            {/* Details + Direct Order Form */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-3">
                <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
                  {product.category_name || "Islamic Books"}
                </span>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-emerald-950 leading-tight">
                  {product.title}
                </h1>
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-extrabold text-emerald-800">
                    Rs. {Math.round(Number(product.price)).toLocaleString("en-US")}
                  </span>
                  {product.compare_price && (
                    <span className="text-lg text-slate-400 line-through">
                      Rs. {Math.round(Number(product.compare_price)).toLocaleString("en-US")}
                    </span>
                  )}
                  <span className="text-xs font-bold bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full">
                    {product.stock_status === "out_of_stock"
                      ? "Out of Stock"
                      : "Ready to Ship"}
                  </span>
                </div>
              </div>

              <p className="text-slate-700 leading-relaxed">
                {product.description || product.short_description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-semibold text-emerald-900">
                <div className="bg-emerald-50/70 border border-emerald-100 rounded-xl p-3 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Scholar-Checked Text</span>
                </div>
                <div className="bg-emerald-50/70 border border-emerald-100 rounded-xl p-3 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Premium Hardcover</span>
                </div>
                <div className="bg-emerald-50/70 border border-emerald-100 rounded-xl p-3 flex items-center gap-2">
                  <Truck className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Global Delivery</span>
                </div>
              </div>

              <div className="space-y-2 text-sm text-slate-700">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Ideal companion for Noor Quran Academy students</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Wrapped respectfully in protective moisture-safe packaging</span>
                </div>
              </div>

              <ProductQuickOrder product={product} />
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
