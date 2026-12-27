import ContactInfo from "@/components/ContactInfo";
import LocationMap from "@/components/LocationMap";

export const metadata = {
  title: "Contact Us | Bright Smile Dental Clinic",
  description:
    "Get in touch with Bright Smile Dental Clinic — address, phone number, WhatsApp and opening hours.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16">
      <div className="mb-12 text-center">
        <h1 className="text-3xl font-bold text-brand-navy-900">
          Contact us
        </h1>
        <p className="mt-3 text-brand-navy-700">
          We are always happy to answer your questions and requests
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-[1fr_1.3fr]">
        <ContactInfo />
        <LocationMap />
      </div>
    </div>
  );
}