import GalleryForm from "@/components/admin/GalleryForm";

export default function NewGalleryItemPage() {
  return (
    <div className="p-6 md:p-10">
      <h1 className="mb-6 text-2xl font-bold text-brand-navy-900">
        Add new gallery item
      </h1>
      <GalleryForm />
    </div>
  );
}