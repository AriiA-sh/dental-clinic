import Link from "next/link";
import { Phone, MapPin, MessageCircle } from "lucide-react";

const quickLinks = [
  { href: "/services", label: "Services" },
  { href: "/dentists", label: "Dentists" },
  { href: "/gallery", label: "Smile gallery" },
  { href: "/blog", label: "Health blog" },
  { href: "/faq", label: "FAQ" },
];

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-brand-border bg-brand-navy-950 text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 text-start md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <h3 className="mb-4 text-lg font-bold">Bright Smile Dental Clinic</h3>
          <p className="max-w-xs text-sm leading-8 text-white/70">
            Specialized dental care with the latest equipment and an
            experienced team, by your side for a healthy smile.
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-lg font-bold">Quick links</h3>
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
          <h3 className="mb-4 text-lg font-bold">Contact us</h3>
          <ul className="flex flex-col gap-3 text-sm text-white/70">
            <li className="flex items-center gap-2">
              <Phone size={16} className="shrink-0" />
              <a href="tel:+442071234567" className="hover:text-brand-purple-500">
                +44 20 7123 4567
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MessageCircle size={16} className="shrink-0" />
              
              <a  href="https://wa.me/447700900123"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand-purple-500"
              >
                Chat on WhatsApp
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-1 shrink-0" />
              <span>12 Harley Street, London</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-xs text-white/50">
        © {new Date().getFullYear()} Bright Smile Dental Clinic. All rights reserved.
      </div>
    </footer>
  );
}