export const revalidate = 60;

import { getGalleryItems } from "@/lib/content";
import GalleryGrid from "@/components/GalleryGrid";

export const metadata = {
  title: "Smile Gallery | Bright Smile Dental Clinic",
  description:
    "Before and after photos of dental treatments performed at Bright Smile Dental Clinic.",
};

export default async function GalleryPage() {
  const items = await getGalleryItems();

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <div className="mb-12 text-center">
        <h1 className="text-3xl font-bold text-brand-navy-900">
          Our smile gallery
        </h1>
        <p className="mt-3 text-brand-navy-700">
          Real results from treatments performed at our clinic
        </p>
      </div>

      <GalleryGrid items={items} />
    </div>
  );
}
