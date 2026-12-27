import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import FaqForm from "@/components/admin/FaqForm";

export default async function EditFaqPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: faq } = await supabase
    .from("faqs")
    .select("*")
    .eq("id", id)
    .single();

  if (!faq) {
    notFound();
  }

  return (
    <div className="p-6 md:p-10">
      <h1 className="mb-6 text-2xl font-bold text-brand-navy-900">
        Edit question
      </h1>
      <FaqForm
        initialData={{
          id: faq.id,
          question: faq.question,
          answer: faq.answer,
          sort_order: faq.sort_order ?? 0,
        }}
      />
    </div>
  );
}
