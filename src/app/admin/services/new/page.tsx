import ServiceForm from "@/components/admin/ServiceForm";

export default function NewServicePage() {
  return (
    <div className="p-6 md:p-10">
      <h1 className="mb-6 text-2xl font-bold text-brand-navy-900">
        افزودن خدمت جدید
      </h1>
      <ServiceForm />
    </div>
  );
}