import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ServiceCard from "@/components/ServiceCard";

const featuredServices = [
  { slug: "implant", title: "ایمپلنت دندان", description: "جایگزینی دائمی و طبیعی برای دندان‌های از دست‌رفته", hasImage: true },
  { slug: "orthodontics", title: "ارتودنسی", description: "مرتب‌سازی دندان‌ها با روش‌های ثابت و نامرئی", hasImage: true },
  { slug: "root-canal", title: "عصب‌کشی", description: "درمان ریشه بدون درد با تجهیزات دقیق دیجیتال", hasImage: true },
  { slug: "pediatric", title: "دندان‌پزشکی اطفال", description: "مراقبت آرام و دوستانه ویژه کودکان", hasImage: true },
];

export default function ServicesOverview() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 md:py-24">
      <div className="mb-12 text-center">
        <h2 className="text-2xl font-bold text-brand-navy-900 sm:text-3xl">
          خدمات تخصصی ما
        </h2>
        <p className="mt-3 text-brand-navy-700">
          طیف کاملی از خدمات دندان‌پزشکی، با استانداردهای روز دنیا
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {featuredServices.map((service) => (
          <ServiceCard key={service.slug} {...service} />
        ))}
      </div>

      <div className="mt-10 flex justify-center">
          <Link
            href="/services"
            className="group flex items-center gap-2 rounded-full border border-brand-navy-800 px-6 py-3 text-sm font-semibold text-brand-navy-900 transition hover:bg-brand-navy-900 hover:text-white"
           >
            مشاهده همه خدمات
            <ArrowLeft
              size={16}
              className="transition group-hover:-translate-x-1"
            />
          </Link>
        </div>
    </section>
  );
}