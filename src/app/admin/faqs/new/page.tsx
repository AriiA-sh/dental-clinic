import FaqForm from "@/components/admin/FaqForm";

export default function NewFaqPage() {
  return (
    <div className="p-6 md:p-10">
      <h1 className="mb-6 text-2xl font-bold text-brand-navy-900">
        Add frequently asked question
      </h1>
      <FaqForm />
    </div>
  );
}
