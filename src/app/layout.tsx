import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Amiri } from "next/font/google";
import "./globals.css";
import { LangProvider } from "@/components/LangContext";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const amiri = Amiri({
  variable: "--font-amiri",
  subsets: ["latin", "arabic"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Noor Quran Academy | Online Hifz & Nazra Quran Classes for Kids",
  description:
    "Live 1-on-1 online Hifz-ul-Quran and Nazra Quran classes for children with certified male & female tutors, plus authentic Quran Pak & Hadith books.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${amiri.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-slate-900">
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
