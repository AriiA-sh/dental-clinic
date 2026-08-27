import { createClient } from "@/lib/supabase/server";
import ServiceCard from "@/components/ServiceCard";

export const metadata = {
  title: "خدمات | کلینیک دندان‌پزشکی",
};

const servicesWithImages = new Set([
  "implant",
  "orthodontics",
  "root-canal",
  "veneer",
  "whitening",
  "pediatric",
]);

export default async function ServicesPage() {
  const supabase = await createClient();
  const { data: services } = await supabase
    .from("services")
    .select("slug, title, short_description")
    .order("created_at", { ascending: true });

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <div className="mb-12 text-center">
        <h1 className="text-3xl font-bold text-brand-navy-900">
          خدمات تخصصی ما
        </h1>
        <p className="mt-3 text-brand-navy-700">
          فهرست کامل خدمات کلینیک، برای انتخاب آگاهانه‌تر
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {(services ?? []).map((service) => (
          <ServiceCard
            key={service.slug}
            slug={service.slug}
            title={service.title}
            description={service.short_description}
            hasImage={servicesWithImages.has(service.slug)}
          />
        ))}
      </div>
    </div>
  );
}