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
    <div className="mx-auto max-w-6xl px-4 py-10 sm:py-16">
      <div className="mb-8 text-center sm:mb-12">
        <h1 className="text-2xl font-bold text-brand-navy-900 sm:text-3xl">
          Our specialized services
        </h1>
        <p className="mx-auto mt-2.5 max-w-xl text-sm leading-6 text-brand-navy-700 sm:mt-3 sm:text-base">
          The full range of treatments we offer, so you can choose with
          confidence
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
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
