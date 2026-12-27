import { MessageCircle } from "lucide-react";

const quickLinks = [
  { name: "WhatsApp", href: "https://wa.me/447700900123" },
  { name: "Eitaa", href: "https://eitaa.com/dentalclinic" },
  { name: "Bale", href: "https://ble.ir/dentalclinic" },
  { name: "Rubika", href: "https://rubika.ir/dentalclinic" },
];

export default function QuickContactLinks() {
  return (
    <div className="rounded-3xl border border-brand-border bg-white p-6">
      <h3 className="mb-4 flex items-center gap-2 font-bold text-brand-navy-900">
        <MessageCircle size={20} className="text-brand-purple-600" />
        Or message us directly
      </h3>
      <div className="flex flex-col gap-2">
        {quickLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-brand-border px-4 py-3 text-center text-sm font-medium text-brand-navy-800 transition hover:border-brand-purple-500 hover:text-brand-purple-600"
          >
            {link.name}
          </a>
        ))}
      </div>
    </div>
  );
}