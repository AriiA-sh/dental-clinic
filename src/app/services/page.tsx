export const revalidate = 60;

import { getServices } from "@/lib/content";
import ServiceCard from "@/components/ServiceCard";

export const metadata = {
  title: "Services | Bright Smile Dental Clinic",
  description:
    "Explore the dental treatments offered at Bright Smile Dental Clinic, from implants and orthodontics to whitening and pediatric care.",
};

const servicesWithImages = new Set([
  "implant",
  "orthodontics",
  "root-canal",
  "veneer",
  "whitening",
  "pediatric",
  "composite",
  "anesthesia",
  "lab",
]);

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <div className="mb-12 text-center">
        <h1 className="text-3xl font-bold text-brand-navy-900">
          Our specialized services
        </h1>
        <p className="mt-3 text-brand-navy-700">
          The full range of treatments we offer, so you can choose with
          confidence
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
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
