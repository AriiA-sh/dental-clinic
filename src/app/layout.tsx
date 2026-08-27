import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const vazirmatn = localFont({
  src: [
    { path: "../font/vazir.woff2", weight: "400", style: "normal" },
    { path: "../font/vazir-bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-vazirmatn",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "کلینیک دندان‌پزشکی | مشاوره رایگان و نوبت‌دهی آنلاین",
    template: "%s",
  },
  description:
    "کلینیک دندان‌پزشکی با ارائه خدمات ایمپلنت، ارتودنسی، عصب‌کشی و دندان‌پزشکی اطفال، همراه شما برای یک لبخند سالم. مشاوره اولیه رایگان.",
  keywords: [
    "دندان‌پزشکی",
    "ایمپلنت دندان",
    "ارتودنسی",
    "کلینیک دندان‌پزشکی",
    "نوبت‌دهی آنلاین دندان‌پزشک",
  ],
  openGraph: {
    title: "کلینیک دندان‌پزشکی",
    description:
      "خدمات تخصصی دندان‌پزشکی با جدیدترین تجهیزات و تیمی مجرب",
    locale: "fa_IR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className={`${vazirmatn.variable} h-full antialiased`}>
        <body className="flex min-h-full flex-col font-sans">
          <Header />
          <div className="flex-1">{children}</div>
          <Footer />
        </body>
    </html>
  );
}