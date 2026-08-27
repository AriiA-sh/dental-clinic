import ContactInfo from "@/components/ContactInfo";
import LocationMap from "@/components/LocationMap";

export const metadata = {
  title: "تماس با ما | کلینیک دندان‌پزشکی",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16">
      <div className="mb-12 text-center">
        <h1 className="text-3xl font-bold text-brand-navy-900">
          تماس با ما
        </h1>
        <p className="mt-3 text-brand-navy-700">
          همیشه پاسخگوی سوالات و درخواست‌های شما هستیم
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-[1fr_1.3fr]">
        <ContactInfo />
        <LocationMap />
      </div>
    </div>
  );
}