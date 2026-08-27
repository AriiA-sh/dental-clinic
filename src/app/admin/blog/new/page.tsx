import BlogForm from "@/components/admin/BlogForm";

export default function NewBlogPostPage() {
  return (
    <div className="p-6 md:p-10">
      <h1 className="mb-6 text-2xl font-bold text-brand-navy-900">
        افزودن مقاله جدید
      </h1>
      <BlogForm />
    </div>
  );
}