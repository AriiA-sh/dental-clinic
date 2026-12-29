export const revalidate = 60;

import { getServices } from "@/lib/content";
import BookingForm from "@/components/BookingForm";
import QuickContactLinks from "@/components/QuickContactLinks";

export const metadata = {
  title: "Book an Appointment | Bright Smile Dental Clinic",
  description:
    "Book a free consultation or dental appointment online at Bright Smile Dental Clinic in three simple steps.",
};

export default async function BookingPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string | string[] }>;
}) {
  const [services, params] = await Promise.all([getServices(), searchParams]);
  const initialServiceSlug =
    typeof params.service === "string" ? params.service : "";

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:py-16">
      <div className="mb-7 text-center sm:mb-10">
        <h1 className="text-2xl font-bold leading-tight text-brand-navy-900 sm:text-3xl">
          Book an appointment online
        </h1>
        <p className="mx-auto mt-2.5 max-w-xl text-sm leading-6 text-brand-navy-700 sm:mt-3 sm:text-base">
          Book your visit in three simple steps
        </p>
      </div>

      <div className="flex flex-col gap-5 sm:gap-6">
        <BookingForm
          services={services.map((service) => ({
            slug: service.slug,
            title: service.title,
          }))}
          initialServiceSlug={initialServiceSlug}
        />
        <QuickContactLinks />
      </div>
    </div>
  );
}
