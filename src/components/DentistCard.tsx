import Image from "next/image";
import { Award, User } from "lucide-react";

type Dentist = {
  id: string;
  slug: string;
  name: string;
  specialty: string;
  bio: string;
  credentials: string[];
  experience_years: number;
  photo_url: string | null;
};

export default function DentistCard({ dentist }: { dentist: Dentist }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-brand-border bg-white">
      <div className="flex items-center gap-4 p-4 pb-0 sm:block sm:p-0">
        <div className="relative flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-brand-purple-100 sm:aspect-square sm:size-auto sm:w-full sm:rounded-none">
          {dentist.photo_url ? (
            <Image
              src={dentist.photo_url}
              alt={dentist.name}
              fill
              sizes="(max-width: 639px) 80px, (max-width: 1024px) 50vw, 33vw"
              className="object-cover"
            />
          ) : (
            <User className="size-8 text-brand-purple-400 sm:size-12" />
          )}
        </div>

        <div className="min-w-0 sm:px-5 sm:pt-5">
          <h3 className="text-base font-bold leading-snug text-brand-navy-900">
            {dentist.name}
          </h3>
          <p className="mt-0.5 text-sm text-brand-purple-600">
            {dentist.specialty}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3 p-4 sm:px-5 sm:pb-5 sm:pt-3">
        <p className="text-sm leading-6 text-brand-navy-700 sm:leading-7">
          {dentist.bio}
        </p>

        <div className="flex items-center gap-2 text-xs text-brand-navy-700">
          <Award size={14} className="shrink-0" />
          {dentist.experience_years} years of experience
        </div>

        <ul className="flex flex-col gap-1.5 border-t border-brand-border pt-3 text-xs leading-5 text-brand-navy-700">
          {dentist.credentials.map((c) => (
            <li key={c} className="flex items-start gap-1.5">
              <span className="mt-1.5 size-1 shrink-0 rounded-full bg-brand-purple-500" />
              <span>{c}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
