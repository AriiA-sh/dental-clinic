"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { CalendarCheck, ShieldCheck } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* عکس پس‌زمینه */}
      <Image
        src="/images/hero/hero-main.jpg"
        alt="کلینیک دندان‌پزشکی"
        fill
        priority
        className="object-cover"
      />

      {/* لایه تیره برای خوانایی متن */}
      <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-950/90 via-brand-navy-950/70 to-brand-navy-950/50" />

      {/* شکل‌های گرادیانتی متحرک (روی عکس، زیر متن) */}
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, 20, 0], y: [0, 30, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-brand-purple-500/40 blur-3xl md:size-96"
      />
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, -25, 0], y: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-24 top-1/3 size-64 rounded-full bg-brand-purple-400/25 blur-3xl md:size-80"
      />

      {/* محتوا */}
      <div className="relative mx-auto flex min-h-[560px] max-w-6xl flex-col items-center justify-center gap-8 px-4 py-16 text-center md:min-h-[640px]">
        <span className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-white backdrop-blur">
          <ShieldCheck size={16} />
          دارای مجوز رسمی از نظام پزشکی
        </span>

        <h1 className="max-w-2xl text-3xl font-bold leading-relaxed text-white sm:text-4xl md:text-5xl">
          لبخندی که همیشه دوستش داشتید،
          <br />
          با دستان متخصص ما
        </h1>

        <p className="max-w-xl text-base leading-8 text-white/85 md:text-lg">
          از مشاوره اولیه تا درمان نهایی، در کنار شما هستیم. تیمی مجرب،
          تجهیزات مدرن و محیطی آرام برای تجربه‌ای بدون استرس.
        </p>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/booking"
            className="flex items-center justify-center gap-2 rounded-full bg-brand-purple-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-purple-500"
          >
            <CalendarCheck size={18} />
            رزرو نوبت آنلاین
          </Link>
          <a
            href="tel:+982100000000"
            className="flex items-center justify-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-brand-navy-900"
          >
            تماس با کلینیک
          </a>
        </div>
      </div>
    </section>
  );
}