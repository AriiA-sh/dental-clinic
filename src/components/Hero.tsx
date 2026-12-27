"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { CalendarCheck, ShieldCheck } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background image */}
      <Image
        src="/images/hero/hero-main.webp"
        alt="Bright Smile Dental Clinic"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-950/90 via-brand-navy-950/70 to-brand-navy-950/50" />

      {/* Animated gradient shapes (over the image, under the text) */}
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

      {/* Content */}
      <div className="relative mx-auto flex min-h-[560px] max-w-6xl flex-col items-center justify-center gap-8 px-4 py-16 text-center md:min-h-[640px]">
        <span className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-white backdrop-blur">
          <ShieldCheck size={16} />
          Officially licensed by the medical council
        </span>

        <h1 className="max-w-2xl text-3xl font-bold leading-relaxed text-white sm:text-4xl md:text-5xl">
          The smile you have always wanted,
          <br />
          in the hands of our experts
        </h1>

        <p className="max-w-xl text-base leading-8 text-white/85 md:text-lg">
          From your first consultation to the final treatment, we are with you
          every step of the way. An experienced team, modern equipment, and a
          calm environment for a stress-free experience.
        </p>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/booking"
            className="flex items-center justify-center gap-2 rounded-full bg-brand-purple-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-purple-500"
          >
            <CalendarCheck size={18} />
            Book an appointment online
          </Link>
          <a
            href="tel:+442071234567"
            className="flex items-center justify-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-brand-navy-900"
          >
            Call the clinic
          </a>
        </div>
      </div>
    </section>
  );
}