import Link from "next/link";
import {
  CalendarCheck,
  Stethoscope,
  Users,
  MessageSquare,
  Newspaper,
  HelpCircle,
  Images,
  ArrowRight,
} from "lucide-react";
import { createClient } from "@/lib/supabase/server";

export default async function AdminDashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const [bookings, services, dentists, posts, faqs, reviewsCount, pendingReviews, gallery] =
    await Promise.all([
      supabase.from("bookings").select("id", { count: "exact", head: true }),
      supabase.from("services").select("id", { count: "exact", head: true }),
      supabase.from("dentists").select("id", { count: "exact", head: true }),
      supabase.from("blog_posts").select("id", { count: "exact", head: true }),
      supabase.from("faqs").select("id", { count: "exact", head: true }),
      supabase.from("reviews").select("id", { count: "exact", head: true }),
      supabase
        .from("reviews")
        .select("id", { count: "exact", head: true })
        .eq("is_approved", false),
      supabase.from("gallery_items").select("id", { count: "exact", head: true }),
    ]);

  const pendingCount = await supabase
    .from("bookings")
    .select("id", { count: "exact", head: true })
    .eq("status", "pending");

  const cards = [
    {
      href: "/admin/bookings",
      label: "Appointment requests",
      count: bookings.count ?? 0,
      note: `${pendingCount.count ?? 0} awaiting review`,
      icon: CalendarCheck,
    },
    {
      href: "/admin/reviews",
      label: "Patient reviews",
      count: reviewsCount.count ?? 0,
      note: `${pendingReviews.count ?? 0} awaiting approval`,
      icon: MessageSquare,
    },
    {
      href: "/admin/services",
      label: "Services",
      count: services.count ?? 0,
      icon: Stethoscope,
    },
    {
      href: "/admin/dentists",
      label: "Dentists",
      count: dentists.count ?? 0,
      icon: Users,
    },
    {
      href: "/admin/gallery",
      label: "Smile gallery",
      count: gallery.count ?? 0,
      icon: Images,
    },
    {
      href: "/admin/blog",
      label: "Health blog",
      count: posts.count ?? 0,
      icon: Newspaper,
    },
    {
      href: "/admin/faqs",
      label: "Frequently asked questions",
      count: faqs.count ?? 0,
      icon: HelpCircle,
    },
  ];

  return (
    <div className="p-6 md:p-10">
      <h1 className="mb-2 text-2xl font-bold text-brand-navy-900">Welcome</h1>
      <p className="mb-8 text-brand-navy-700">{user?.email}</p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="group flex flex-col gap-3 rounded-2xl border border-brand-border bg-white p-6 transition hover:border-brand-purple-500 hover:shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div className="flex size-11 items-center justify-center rounded-xl bg-brand-purple-100 text-brand-purple-600">
                <card.icon size={22} />
              </div>
              <ArrowRight
                size={18}
                className="text-brand-navy-400 transition group-hover:translate-x-1 group-hover:text-brand-purple-600"
              />
            </div>
            <div>
              <div className="text-2xl font-bold text-brand-navy-900">
                {card.count}
              </div>
              <div className="text-sm text-brand-navy-700">{card.label}</div>
              {card.note && (
                <div className="mt-1 text-xs font-medium text-amber-600">
                  {card.note}
                </div>
              )}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
