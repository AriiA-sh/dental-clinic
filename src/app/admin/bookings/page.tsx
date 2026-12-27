import { createClient } from "@/lib/supabase/server";
import BookingsTable from "@/components/admin/BookingsTable";

export default async function AdminBookingsPage() {
  const supabase = await createClient();

  const { data: bookings } = await supabase
    .from("bookings")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div className="p-6 md:p-10">
      <h1 className="mb-6 text-2xl font-bold text-brand-navy-900">
        Appointment requests
      </h1>
      <BookingsTable initialBookings={bookings ?? []} />
    </div>
  );
}