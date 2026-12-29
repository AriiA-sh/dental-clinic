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
    <div className="mx-auto max-w-6xl px-4 py-10 sm:py-16">
      <div className="mb-7 text-center sm:mb-12">
        <h1 className="text-2xl font-bold text-brand-navy-900 sm:text-3xl">
          Our smile gallery
        </h1>
        <p className="mx-auto mt-2.5 max-w-xl text-sm leading-6 text-brand-navy-700 sm:mt-3 sm:text-base">
          Real results from treatments performed at our clinic
        </p>
      </div>

      <GalleryGrid items={items} />
    </div>
  );
}
