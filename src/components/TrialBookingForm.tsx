"use client";

import React, { useState } from "react";
import { CheckCircle2, Send, Sparkles } from "lucide-react";
import { useLang } from "./LangContext";

export default function TrialBookingForm({
  defaultCourse = "Nazra Quran for Kids",
}: {
  defaultCourse?: string;
}) {
  const { tr } = useLang();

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
        <h3 className="text-2xl font-bold text-emerald-950">{tr("trial.success_title")}</h3>
        <p className="text-slate-700 max-w-md mx-auto">
          {tr("trial.success_body")}{" "}
          <span className="font-semibold text-emerald-900">{form.student_name}</span>
          . {tr("trial.success_body2")}
        </p>
        <button type="button"
          onClick={() => { setSuccess(false); setForm((p) => ({ ...p, parent_name: "", student_name: "", student_age: "", email: "", whatsapp: "", notes: "" })); }}
          className="inline-flex items-center gap-2 bg-emerald-700 text-white font-semibold px-6 py-2.5 rounded-full text-sm hover:bg-emerald-800 transition-colors">
          {tr("trial.another")}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}
      className="bg-white border border-emerald-100 rounded-3xl p-6 sm:p-8 shadow-lg shadow-emerald-950/5 space-y-5">
      <div className="flex items-center justify-between gap-4 pb-4 border-b border-emerald-100">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            {tr("trial.no_cc")}
          </span>
          <h3 className="text-xl sm:text-2xl font-extrabold text-emerald-950 mt-2">{tr("trial.heading")}</h3>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl">{error}</div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-1.5">{tr("trial.parent_name")} *</label>
          <input type="text" required value={form.parent_name} onChange={(e) => setForm({ ...form, parent_name: e.target.value })}
            placeholder={tr("trial.parent_placeholder")}
            className="w-full rounded-xl border border-emerald-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 bg-white" />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-1.5">{tr("trial.student_name")} *</label>
          <input type="text" required value={form.student_name} onChange={(e) => setForm({ ...form, student_name: e.target.value })}
            placeholder={tr("trial.student_placeholder")}
            className="w-full rounded-xl border border-emerald-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 bg-white" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-1.5">{tr("trial.age")} *</label>
          <input type="text" required value={form.student_age} onChange={(e) => setForm({ ...form, student_age: e.target.value })}
            placeholder={tr("trial.age_placeholder")}
            className="w-full rounded-xl border border-emerald-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 bg-white" />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-1.5">{tr("trial.course")} *</label>
          <select value={form.course} onChange={(e) => setForm({ ...form, course: e.target.value })}
            className="w-full rounded-xl border border-emerald-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 bg-white">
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
          <label className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-1.5">{tr("trial.email")} *</label>
          <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder={tr("trial.email_placeholder")}
            className="w-full rounded-xl border border-emerald-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 bg-white" />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-1.5">{tr("trial.whatsapp")} *</label>
          <input type="text" required value={form.whatsapp} onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
            placeholder={tr("trial.whatsapp_placeholder")}
            className="w-full rounded-xl border border-emerald-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 bg-white" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-1.5">{tr("trial.timezone")} *</label>
          <select value={form.timezone} onChange={(e) => setForm({ ...form, timezone: e.target.value })}
            className="w-full rounded-xl border border-emerald-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 bg-white">
            <option>UK / Europe (GMT/BST)</option>
            <option>USA / Canada Eastern (EST/EDT)</option>
            <option>USA / Canada Central &amp; Pacific</option>
            <option>Australia / New Zealand (AEST)</option>
            <option>Middle East / UAE / Saudi Arabia</option>
            <option>Pakistan / South Asia (PKT)</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-1.5">{tr("trial.tutor")}</label>
          <select value={form.preferred_tutor} onChange={(e) => setForm({ ...form, preferred_tutor: e.target.value })}
            className="w-full rounded-xl border border-emerald-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 bg-white">
            <option>Any Qualified Tutor</option>
            <option>Female Quran Teacher (Alimah / Hafizah)</option>
            <option>Male Quran Teacher (Qari / Hafiz)</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold uppercase tracking-wide text-slate-700 mb-1.5">{tr("trial.notes")}</label>
        <textarea rows={3} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })}
          placeholder={tr("trial.notes_placeholder")}
          className="w-full rounded-xl border border-emerald-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 bg-white" />
      </div>

      <button type="submit" disabled={submitting}
        className="w-full inline-flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white font-bold py-3.5 px-6 rounded-xl shadow-sm transition-all text-sm cursor-pointer">
        <Send className="w-4 h-4" />
        <span>{submitting ? tr("trial.submitting") : tr("trial.submit")}</span>
      </button>
    </form>
  );
}
