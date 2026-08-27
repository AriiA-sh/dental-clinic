"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { href: "/", label: "خانه" },
  { href: "/about", label: "درباره ما" },
  { href: "/services", label: "خدمات" },
  { href: "/dentists", label: "دندان‌پزشکان" },
  { href: "/gallery", label: "نمونه‌کارها" },
  { href: "/blog", label: "مجله سلامت" },
  { href: "/contact", label: "تماس با ما" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-brand-border bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-lg font-bold text-brand-navy-900">
          کلینیک دندان‌پزشکی
        </Link>

        {/* منوی دسکتاپ */}
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-brand-navy-700 transition hover:text-brand-purple-600"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          
           <a href="tel:+982100000000"
            className="flex items-center gap-2 rounded-full bg-brand-purple-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-navy-900"
          >
            <Phone size={16} />
            تماس فوری
          </a>
        </div>

        {/* دکمه منوی موبایل */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden"
          aria-label="باز کردن منو"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

        {/* منوی موبایل */}
      {isOpen && (
        <nav className="flex flex-col gap-1 border-t border-brand-border bg-white px-4 py-3 md:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-brand-navy-700 hover:bg-brand-purple-100"
            >
              {link.label}
            </Link>
          ))}
          
           <a href="tel:+982100000000"
            className="mt-2 flex items-center justify-center gap-2 rounded-full bg-brand-purple-600 px-4 py-2 text-sm font-medium text-white"
          >
            <Phone size={16} />
            تماس فوری
          </a>
        </nav>
      )}
    </header>
  );
} 