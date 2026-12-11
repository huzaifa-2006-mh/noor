import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import LoginFormClient from "@/components/LoginFormClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin Login | Noor Quran Academy",
  robots: { index: false, follow: false },
};

export default async function LoginPage() {
  const session = await getAdminSession();
  if (session) {
    redirect("/dashboard");
  }

  return <LoginFormClient />;
}
