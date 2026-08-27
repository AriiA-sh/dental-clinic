import GalleryGrid from "@/components/GalleryGrid";

export const metadata = {
  title: "نمونه‌کارها | کلینیک دندان‌پزشکی",
};

export default function GalleryPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <div className="mb-12 text-center">
        <h1 className="text-3xl font-bold text-brand-navy-900">
          نمونه‌کارهای ما
        </h1>
        <p className="mt-3 text-brand-navy-700">
          نتایج واقعی درمان‌های انجام‌شده در کلینیک
        </p>
      </div>

      <GalleryGrid />
    </div>
  );
}