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
    <div className="flex flex-col overflow-hidden rounded-2xl border border-brand-border bg-white">
      <div className="relative flex aspect-square items-center justify-center overflow-hidden bg-brand-purple-100">
        {dentist.photo_url ? (
          <Image
            src={dentist.photo_url}
            alt={dentist.name}
            fill
            className="object-cover"
          />
        ) : (
          <User size={48} className="text-brand-purple-400" />
        )}
      </div>

      <div className="flex flex-col gap-3 p-5">
        <div>
          <h3 className="font-bold text-brand-navy-900">{dentist.name}</h3>
          <p className="text-sm text-brand-purple-600">{dentist.specialty}</p>
        </div>

        <p className="text-sm leading-7 text-brand-navy-700">{dentist.bio}</p>

        <div className="flex items-center gap-2 text-xs text-brand-navy-700">
          <Award size={14} />
          {dentist.experience_years} years of experience
        </div>

        <ul className="flex flex-col gap-1 border-t border-brand-border pt-3 text-xs text-brand-navy-700">
          {dentist.credentials.map((c) => (
            <li key={c}>• {c}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}