"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  ShoppingCart,
  Plus,
  Minus,
  Trash2,
  CheckCircle2,
  X,
  ArrowRight,
  BookOpen,
  ShieldCheck,
} from "lucide-react";
import type { CategoryRow, ProductRow } from "@/lib/data";

interface CartItem {
  product: ProductRow;
  qty: number;
}

export default function ProductsStorefront({
  initialProducts,
  categories,
  initialCategory = "all",
}: {
  initialProducts: ProductRow[];
  categories: CategoryRow[];
  initialCategory?: string;
}) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutDone, setCheckoutDone] = useState(false);
  const [orderError, setOrderError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [orderForm, setOrderForm] = useState({
    customer_name: "",
    email: "",
    phone: "",
    shipping_address: "",
    city_country: "",
  });

  const filteredProducts = useMemo(() => {
    return initialProducts.filter((p) => {
      const catOk =
        selectedCategory === "all" || p.category_slug === selectedCategory;
      const q = search.trim().toLowerCase();
      const searchOk =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.short_description.toLowerCase().includes(q) ||
        (p.category_name ?? "").toLowerCase().includes(q);
      return catOk && searchOk;
    });
  }, [initialProducts, selectedCategory, search]);

  const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
  const totalAmount = cart.reduce(
    (acc, item) => acc + Number(item.product.price) * item.qty,
    0
  );

  function addToCart(product: ProductRow) {
    setCheckoutDone(false);
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { product, qty: 1 }];
    });
    setCartOpen(true);
  }

  function updateQty(productId: number, delta: number) {
    setCart((prev) =>
      prev
        .map((i) =>
          i.product.id === productId ? { ...i, qty: i.qty + delta } : i
        )
        .filter((i) => i.qty > 0)
    );
  }

  function removeFromCart(productId: number) {
    setCart((prev) => prev.filter((i) => i.product.id !== productId));
  }

  async function submitOrder(e: React.FormEvent) {
    e.preventDefault();
    if (cart.length === 0) return;
    setSubmitting(true);
    setOrderError("");
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...orderForm,
          total_amount: Number(totalAmount.toFixed(2)),
          items: cart.map((c) => ({
            id: c.product.id,
            title: c.product.title,
            price: Number(c.product.price),
            qty: c.qty,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setOrderError(data.error || "Could not place order.");
      } else {
        setCheckoutDone(true);
        setCart([]);
        setOrderForm({
          customer_name: "",
          email: "",
          phone: "",
          shipping_address: "",
          city_country: "",
        });
      }
    } catch {
      setOrderError("Network error while placing order.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-8">
      {/* Filter & Search Bar */}
      <div className="bg-white border border-emerald-100 rounded-2xl p-4 sm:p-5 shadow-xs flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer ${
              selectedCategory === "all"
                ? "bg-emerald-700 text-white shadow-xs"
                : "bg-emerald-50 text-emerald-900 hover:bg-emerald-100"
            }`}
          >
            All Books ({initialProducts.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.slug)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                selectedCategory === cat.slug
                  ? "bg-emerald-700 text-white shadow-xs"
                  : "bg-emerald-50 text-emerald-900 hover:bg-emerald-100"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="relative flex-1 lg:w-64">
            <Search className="w-4 h-4 text-emerald-700 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Quran Pak, Bukhari, Qaida..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="relative inline-flex items-center gap-2 bg-emerald-950 hover:bg-emerald-900 text-white px-4 py-2.5 rounded-xl text-sm font-bold transition-colors cursor-pointer shrink-0"
          >
            <ShoppingCart className="w-4 h-4 text-amber-300" />
            <span>Cart</span>
            {totalItems > 0 && (
              <span className="bg-amber-400 text-emerald-950 text-xs font-extrabold px-2 py-0.5 rounded-full">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="bg-emerald-50/50 border border-emerald-100 rounded-3xl p-12 text-center space-y-3">
          <BookOpen className="w-10 h-10 text-emerald-700 mx-auto" />
          <h3 className="text-lg font-bold text-emerald-950">
            No matching books found
          </h3>
          <p className="text-sm text-slate-600">
            Try clearing your search filter or switching to All Books.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setSelectedCategory("all");
            }}
            className="bg-emerald-700 text-white px-5 py-2 rounded-full text-sm font-semibold"
          >
            Show All Books
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="group bg-white border border-emerald-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:border-emerald-300 transition-all flex flex-col"
            >
              <Link
                href={`/products/${product.slug}`}
                className="relative block aspect-[4/3] bg-emerald-50/40 overflow-hidden p-4"
              >
                <img
                  src={product.image_url}
                  alt={product.title}
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
                {product.badge && (
                  <span className="absolute top-4 left-4 bg-emerald-800 text-amber-300 text-xs font-bold px-3 py-1 rounded-full shadow-xs">
                    {product.badge}
                  </span>
                )}
              </Link>

              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                    {product.category_name || "Islamic Books"}
                  </span>
                  <span
                    className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                      product.stock_status === "out_of_stock"
                        ? "bg-red-50 text-red-700"
                        : "bg-emerald-50 text-emerald-700"
                    }`}
                  >
                    {product.stock_status === "out_of_stock"
                      ? "Out of Stock"
                      : "In Stock"}
                  </span>
                </div>

                <Link href={`/products/${product.slug}`}>
                  <h3 className="text-lg font-extrabold text-emerald-950 group-hover:text-emerald-700 transition-colors line-clamp-2">
                    {product.title}
                  </h3>
                </Link>

                <p className="text-sm text-slate-600 mt-2 line-clamp-3 flex-1 leading-relaxed">
                  {product.short_description}
                </p>

                <div className="mt-5 pt-4 border-t border-emerald-100 flex items-center justify-between gap-3">
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-xl font-extrabold text-emerald-900">
                        Rs. {Math.round(Number(product.price)).toLocaleString("en-US")}
                      </span>
                      {product.compare_price && (
                        <span className="text-xs text-slate-400 line-through">
                          Rs. {Math.round(Number(product.compare_price)).toLocaleString("en-US")}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Link
                      href={`/products/${product.slug}`}
                      className="p-2.5 rounded-xl border border-emerald-200 text-emerald-800 hover:bg-emerald-50 transition-colors"
                      title="View Book Details"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <button
                      type="button"
                      disabled={product.stock_status === "out_of_stock"}
                      onClick={() => addToCart(product)}
                      className="inline-flex items-center gap-1.5 bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 text-white text-sm font-bold px-4 py-2.5 rounded-xl transition-colors cursor-pointer"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      <span>Order</span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Slide-Over Cart & Order Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col overflow-hidden">
            <div className="px-6 py-5 bg-emerald-950 text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingCart className="w-5 h-5 text-amber-300" />
                <h3 className="text-lg font-bold">
                  Your Islamic Book Order ({totalItems})
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="p-1.5 rounded-lg hover:bg-emerald-900 text-emerald-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {checkoutDone ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-700 mx-auto" />
                  <h4 className="text-xl font-bold text-emerald-950">
                    Order Placed Successfully!
                  </h4>
                  <p className="text-sm text-slate-700">
                    JazakAllahu Khayran! Our Islamic Bookstore team has received
                    your order and will contact you on WhatsApp/Email to confirm
                    dispatch and tracking.
                  </p>
                </div>
              ) : cart.length === 0 ? (
                <div className="text-center py-12 space-y-3">
                  <BookOpen className="w-12 h-12 text-emerald-300 mx-auto" />
                  <p className="font-semibold text-slate-700">
                    Your book cart is empty
                  </p>
                  <p className="text-sm text-slate-500">
                    Browse our 15-Line Hifz Quran Pak, Tajweed Mushafs, and
                    authentic Hadith collections to add items.
                  </p>
                </div>
              ) : (
                <>
                  <div className="space-y-3">
                    {cart.map((item) => (
                      <div
                        key={item.product.id}
                        className="flex items-center gap-3 p-3 rounded-2xl border border-emerald-100 bg-emerald-50/30"
                      >
                        <img
                          src={item.product.image_url}
                          alt={item.product.title}
                          className="w-16 h-16 object-contain rounded-xl bg-white border border-emerald-100 p-1"
                        />
                        <div className="flex-1 min-w-0">
                          <h5 className="text-sm font-bold text-emerald-950 truncate">
                            {item.product.title}
                          </h5>
                          <p className="text-xs font-semibold text-emerald-700">
                            Rs. {Math.round(Number(item.product.price)).toLocaleString("en-US")} each
                          </p>
                          <div className="flex items-center gap-2 mt-2">
                            <button
                              type="button"
                              onClick={() => updateQty(item.product.id, -1)}
                              className="w-6 h-6 rounded-md bg-white border border-emerald-200 flex items-center justify-center text-emerald-900"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-bold w-5 text-center">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQty(item.product.id, 1)}
                              className="w-6 h-6 rounded-md bg-white border border-emerald-200 flex items-center justify-center text-emerald-900"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.product.id)}
                          className="p-2 text-slate-400 hover:text-red-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="bg-emerald-50 rounded-2xl p-4 flex items-center justify-between">
                    <span className="text-sm font-bold text-emerald-900">
                      Subtotal
                    </span>
                    <span className="text-xl font-extrabold text-emerald-950">
                      Rs. {Math.round(totalAmount).toLocaleString("en-US")}
                    </span>
                  </div>

                  <form onSubmit={submitOrder} className="space-y-3 pt-2">
                    <h4 className="text-sm font-extrabold uppercase tracking-wider text-emerald-900">
                      Shipping &amp; Contact Details
                    </h4>
                    {orderError && (
                      <div className="text-xs bg-red-50 text-red-700 border border-red-200 p-3 rounded-xl">
                        {orderError}
                      </div>
                    )}
                    <input
                      type="text"
                      required
                      placeholder="Full Name *"
                      value={orderForm.customer_name}
                      onChange={(e) =>
                        setOrderForm({
                          ...orderForm,
                          customer_name: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border border-emerald-200 px-3.5 py-2.5 text-sm"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Email Address *"
                      value={orderForm.email}
                      onChange={(e) =>
                        setOrderForm({ ...orderForm, email: e.target.value })
                      }
                      className="w-full rounded-xl border border-emerald-200 px-3.5 py-2.5 text-sm"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Phone / WhatsApp *"
                      value={orderForm.phone}
                      onChange={(e) =>
                        setOrderForm({ ...orderForm, phone: e.target.value })
                      }
                      className="w-full rounded-xl border border-emerald-200 px-3.5 py-2.5 text-sm"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Street Address *"
                      value={orderForm.shipping_address}
                      onChange={(e) =>
                        setOrderForm({
                          ...orderForm,
                          shipping_address: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border border-emerald-200 px-3.5 py-2.5 text-sm"
                    />
                    <input
                      type="text"
                      required
                      placeholder="City & Country *"
                      value={orderForm.city_country}
                      onChange={(e) =>
                        setOrderForm({
                          ...orderForm,
                          city_country: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border border-emerald-200 px-3.5 py-2.5 text-sm"
                    />
                    <div className="flex items-center gap-2 text-xs text-emerald-800 pt-1">
                      <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                      <span>
                        Worldwide tracked courier &amp; Cash-on-Delivery in
                        select cities.
                      </span>
                    </div>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-3 rounded-xl text-sm shadow-sm cursor-pointer"
                    >
                      {submitting
                        ? "Confirming Order..."
                        : `Place Order (Rs. ${Math.round(totalAmount).toLocaleString("en-US")})`}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
