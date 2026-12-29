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
    <div className="mx-auto max-w-6xl px-4 py-10 sm:py-16">
      <div className="mb-8 text-center sm:mb-12">
        <h1 className="text-2xl font-bold text-brand-navy-900 sm:text-3xl">
          Health Blog
        </h1>
        <p className="mx-auto mt-2.5 max-w-xl text-sm leading-6 text-brand-navy-700 sm:mt-3 sm:text-base">
          Educational articles about oral health and dental care
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        {posts.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
