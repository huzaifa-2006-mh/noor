"use client";

import React, { useState } from "react";
import { CheckCircle2, Send, Sparkles } from "lucide-react";

export default function TrialBookingForm({
  defaultCourse = "Nazra Quran for Kids",
}: {
  defaultCourse?: string;
}) {
  const [form, setForm] = useState({
    parent_name: "",
    student_name: "",
    student_age: "",
    course: defaultCourse,
    email: "",
    whatsapp: "",
    timezone: "UK / Europe (GMT/BST)",
    preferred_tutor: "Any Qualified Tutor",
    notes: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/trials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.");
      } else {
        setSuccess(true);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (success) {
    return (
      <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center space-y-4">
        <div className="w-14 h-14 rounded-full bg-emerald-700 text-white flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="text-2xl font-bold text-emerald-950">
          JazakAllahu Khayran! Free Trial Requested
        </h3>
        <p className="text-slate-700 max-w-md mx-auto">
          We have received the 3-day free trial registration for{" "}
          <span className="font-semibold text-emerald-900">
            {form.student_name}
          </span>
          . Our academic coordinator will message you on WhatsApp and email
          within 2 hours to confirm your class schedule.
        </p>
        <button
          type="button"
          onClick={() => {
            setSuccess(false);
            setForm((prev) => ({
              ...prev,
              parent_name: "",
              student_name: "",
              student_age: "",
              email: "",
              whatsapp: "",
              notes: "",
            }));
          }}
          className="inline-flex items-center gap-2 bg-emerald-700 text-white font-semibold px-6 py-2.5 rounded-full text-sm hover:bg-emerald-800 transition-colors"
        >
          Register Another Child
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-emerald-100 rounded-3xl p-6 sm:p-8 shadow-lg shadow-emerald-950/5 space-y-5"
    >
      <div className="flex items-center justify-between gap-4 pb-4 border-b border-emerald-100">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            No Credit Card Required
          </span>
          <h3 className="text-xl sm:text-2xl font-extrabold text-emerald-950 mt-2">
            Book Your 3-Day Free Quran Trial
          </h3>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-1.5">
            Parent / Guardian Name *
          </label>
          <input
            type="text"
            required
            value={form.parent_name}
            onChange={(e) => setForm({ ...form, parent_name: e.target.value })}
            placeholder="e.g. Muhammad Usman"
            className="w-full rounded-xl border border-emerald-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 bg-white"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-1.5">
            Child / Student Name *
          </label>
          <input
            type="text"
            required
            value={form.student_name}
            onChange={(e) => setForm({ ...form, student_name: e.target.value })}
            placeholder="e.g. Ayesha / Ibrahim"
            className="w-full rounded-xl border border-emerald-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 bg-white"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-1.5">
            Student Age *
          </label>
          <input
            type="text"
            required
            value={form.student_age}
            onChange={(e) => setForm({ ...form, student_age: e.target.value })}
            placeholder="e.g. 7 years"
            className="w-full rounded-xl border border-emerald-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 bg-white"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-1.5">
            Select Course *
          </label>
          <select
            value={form.course}
            onChange={(e) => setForm({ ...form, course: e.target.value })}
            className="w-full rounded-xl border border-emerald-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 bg-white"
          >
            <option>Hifz-ul-Quran for Kids</option>
            <option>Nazra Quran for Kids</option>
            <option>Noorani Qaida Foundation</option>
            <option>Tajweed &amp; Translation</option>
            <option>Premium (Hifz / Nazra + Ahadis Studies)</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-1.5">
            Email Address *
          </label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="parent@example.com"
            className="w-full rounded-xl border border-emerald-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 bg-white"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-1.5">
            WhatsApp / Phone Number *
          </label>
          <input
            type="text"
            required
            value={form.whatsapp}
            onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
            placeholder="+92 334 1271463"
            className="w-full rounded-xl border border-emerald-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 bg-white"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-1.5">
            Your Timezone *
          </label>
          <select
            value={form.timezone}
            onChange={(e) => setForm({ ...form, timezone: e.target.value })}
            className="w-full rounded-xl border border-emerald-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 bg-white"
          >
            <option>UK / Europe (GMT/BST)</option>
            <option>USA / Canada Eastern (EST/EDT)</option>
            <option>USA / Canada Central &amp; Pacific</option>
            <option>Australia / New Zealand (AEST)</option>
            <option>Middle East / UAE / Saudi Arabia</option>
            <option>Pakistan / South Asia (PKT)</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-1.5">
            Preferred Tutor
          </label>
          <select
            value={form.preferred_tutor}
            onChange={(e) =>
              setForm({ ...form, preferred_tutor: e.target.value })
            }
            className="w-full rounded-xl border border-emerald-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 bg-white"
          >
            <option>Any Qualified Tutor</option>
            <option>Female Quran Teacher (Alimah / Hafizah)</option>
            <option>Male Quran Teacher (Qari / Hafiz)</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-1.5">
          Notes (Child&apos;s Reading Level / Preferred Days)
        </label>
        <textarea
          rows={3}
          value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
          placeholder="Share any previous Qaida, Nazra, or Hifz progress..."
          className="w-full rounded-xl border border-emerald-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 bg-white"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full inline-flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white font-bold py-3.5 px-6 rounded-xl shadow-sm transition-all text-sm cursor-pointer"
      >
        <Send className="w-4 h-4" />
        <span>
          {submitting ? "Submitting Request..." : "Start 3-Day Free Trial"}
        </span>
      </button>
    </form>
  );
}
