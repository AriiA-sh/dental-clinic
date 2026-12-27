import Link from "next/link";
import { Clock, Newspaper } from "lucide-react";
type BlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  category: string;
  read_time: number;
  published_at: string;
};

export default function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-brand-border bg-white transition hover:border-brand-purple-500 hover:shadow-lg"
    >
      <div className="flex aspect-video items-center justify-center bg-brand-purple-100">
        <Newspaper size={32} className="text-brand-purple-400" />
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <span className="w-fit rounded-full bg-brand-purple-100 px-3 py-1 text-xs font-medium text-brand-purple-600">
          {post.category}
        </span>

        <h2 className="font-bold text-brand-navy-900 group-hover:text-brand-purple-600">
          {post.title}
        </h2>

        <p className="text-sm leading-7 text-brand-navy-700">
          {post.excerpt}
        </p>

        <div className="mt-auto flex items-center gap-1.5 pt-3 text-xs text-brand-navy-700">
          <Clock size={14} />
          {post.read_time} min read
        </div>
      </div>
    </Link>
  );
}