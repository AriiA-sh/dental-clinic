import { Target, Sparkles, Stethoscope } from "lucide-react";

export const metadata = {
  title: "About Us | Bright Smile Dental Clinic",
  description:
    "Learn about Bright Smile Dental Clinic's mission, modern facilities and areas of expertise.",
};

const specialties = [
  "Dental implants & oral and maxillofacial surgery",
  "Fixed braces & invisible aligners",
  "Restorative & cosmetic dentistry",
  "Pediatric dentistry",
  "In-house lab & digital prosthetics",
];

const facilities = [
  "Low-radiation digital X-ray imaging",
  "In-house lab with digital scanning",
  "Separate, sterilized treatment rooms",
  "Smart scheduling & follow-up system",
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:py-16">
      <div className="mb-9 text-center sm:mb-12">
        <h1 className="text-2xl font-bold leading-tight text-brand-navy-900 sm:text-3xl">
          About Bright Smile Dental Clinic
        </h1>
        <p className="mx-auto mt-2.5 max-w-xl text-sm leading-6 text-brand-navy-700 sm:mt-3 sm:text-base">
          Our story, our mission and what sets us apart
        </p>
      </div>

      {/* History and mission */}
      <section className="mb-10 sm:mb-14">
        <div className="mb-3 flex items-center gap-2 sm:mb-4">
          <Target size={22} className="shrink-0 text-brand-purple-600" />
          <h2 className="text-lg font-bold text-brand-navy-900 sm:text-xl">
            Our history & mission
          </h2>
        </div>
        <p className="text-[15px] leading-8 text-brand-navy-800 sm:text-base sm:leading-9">
          Our clinic was founded to make high-quality, accessible dental care
          available in a calm, stress-free environment. Over the years, we have
          kept our knowledge and technology up to date so that every visit feels
          like more than a routine dental appointment. Our mission is to protect
          our patients&apos; health and confidence through a healthy smile.
        </p>
      </section>

      {/* Equipment and facilities */}
      <section className="mb-10 sm:mb-14">
        <div className="mb-3 flex items-center gap-2 sm:mb-4">
          <Sparkles size={22} className="shrink-0 text-brand-purple-600" />
          <h2 className="text-lg font-bold text-brand-navy-900 sm:text-xl">
            Equipment & facilities
          </h2>
        </div>
        <ul className="flex flex-col gap-3">
          {facilities.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 text-[15px] leading-7 text-brand-navy-800 sm:text-base"
            >
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-purple-500" />
              {item}
            </li>
          ))}
        </ul>
      </section>

      {/* Areas of expertise */}
      <section>
        <div className="mb-3 flex items-center gap-2 sm:mb-4">
          <Stethoscope size={22} className="shrink-0 text-brand-purple-600" />
          <h2 className="text-lg font-bold text-brand-navy-900 sm:text-xl">
            Areas of expertise
          </h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {specialties.map((item) => (
            <span
              key={item}
              className="rounded-full bg-brand-purple-100 px-3.5 py-2 text-[13px] font-medium leading-5 text-brand-purple-700 sm:px-4 sm:text-sm"
            >
              {item}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}