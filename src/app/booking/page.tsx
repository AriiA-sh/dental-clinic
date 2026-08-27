import { createClient } from "@/lib/supabase/server";
import BookingForm from "@/components/BookingForm";
import QuickContactLinks from "@/components/QuickContactLinks";

export const metadata = {
  title: "رزرو نوبت | کلینیک دندان‌پزشکی",
};

export default async function BookingPage() {
  const supabase = await createClient();
  const { data: services } = await supabase
    .from("services")
    .select("slug, title")
    .order("created_at", { ascending: true });

  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold text-brand-navy-900">
          رزرو نوبت آنلاین
        </h1>
        <p className="mt-3 text-brand-navy-700">
          در سه قدم ساده نوبت خود را ثبت کنید
        </p>
      </div>

      <div className="flex flex-col gap-6">
        <BookingForm services={services ?? []} />
        <QuickContactLinks />
      </div>
    </div>
  );
}