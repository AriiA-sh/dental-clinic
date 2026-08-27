import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import DentistForm from "@/components/admin/DentistForm";

export default async function EditDentistPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: dentist } = await supabase
    .from("dentists")
    .select("*")
    .eq("id", id)
    .single();

  if (!dentist) {
    notFound();
  }

  return (
    <div className="p-6 md:p-10">
      <h1 className="mb-6 text-2xl font-bold text-brand-navy-900">
        ویرایش دندان‌پزشک
      </h1>
      <DentistForm initialData={dentist} />
    </div>
  );
}