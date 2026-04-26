import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Southern English Course — Kursus Bahasa Inggris Terbaik",
  description:
    "Belajar bahasa Inggris dengan metode efektif, kelas kecil, dan pengajar berpengalaman. Kursus bahasa Inggris untuk semua level.",
  keywords: [
    "kursus bahasa inggris",
    "les bahasa inggris",
    "belajar bahasa inggris",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${jakarta.variable} ${instrumentSerif.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
