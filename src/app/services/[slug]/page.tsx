export const revalidate = 60;

import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, Clock, ArrowLeft } from "lucide-react";
import { getServiceBySlug, getServices } from "@/lib/content";

export async function generateStaticParams() {
  const services = await getServices();
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);

  if (!service) {
    return { title: "Service not found | Bright Smile Dental Clinic" };
  }

  const title = `${service.title} | Bright Smile Dental Clinic`;
  return {
    title,
    description: service.short_description,
    openGraph: {
      title,
      description: service.short_description,
      images: ["/og.png"],
    },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:py-16">
      <Link
        href="/services"
        className="mb-5 inline-flex min-h-10 items-center gap-1.5 text-sm text-brand-navy-700 hover:text-brand-purple-600 sm:mb-6"
      >
        <ArrowLeft size={16} />
        Back to all services
      </Link>

      <h1 className="mb-3 text-2xl font-bold leading-tight text-brand-navy-900 sm:mb-4 sm:text-3xl">
        {service.title}
      </h1>

      <div className="mb-6 flex items-center gap-2 text-sm text-brand-navy-700 sm:mb-8">
        <Clock size={16} className="shrink-0" />
        Approximate duration: {service.duration}
      </div>

      <div className="relative mb-7 aspect-[16/10] w-full overflow-hidden rounded-3xl bg-brand-purple-100 shadow-sm sm:mb-9">
        <Image
          src={`/images/services/${service.slug}.webp`}
          alt={service.title}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 768px"
          className="object-cover"
        />
      </div>

      <p className="mb-9 text-[15px] leading-7 text-brand-navy-800 sm:mb-10 sm:text-base sm:leading-8">
        {service.full_description}
      </p>

      <h2 className="mb-3 text-lg font-bold text-brand-navy-900 sm:mb-4 sm:text-xl">
        Benefits
      </h2>
      <ul className="mb-9 flex flex-col gap-3 sm:mb-10">
        {service.benefits.map((benefit) => (
          <li
            key={benefit}
            className="flex items-start gap-2.5 text-[15px] leading-6 text-brand-navy-800 sm:text-base"
          >
            <CheckCircle2
              size={18}
              className="mt-0.5 shrink-0 text-brand-purple-600"
            />
            {benefit}
          </li>
        ))}
      </ul>

      <h2 className="mb-4 text-lg font-bold text-brand-navy-900 sm:text-xl">
        Treatment steps
      </h2>
      <ol className="mb-9 flex flex-col gap-4 sm:mb-10">
        {service.steps.map((step, i) => (
          <li key={step.title} className="flex gap-3.5 sm:gap-4">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-purple-100 text-sm font-bold text-brand-purple-600">
              {i + 1}
            </span>
            <div className="min-w-0 pt-0.5">
              <div className="font-medium text-brand-navy-900">
                {step.title}
              </div>
              <div className="mt-0.5 text-sm leading-6 text-brand-navy-700">
                {step.description}
              </div>
            </div>
          </li>
        ))}
      </ol>

      <h2 className="mb-4 text-lg font-bold text-brand-navy-900 sm:text-xl">
        Frequently asked questions
      </h2>
      <div className="flex flex-col gap-3 sm:gap-4">
        {service.faqs.map((faq) => (
          <div
            key={faq.question}
            className="rounded-2xl border border-brand-border p-4 sm:p-5"
          >
            <div className="mb-1.5 font-medium leading-6 text-brand-navy-900">
              {faq.question}
            </div>
            <div className="text-sm leading-7 text-brand-navy-700">
              {faq.answer}
            </div>
          </div>
        ))}
      </div>

      <Link
        href={`/booking?service=${encodeURIComponent(service.slug)}`}
        className="mt-9 flex min-h-12 w-full items-center justify-center rounded-full bg-brand-purple-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-navy-900 sm:mt-10 sm:py-3"
      >
        Book an appointment for this service
      </Link>
    </div>
  );
}
