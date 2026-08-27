import { Phone, MapPin, Clock,  MessageCircle,  Send } from "lucide-react";

const socialLinks = [
  { name: "اینستاگرام", href: "https://instagram.com/dentalclinic", icon: MessageCircle },
  { name: "تلگرام", href: "https://t.me/dentalclinic", icon: Send },
];

export default function ContactInfo() {
  return (
    <div className="flex flex-col gap-6 rounded-3xl border border-brand-border bg-white p-6 md:p-8">
      <div className="flex items-start gap-3">
        <Phone size={20} className="mt-0.5 shrink-0 text-brand-purple-600" />
        <div>
          <div className="text-sm text-brand-navy-700">تماس تلفنی</div>
          <a
            href="tel:+982100000000"
            className="font-bold text-brand-navy-900 hover:text-brand-purple-600"
          >
            ۰۲۱-۰۰۰۰۰۰۰۰
          </a>
        </div>
      </div>

      <div className="flex items-start gap-3">
        <MapPin size={20} className="mt-0.5 shrink-0 text-brand-purple-600" />
        <div>
          <div className="text-sm text-brand-navy-700">آدرس</div>
          <p className="font-medium text-brand-navy-900">
            تهران، خیابان نمونه، پلاک ۰۰
          </p>
          <a
            href="https://www.google.com/maps/dir/?api=1&destination=تهران خیابان نمونه پلاک ۰۰"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-block text-sm font-medium text-brand-purple-600 hover:underline"
          >
            مسیریابی در گوگل مپ
          </a>
        </div>
      </div>

      <div className="flex items-start gap-3">
        <Clock size={20} className="mt-0.5 shrink-0 text-brand-purple-600" />
        <div>
          <div className="text-sm text-brand-navy-700">ساعات کاری</div>
          <p className="font-medium text-brand-navy-900">
            شنبه تا پنج‌شنبه، ۹ صبح تا ۸ شب
          </p>
        </div>
      </div>

      <div className="border-t border-brand-border pt-6">
        <div className="mb-3 text-sm text-brand-navy-700">شبکه‌های اجتماعی</div>
        <div className="flex gap-3">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.name}
              className="flex size-10 items-center justify-center rounded-full bg-brand-purple-100 text-brand-purple-600 transition hover:bg-brand-purple-600 hover:text-white"
            >
              <social.icon size={18} />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}