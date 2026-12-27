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
    <div className="mx-auto max-w-3xl px-4 py-16">
      <div className="mb-12 text-center">
        <h1 className="text-3xl font-bold text-brand-navy-900">
          About Bright Smile Dental Clinic
        </h1>
        <p className="mt-3 text-brand-navy-700">
          Our story, our mission and what sets us apart
        </p>
      </div>

      {/* History and mission */}
      <section className="mb-14">
        <div className="mb-4 flex items-center gap-2">
          <Target size={22} className="text-brand-purple-600" />
          <h2 className="text-xl font-bold text-brand-navy-900">
            Our history & mission
          </h2>
        </div>
        <p className="leading-9 text-brand-navy-800">
          Our clinic was founded to make high-quality, accessible dental care
          available in a calm, stress-free environment. Over the years, we have
          kept our knowledge and technology up to date so that every visit feels
          like more than a routine dental appointment. Our mission is to protect
          our patients&apos; health and confidence through a healthy smile.
        </p>
      </section>

      {/* Equipment and facilities */}
      <section className="mb-14">
        <div className="mb-4 flex items-center gap-2">
          <Sparkles size={22} className="text-brand-purple-600" />
          <h2 className="text-xl font-bold text-brand-navy-900">
            Equipment & facilities
          </h2>
        </div>
        <ul className="flex flex-col gap-3">
          {facilities.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 leading-7 text-brand-navy-800"
            >
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-purple-500" />
              {item}
            </li>
          ))}
        </ul>
      </section>

      {/* Areas of expertise */}
      <section>
        <div className="mb-4 flex items-center gap-2">
          <Stethoscope size={22} className="text-brand-purple-600" />
          <h2 className="text-xl font-bold text-brand-navy-900">
            Areas of expertise
          </h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {specialties.map((item) => (
            <span
              key={item}
              className="rounded-full bg-brand-purple-100 px-4 py-2 text-sm font-medium text-brand-purple-700"
            >
              {item}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}