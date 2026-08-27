import DentistForm from "@/components/admin/DentistForm";

export default function NewDentistPage() {
  return (
    <div className="p-6 md:p-10">
      <h1 className="mb-6 text-2xl font-bold text-brand-navy-900">
        افزودن دندان‌پزشک جدید
      </h1>
      <DentistForm />
    </div>
  );
}