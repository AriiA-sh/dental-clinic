export const revalidate = 60;

import { getDentists } from "@/lib/content";
import DentistCard from "@/components/DentistCard";

export const metadata = {
  title: "Our Dentists | Bright Smile Dental Clinic",
  description:
    "Meet the experienced dental specialists at Bright Smile Dental Clinic.",
};

export default async function DentistsPage() {
  const dentists = await getDentists();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:py-16">
      <div className="mb-8 text-center sm:mb-12">
        <h1 className="text-2xl font-bold text-brand-navy-900 sm:text-3xl">
          Meet our dental team
        </h1>
        <p className="mx-auto mt-2.5 max-w-xl text-sm leading-6 text-brand-navy-700 sm:mt-3 sm:text-base">
          Experienced specialists by your side at every step of treatment
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {dentists.map((dentist) => (
          <DentistCard key={dentist.slug} dentist={dentist} />
        ))}
      </div>
    </div>
  );
}
