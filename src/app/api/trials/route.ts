import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { query, queryOne } from "@/lib/db";
import { ensureDbInitialized } from "@/lib/seed";

export async function GET() {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await ensureDbInitialized();
    const trials = await query(
      `SELECT * FROM trial_bookings ORDER BY created_at DESC LIMIT 50`
    );
    return NextResponse.json({ trials });
  } catch (error) {
    console.error("GET /api/trials error:", error);
    return NextResponse.json(
      { error: "Failed to fetch trial bookings." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    await ensureDbInitialized();
    const body = await request.json();

    const parentName = String(body.parent_name ?? "").trim();
    const studentName = String(body.student_name ?? "").trim();
    const studentAge = String(body.student_age ?? "").trim();
    const course = String(body.course ?? "").trim();
    const email = String(body.email ?? "").trim();
    const whatsapp = String(body.whatsapp ?? "").trim();
    const timezone = String(body.timezone ?? "").trim();

    if (
      !parentName ||
      !studentName ||
      !studentAge ||
      !course ||
      !email ||
      !whatsapp ||
      !timezone
    ) {
      return NextResponse.json(
        { error: "Please complete all required trial registration fields." },
        { status: 400 }
      );
    }

    const trial = await queryOne(
      `INSERT INTO trial_bookings (
        parent_name, student_name, student_age, course, email, whatsapp,
        timezone, preferred_tutor, notes
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
      RETURNING *`,
      [
        parentName,
        studentName,
        studentAge,
        course,
        email,
        whatsapp,
        timezone,
        String(body.preferred_tutor || "Any"),
        String(body.notes ?? "").trim(),
      ]
    );

    return NextResponse.json({ trial }, { status: 201 });
  } catch (error) {
    console.error("POST /api/trials error:", error);
    const msg =
      error instanceof Error && error.message.includes("DATABASE_URL")
        ? "Database is not configured. Please contact the site administrator."
        : "Could not submit trial booking. Please try again.";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
