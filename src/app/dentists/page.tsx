import { createClient } from "@/lib/supabase/server";
import DentistCard from "@/components/DentistCard";

export const metadata = {
  title: "دندان‌پزشکان | کلینیک دندان‌پزشکی",
};

export default async function DentistsPage() {
  const supabase = await createClient();
  const { data: dentists } = await supabase
    .from("dentists")
    .select("*")
    .order("created_at", { ascending: true });

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <div className="mb-12 text-center">
        <h1 className="text-3xl font-bold text-brand-navy-900">
          تیم دندان‌پزشکان ما
        </h1>
        <p className="mt-3 text-brand-navy-700">
          متخصصانی مجرب، در کنار شما در هر مرحله از درمان
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {(dentists ?? []).map((dentist) => (
          <DentistCard key={dentist.slug} dentist={dentist} />
        ))}
      </div>
    </div>
  );
}