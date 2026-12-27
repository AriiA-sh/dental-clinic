import { cache } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { services as seedServices } from "@/data/Services";
import { dentists as seedDentists } from "@/data/dentists";
import { blogPosts as seedBlogPosts } from "@/data/blog";
import { galleryItems as seedGalleryItems } from "@/data/gallery";
import { reviews as seedReviews } from "@/data/reviews";
import { faqs as seedFaqs } from "@/data/faqs";
import { createStaticClient } from "@/lib/supabase/static";
import { isSupabaseReachable } from "@/lib/supabase/status";

export type ServiceRecord = {
  id: string;
  slug: string;
  title: string;
  short_description: string;
  full_description: string;
  benefits: string[];
  steps: { title: string; description: string }[];
  duration: string;
  faqs: { question: string; answer: string }[];
  created_at?: string;
};

export type DentistRecord = {
  id: string;
  slug: string;
  name: string;
  specialty: string;
  bio: string;
  credentials: string[];
  experience_years: number;
  photo_url: string | null;
};

export type BlogPostRecord = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  category: string;
  read_time: number;
  published_at: string;
  created_at?: string;
};

export type GalleryItemRecord = {
  id: string;
  title: string;
  service_slug: string;
  before_image_url: string | null;
  after_image_url: string | null;
  sort_order: number;
};

export type ReviewRecord = {
  id: string;
  patient_name: string;
  rating: number;
  comment: string;
  treatment_type: string;
  is_approved: boolean;
  created_at: string;
};

export type FaqRecord = {
  id: string;
  question: string;
  answer: string;
  sort_order: number;
};

const seedServiceRecords: ServiceRecord[] = seedServices.map((service) => ({
  id: `seed-${service.slug}`,
  slug: service.slug,
  title: service.title,
  short_description: service.shortDescription,
  full_description: service.fullDescription,
  benefits: service.benefits,
  steps: service.steps,
  duration: service.duration,
  faqs: service.faqs,
}));

const seedDentistRecords: DentistRecord[] = seedDentists.map((dentist) => ({
  id: `seed-${dentist.slug}`,
  slug: dentist.slug,
  name: dentist.name,
  specialty: dentist.specialty,
  bio: dentist.bio,
  credentials: dentist.credentials,
  experience_years: dentist.experienceYears,
  photo_url: null,
}));

const seedBlogRecords: BlogPostRecord[] = seedBlogPosts.map((post) => ({
  id: `seed-${post.slug}`,
  slug: post.slug,
  title: post.title,
  excerpt: post.excerpt,
  content: post.content,
  category: post.category,
  read_time: Number.parseInt(post.readTime, 10) || 4,
  published_at: post.publishedAt,
}));

const seedGalleryRecords: GalleryItemRecord[] = seedGalleryItems.map(
  (item, index) => ({
    id: item.id,
    title: item.title,
    service_slug: item.serviceSlug,
    before_image_url: item.beforeImageUrl,
    after_image_url: item.afterImageUrl,
    sort_order: index,
  })
);

const seedFaqRecords: FaqRecord[] = seedFaqs.map((faq) => ({
  id: faq.id,
  question: faq.question,
  answer: faq.answer,
  sort_order: faq.sortOrder,
}));

async function queryWithFallback<T>(
  query: (supabase: SupabaseClient) => PromiseLike<{ data: T | null; error: unknown }>,
  fallback: T
): Promise<T> {
  if (!(await isSupabaseReachable())) return fallback;

  try {
    const supabase = createStaticClient();
    const { data, error } = await query(supabase);
    if (error || data == null) return fallback;
    if (Array.isArray(data) && data.length === 0) return fallback;
    return data;
  } catch {
    return fallback;
  }
}

export const getServices = cache(async (): Promise<ServiceRecord[]> => {
  return queryWithFallback<ServiceRecord[]>(
    (supabase) =>
      supabase
        .from("services")
        .select("*")
        .order("created_at", { ascending: true }),
    seedServiceRecords
  );
});

export const getDentists = cache(async (): Promise<DentistRecord[]> => {
  return queryWithFallback<DentistRecord[]>(
    (supabase) =>
      supabase
        .from("dentists")
        .select("*")
        .order("created_at", { ascending: true }),
    seedDentistRecords
  );
});

export const getBlogPosts = cache(async (): Promise<BlogPostRecord[]> => {
  return queryWithFallback<BlogPostRecord[]>(
    (supabase) =>
      supabase
        .from("blog_posts")
        .select("*")
        .order("published_at", { ascending: false }),
    [...seedBlogRecords].sort(
      (a, b) => Date.parse(b.published_at) - Date.parse(a.published_at)
    )
  );
});

export const getGalleryItems = cache(async (): Promise<GalleryItemRecord[]> => {
  return queryWithFallback<GalleryItemRecord[]>(
    (supabase) =>
      supabase
        .from("gallery_items")
        .select("*")
        .order("sort_order", { ascending: true }),
    seedGalleryRecords
  );
});

export const getApprovedReviews = cache(async (): Promise<ReviewRecord[]> => {
  const fallback = [...seedReviews]
    .filter((review) => review.is_approved)
    .sort(
      (a, b) => Date.parse(b.created_at) - Date.parse(a.created_at)
    )
    .slice(0, 10);

  return queryWithFallback<ReviewRecord[]>(
    (supabase) =>
      supabase
        .from("reviews")
        .select("*")
        .eq("is_approved", true)
        .order("created_at", { ascending: false })
        .limit(10),
    fallback
  );
});

export const getFaqs = cache(async (): Promise<FaqRecord[]> => {
  return queryWithFallback<FaqRecord[]>(
    (supabase) =>
      supabase
        .from("faqs")
        .select("*")
        .order("sort_order", { ascending: true }),
    seedFaqRecords
  );
});

export async function getServiceBySlug(
  slug: string
): Promise<ServiceRecord | undefined> {
  const services = await getServices();
  return services.find((service) => service.slug === slug);
}

export async function getBlogPostBySlug(
  slug: string
): Promise<BlogPostRecord | undefined> {
  const posts = await getBlogPosts();
  return posts.find((post) => post.slug === slug);
}
