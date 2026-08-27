"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  CalendarCheck,
  Stethoscope,
  Users,
  Newspaper,
  HelpCircle,
} from "lucide-react";

const navItems = [
  { href: "/admin/dashboard", label: "داشبورد", icon: LayoutDashboard },
  { href: "/admin/bookings", label: "درخواست‌های نوبت", icon: CalendarCheck },
  { href: "/admin/services", label: "خدمات", icon: Stethoscope },
  { href: "/admin/dentists", label: "دندان‌پزشکان", icon: Users },
  { href: "/admin/blog", label: "مجله سلامت", icon: Newspaper },
  { href: "/admin/faqs", label: "سوالات متداول", icon: HelpCircle },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <nav className="flex w-full shrink-0 flex-row gap-1 overflow-x-auto border-b border-brand-border bg-white px-4 py-2 md:h-full md:w-64 md:flex-col md:gap-1 md:overflow-visible md:border-b-0 md:border-l md:p-4">
      {navItems.map((item) => {
        const isActive =
          pathname === item.href || pathname.startsWith(item.href + "/");

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex shrink-0 items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
              isActive
                ? "bg-brand-purple-100 text-brand-purple-700"
                : "text-brand-navy-700 hover:bg-brand-surface"
            }`}
          >
            <item.icon size={18} />
            <span className="whitespace-nowrap">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}