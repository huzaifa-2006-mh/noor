import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { query, queryOne } from "@/lib/db";
import { ensureDbInitialized } from "@/lib/seed";
import {
  getAllPageSeo,
  getCategories,
  getProducts,
  getSiteSettings,
} from "@/lib/data";
import DashboardClient from "@/components/DashboardClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin Dashboard | Noor Quran Academy",
  robots: { index: false, follow: false },
};

export default async function DashboardPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/login");
  }

  try {
    await ensureDbInitialized();
  } catch {
    redirect("/login");
  }

  const user = await queryOne<{
    id: number;
    username: string;
    full_name: string;
    email: string;
    role: string;
    avatar_url: string;
    bio: string;
  }>(
    `SELECT id, username, full_name, email, role, avatar_url, bio FROM users WHERE id = $1`,
    [session.userId]
  );

  if (!user) {
    redirect("/login");
  }

  const settings = await getSiteSettings();
  const categories = await getCategories();
  const products = await getProducts();
  const seoPages = await getAllPageSeo();

  const trials = await query<{
    id: number;
    parent_name: string;
    student_name: string;
    student_age: string;
    course: string;
    email: string;
    whatsapp: string;
    timezone: string;
    preferred_tutor: string;
    notes: string;
    created_at: string;
  }>(`SELECT * FROM trial_bookings ORDER BY created_at DESC LIMIT 50`);

  const orders = await query<{
    id: number;
    customer_name: string;
    email: string;
    phone: string;
    shipping_address: string;
    city_country: string;
    items_json: Array<{ title: string; qty: number; price: number }>;
    total_amount: string;
    status: string;
    created_at: string;
  }>(`SELECT * FROM product_orders ORDER BY created_at DESC LIMIT 50`);

  return (
    <DashboardClient
      initialUser={user}
      initialSettings={settings}
      initialProducts={products}
      initialCategories={categories}
      initialSeoPages={seoPages}
      initialTrials={trials}
      initialOrders={orders}
    />
  );
}
