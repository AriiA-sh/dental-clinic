import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import BlogForm from "@/components/admin/BlogForm";

export default async function EditBlogPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: post } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("id", id)
    .single();

  if (!post) {
    notFound();
  }

  return (
    <div className="p-6 md:p-10">
      <h1 className="mb-6 text-2xl font-bold text-brand-navy-900">
        Edit post
      </h1>
      <BlogForm
        initialData={{
          ...post,
          read_time: Number(post.read_time) || 4,
        }}
      />
    </div>
  );
}