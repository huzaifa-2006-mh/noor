"use client";

import React, { useState } from "react";
import { ShoppingBag, CheckCircle2 } from "lucide-react";
import type { ProductRow } from "@/lib/data";

export default function ProductQuickOrder({
  product,
}: {
  product: ProductRow;
}) {
  const [qty, setQty] = useState(1);
  const [form, setForm] = useState({
    customer_name: "",
    email: "",
    phone: "",
    shipping_address: "",
    city_country: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const total = Number(product.price) * qty;
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          total_amount: Number(total.toFixed(2)),
          items: [
            {
              id: product.id,
              title: product.title,
              price: Number(product.price),
              qty,
            },
          ],
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not place order.");
      } else {
        setDone(true);
      }
    } catch {
      setError("Network error while submitting order.");
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 space-y-2 text-center">
        <CheckCircle2 className="w-10 h-10 text-emerald-700 mx-auto" />
        <h3 className="text-lg font-extrabold text-emerald-950">
          Order Received!
        </h3>
        <p className="text-sm text-slate-700">
          Thank you for ordering <strong>{product.title}</strong>. Our store
          coordinator will reach out via WhatsApp and email to confirm shipping.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      className="bg-emerald-50/60 border border-emerald-200 rounded-3xl p-6 space-y-4"
    >
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-lg font-extrabold text-emerald-950">
          Direct Book Order Form
        </h3>
        <div className="flex items-center gap-2">
          <label className="text-xs font-bold text-emerald-900">Qty:</label>
          <input
            type="number"
            min={1}
            max={20}
            value={qty}
            onChange={(e) => setQty(Math.max(1, Number(e.target.value)))}
            className="w-16 rounded-lg border border-emerald-200 bg-white px-2.5 py-1 text-sm font-bold text-center"
          />
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-xs p-3 rounded-xl">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input
          type="text"
          required
          placeholder="Your Full Name *"
          value={form.customer_name}
          onChange={(e) => setForm({ ...form, customer_name: e.target.value })}
          className="rounded-xl border border-emerald-200 bg-white px-3.5 py-2.5 text-sm"
        />
        <input
          type="email"
          required
          placeholder="Email Address *"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="rounded-xl border border-emerald-200 bg-white px-3.5 py-2.5 text-sm"
        />
        <input
          type="text"
          required
          placeholder="Phone / WhatsApp *"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="rounded-xl border border-emerald-200 bg-white px-3.5 py-2.5 text-sm"
        />
        <input
          type="text"
          required
          placeholder="City & Country *"
          value={form.city_country}
          onChange={(e) => setForm({ ...form, city_country: e.target.value })}
          className="rounded-xl border border-emerald-200 bg-white px-3.5 py-2.5 text-sm"
        />
      </div>

      <input
        type="text"
        required
        placeholder="Full Shipping Address *"
        value={form.shipping_address}
        onChange={(e) =>
          setForm({ ...form, shipping_address: e.target.value })
        }
        className="w-full rounded-xl border border-emerald-200 bg-white px-3.5 py-2.5 text-sm"
      />

      <button
        type="submit"
        disabled={submitting || product.stock_status === "out_of_stock"}
        className="w-full inline-flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 text-white font-bold py-3 rounded-xl text-sm shadow-sm cursor-pointer"
      >
        <ShoppingBag className="w-4 h-4" />
        <span>
          {submitting
            ? "Submitting Order..."
            : `Order Now — Rs. ${Math.round(Number(product.price) * qty).toLocaleString("en-US")}`}
        </span>
      </button>
    </form>
  );
}
