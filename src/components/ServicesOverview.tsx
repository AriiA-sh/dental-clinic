import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ServiceCard from "@/components/ServiceCard";
import { getServices } from "@/lib/content";

const featuredSlugs = ["implant", "orthodontics", "root-canal", "pediatric"];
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

export default async function ServicesOverview() {
  const services = await getServices();
  const featuredServices = featuredSlugs
    .map((slug) => services.find((service) => service.slug === slug))
    .filter((service): service is NonNullable<typeof service> => Boolean(service));

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16 md:py-24">
      <div className="mb-8 text-center sm:mb-12">
        <h2 className="text-2xl font-bold text-brand-navy-900 sm:text-3xl">
          Our specialized services
        </h2>
        <p className="mx-auto mt-2.5 max-w-xl text-sm leading-6 text-brand-navy-700 sm:mt-3 sm:text-base">
          A full range of dental services, meeting international standards
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
        {featuredServices.map((service) => (
          <ServiceCard
            key={service.slug}
            slug={service.slug}
            title={service.title}
            description={service.short_description}
            hasImage={servicesWithImages.has(service.slug)}
          />
        ))}
      </div>

      <div className="mt-8 flex justify-center sm:mt-10">
        <Link
          href="/services"
          className="group flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-brand-navy-800 px-6 py-3 text-sm font-semibold text-brand-navy-900 transition hover:bg-brand-navy-900 hover:text-white sm:w-auto"
        >
          View all services
          <ArrowRight
            size={16}
            className="transition group-hover:translate-x-1"
          />
        </Link>
      </div>
    </section>
  );
}