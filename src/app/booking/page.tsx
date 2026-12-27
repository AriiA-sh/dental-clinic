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
    <div className="mx-auto max-w-2xl px-4 py-16">
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold text-brand-navy-900">
          Book an appointment online
        </h1>
        <p className="mt-3 text-brand-navy-700">
          Book your visit in three simple steps
        </p>
      </div>

      <div className="flex flex-col gap-6">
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
