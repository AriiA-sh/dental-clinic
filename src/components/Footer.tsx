import Link from "next/link";
import { Phone, MapPin, MessageCircle } from "lucide-react";
import BrandMark from "@/components/BrandMark";

const quickLinks = [
  { href: "/services", label: "Services" },
  { href: "/dentists", label: "Dentists" },
  { href: "/gallery", label: "Smile gallery" },
  { href: "/blog", label: "Health blog" },
  { href: "/faq", label: "FAQ" },
];

export default function Footer() {
  return (
    <footer className="site-footer mt-12 border-t border-brand-border bg-brand-navy-950 text-white sm:mt-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-10 text-start sm:grid-cols-2 sm:gap-10 sm:py-12 md:grid-cols-[1.3fr_1fr_1fr] md:py-14">
        <div className="sm:col-span-2 md:col-span-1">
          <h3 className="mb-4 flex items-center gap-2.5 text-lg font-bold">
            <BrandMark
              tone="light"
              className="size-8 rounded-lg"
              iconClassName="size-[18px]"
            />
            Bright Smile Dental Clinic
          </h3>
          <p className="max-w-xs text-sm leading-7 text-white/70 sm:leading-8">
            Specialized dental care with the latest equipment and an
            experienced team, by your side for a healthy smile.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-base font-bold sm:mb-4 sm:text-lg">
            Quick links
          </h3>
          <ul className="flex flex-col gap-1">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-11 items-center py-1 text-sm text-white/70 transition hover:text-brand-purple-500"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-base font-bold sm:mb-4 sm:text-lg">
            Contact us
          </h3>
          <ul className="flex flex-col gap-1 text-sm text-white/70">
            <li>
              <a
                href="tel:+442071234567"
                className="inline-flex min-h-10 items-center gap-2 py-1 transition hover:text-brand-purple-500"
              >
                <Phone size={16} className="shrink-0" />
                +44 20 7123 4567
              </a>
            </li>
            <li>
              <a
                href="https://wa.me/447700900123"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 py-1 transition hover:text-brand-purple-500"
              >
                <MessageCircle size={16} className="shrink-0" />
                Chat on WhatsApp
              </a>
            </li>
            <li className="flex min-h-10 items-start gap-2 py-1">
              <MapPin size={16} className="mt-1 shrink-0" />
              <span>12 Harley Street, London</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="site-footer-bottom border-t border-white/10 px-4 pt-4 text-center text-xs text-white/50">
        © {new Date().getFullYear()} Bright Smile Dental Clinic. All rights
        reserved.
      </div>
    </footer>
  );
}
