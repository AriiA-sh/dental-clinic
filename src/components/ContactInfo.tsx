import { Phone, MapPin, Clock, Send } from "lucide-react";

function InstagramIcon({
  size = 17,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const socialLinks = [
  {
    name: "Instagram",
    href: "https://instagram.com/dentalclinic",
    icon: InstagramIcon,
  },
  { name: "Telegram", href: "https://t.me/dentalclinic", icon: Send },
];

export default function ContactInfo() {
  return (
    <div className="flex flex-col gap-5 rounded-3xl border border-brand-border bg-white p-5 sm:gap-6 sm:p-6 md:p-8">
      <div className="flex items-start gap-3">
        <Phone size={20} className="mt-0.5 shrink-0 text-brand-purple-600" />
        <div>
          <div className="text-sm text-brand-navy-700">Phone</div>
          <a
            href="tel:+442071234567"
            className="inline-flex min-h-10 items-center font-bold text-brand-navy-900 hover:text-brand-purple-600"
          >
            +44 20 7123 4567
          </a>
        </div>
      </div>

      <div className="flex items-start gap-3">
        <MapPin size={20} className="mt-0.5 shrink-0 text-brand-purple-600" />
        <div>
          <div className="text-sm text-brand-navy-700">Address</div>
          <p className="font-medium text-brand-navy-900">
            12 Harley Street, London
          </p>
          <a
            href="https://www.google.com/maps/dir/?api=1&destination=12+Harley+Street,+London"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-flex min-h-10 items-center text-sm font-medium text-brand-purple-600 hover:underline"
          >
            Get directions on Google Maps
          </a>
        </div>
      </div>

      <div className="flex items-start gap-3">
        <Clock size={20} className="mt-0.5 shrink-0 text-brand-purple-600" />
        <div>
          <div className="text-sm text-brand-navy-700">Opening hours</div>
          <p className="font-medium leading-6 text-brand-navy-900">
            Monday to Saturday, 9 AM to 8 PM
          </p>
        </div>
      </div>

      <div className="border-t border-brand-border pt-5 sm:pt-6">
        <div className="mb-3 text-sm text-brand-navy-700">Social media</div>
        <div className="flex flex-wrap gap-2.5">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.name}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brand-purple-100 px-4 py-2.5 text-sm font-medium text-brand-purple-700 transition hover:bg-brand-purple-600 hover:text-white"
            >
              <social.icon size={17} className="shrink-0" />
              {social.name}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
