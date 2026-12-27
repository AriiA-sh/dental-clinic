import { NextResponse } from "next/server";
import { createStaticClient } from "@/lib/supabase/static";
import { isSupabaseReachable } from "@/lib/supabase/status";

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

  const patientName =
    typeof body.patientName === "string" ? body.patientName.trim() : "";
  const treatmentType =
    typeof body.treatmentType === "string" ? body.treatmentType.trim() : "";
  const comment = typeof body.comment === "string" ? body.comment.trim() : "";
  const rating = Number(body.rating);

  if (!patientName || patientName.length > 120) {
    return NextResponse.json(
      { error: "Please enter your name." },
      { status: 400 }
    );
  }

  if (!treatmentType || treatmentType.length > 120) {
    return NextResponse.json(
      { error: "Please choose the treatment you received." },
      { status: 400 }
    );
  }

  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return NextResponse.json(
      { error: "Please choose a rating between 1 and 5 stars." },
      { status: 400 }
    );
  }

  if (comment.length < 3 || comment.length > 2000) {
    return NextResponse.json(
      { error: "Please write a short review (3 to 2000 characters)." },
      { status: 400 }
    );
  }

  if (!(await isSupabaseReachable())) {
    // Portfolio demo mode: nothing is persisted without a database.
    return NextResponse.json({ ok: true, demo: true });
  }

  const supabase = createStaticClient();
  const { error } = await supabase.from("reviews").insert({
    patient_name: patientName,
    treatment_type: treatmentType,
    rating,
    comment,
    is_approved: false,
  });

  if (error) {
    return NextResponse.json(
      { error: "Something went wrong while submitting your review. Please try again." },
      { status: 503 }
    );
  }

  return NextResponse.json({ ok: true, demo: false });
}
