export const revalidate = 60;

import { getBlogPosts } from "@/lib/content";
import BlogCard from "@/components/BlogCard";

export const metadata = {
  title: "Health Blog | Bright Smile Dental Clinic",
  description:
    "Educational articles about oral health and dental care",
};

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <div className="mb-12 text-center">
        <h1 className="text-3xl font-bold text-brand-navy-900">
          Health Blog
        </h1>
        <p className="mt-3 text-brand-navy-700">
          Educational articles about oral health and dental care
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
