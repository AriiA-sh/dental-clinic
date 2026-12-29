import ContactInfo from "@/components/ContactInfo";
import LocationMap from "@/components/LocationMap";

export const metadata = {
  title: "Contact Us | Bright Smile Dental Clinic",
  description:
    "Get in touch with Bright Smile Dental Clinic — address, phone number, WhatsApp and opening hours.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:py-16">
      <div className="mb-8 text-center sm:mb-12">
        <h1 className="text-2xl font-bold text-brand-navy-900 sm:text-3xl">
          Contact us
        </h1>
        <p className="mx-auto mt-2.5 max-w-xl text-sm leading-6 text-brand-navy-700 sm:mt-3 sm:text-base">
          We are always happy to answer your questions and requests
        </p>
      </div>

      <div className="grid gap-5 sm:gap-6 md:grid-cols-[1fr_1.3fr]">
        <ContactInfo />
        <LocationMap />
      </div>
    </div>
  );
}