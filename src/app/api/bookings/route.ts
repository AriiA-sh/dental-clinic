import { NextResponse } from "next/server";
import { createStaticClient } from "@/lib/supabase/static";
import { isSupabaseReachable } from "@/lib/supabase/status";
import { getServices } from "@/lib/content";

const PHONE_PATTERN = /^\+?[\d\s-]{8,17}$/;

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { error: "Invalid request." },
      { status: 400 }
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const serviceSlug =
    typeof body.serviceSlug === "string" ? body.serviceSlug.trim() : "";
  const preferredTime =
    typeof body.preferredTime === "string" ? body.preferredTime.trim() : "";

  if (!name || name.length > 120) {
    return NextResponse.json(
      { error: "Please enter your full name." },
      { status: 400 }
    );
  }

  if (!PHONE_PATTERN.test(phone)) {
    return NextResponse.json(
      { error: "Please enter a valid phone number." },
      { status: 400 }
    );
  }

  if (preferredTime.length > 200) {
    return NextResponse.json(
      { error: "Please keep the preferred time under 200 characters." },
      { status: 400 }
    );
  }

  const services = await getServices();
  if (!services.some((service) => service.slug === serviceSlug)) {
    return NextResponse.json(
      { error: "Please choose a service." },
      { status: 400 }
    );
  }

  if (!(await isSupabaseReachable())) {
    // Portfolio demo mode: the built-in sample content is shown without a
    // database, so accept the request without persisting it anywhere.
    return NextResponse.json({ ok: true, demo: true });
  }

  const supabase = createStaticClient();
  const { error } = await supabase.from("bookings").insert({
    name,
    phone,
    service_slug: serviceSlug,
    preferred_time: preferredTime || null,
    status: "pending",
  });

  if (error) {
    return NextResponse.json(
      { error: "We could not save your request right now. Please call the clinic." },
      { status: 503 }
    );
  }

  return NextResponse.json({ ok: true, demo: false });
}
