"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CalendarCheck,
  ChevronRight,
  Menu,
  Phone,
  Smile,
  X,
} from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About us" },
  { href: "/services", label: "Services" },
  { href: "/dentists", label: "Dentists" },
  { href: "/gallery", label: "Smile gallery" },
  { href: "/blog", label: "Health blog" },
  { href: "/contact", label: "Contact us" },
];

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  const close = () => setIsOpen(false);

  return (
    <>
      {isOpen && (
        <div
          aria-hidden="true"
          onClick={close}
          className="fixed inset-0 z-40 bg-brand-navy-950/35 backdrop-blur-sm lg:hidden"
        />
      )}

      <header className="site-header sticky top-0 z-50 border-b border-brand-border bg-white/90 backdrop-blur-xl">
        <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:py-3">
          <Link
            href="/"
            className="flex min-w-0 items-center gap-2.5"
            aria-label="Bright Smile Dental Clinic home"
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-purple-600 to-brand-navy-800 text-white shadow-md shadow-brand-purple-600/20 sm:size-10">
              <Smile size={20} />
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-[15px] font-extrabold tracking-tight text-brand-navy-900 sm:text-[17px]">
                Bright Smile
              </span>
              <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-brand-purple-600 sm:text-[10px]">
                Dental Clinic
              </span>
            </span>
          </Link>

          {/* Desktop menu */}
          <nav className="hidden items-center gap-5 lg:flex xl:gap-6">
            {navLinks.map((link) => {
              const active = isActivePath(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition hover:text-brand-purple-600 ${
                    active
                      ? "text-brand-purple-600"
                      : "text-brand-navy-700"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href="tel:+442071234567"
              className="flex items-center gap-2 rounded-full bg-brand-purple-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-brand-navy-900"
            >
              <Phone size={16} />
              Call us now
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            className="-mr-1 flex size-11 shrink-0 items-center justify-center rounded-xl border border-brand-border bg-white text-brand-navy-900 transition hover:bg-brand-purple-100 lg:hidden"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          {/* Mobile menu */}
          {isOpen && (
            <nav
              id="mobile-menu"
              className="absolute inset-x-0 top-full z-50 max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-brand-border bg-white/95 px-4 pb-5 pt-3 shadow-2xl shadow-brand-navy-950/10 backdrop-blur-xl lg:hidden"
            >
              <div className="mx-auto max-w-6xl">
                <div className="flex flex-col gap-1">
                  {navLinks.map((link) => {
                    const active = isActivePath(pathname, link.href);
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={close}
                        className={`flex min-h-12 items-center justify-between rounded-xl px-3.5 py-3 text-[15px] font-medium transition ${
                          active
                            ? "bg-brand-purple-100 text-brand-purple-700"
                            : "text-brand-navy-800 hover:bg-brand-purple-100/60"
                        }`}
                      >
                        {link.label}
                        <ChevronRight
                          size={16}
                          className={
                            active
                              ? "text-brand-purple-500"
                              : "text-brand-navy-700/30"
                          }
                        />
                      </Link>
                    );
                  })}
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-brand-border pt-4">
                  <Link
                    href="/booking"
                    onClick={close}
                    className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand-purple-600 px-3 py-3 text-[13px] font-semibold text-white transition hover:bg-brand-navy-900 sm:text-sm"
                  >
                    <CalendarCheck size={17} />
                    Book online
                  </Link>
                  <a
                    href="tel:+442071234567"
                    onClick={close}
                    className="flex min-h-12 items-center justify-center gap-2 rounded-full border border-brand-border bg-white px-3 py-3 text-[13px] font-semibold text-brand-navy-900 transition hover:border-brand-purple-500 hover:text-brand-purple-600 sm:text-sm"
                  >
                    <Phone size={17} />
                    Call us
                  </a>
                </div>
              </div>
            </nav>
          )}
        </div>
      </header>
    </>
  );
}
