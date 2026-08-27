import Link from "next/link";
import { Phone, MapPin, MessageCircle } from "lucide-react";

const quickLinks = [
  { href: "/services", label: "خدمات" },
  { href: "/dentists", label: "دندان‌پزشکان" },
  { href: "/gallery", label: "نمونه‌کارها" },
  { href: "/blog", label: "مجله سلامت" },
  { href: "/faq", label: "سوالات متداول" },
];

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-brand-border bg-brand-navy-950 text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 text-right md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <h3 className="mb-4 text-lg font-bold">کلینیک دندان‌پزشکی</h3>
          <p className="max-w-xs text-sm leading-8 text-white/70">
            ارائه خدمات تخصصی دندان‌پزشکی با جدیدترین تجهیزات و تیمی مجرب، در
            کنار شما برای یک لبخند سالم.
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-lg font-bold">دسترسی سریع</h3>
          <ul className="flex flex-col gap-3">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-white/70 transition hover:text-brand-purple-500"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-lg font-bold">تماس با ما</h3>
          <ul className="flex flex-col gap-3 text-sm text-white/70">
            <li className="flex items-center gap-2">
              <Phone size={16} className="shrink-0" />
              <a href="tel:+982100000000" className="hover:text-brand-purple-500">
                ۰۲۱-۰۰۰۰۰۰۰۰
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MessageCircle size={16} className="shrink-0" />
              
              <a  href="https://wa.me/982100000000"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand-purple-500"
              >
                پیام واتس‌اپ
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-1 shrink-0" />
              <span>تهران، خیابان نمونه، پلاک ۰۰</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-xs text-white/50">
        © {new Date().getFullYear()} کلینیک دندان‌پزشکی. تمامی حقوق محفوظ است.
      </div>
    </footer>
  );
}