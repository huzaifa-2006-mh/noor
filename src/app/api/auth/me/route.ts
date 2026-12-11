import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { queryOne } from "@/lib/db";
import { ensureDbInitialized } from "@/lib/seed";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await ensureDbInitialized();
  const user = await queryOne(
    `SELECT id, username, full_name, email, role, avatar_url, bio, updated_at
     FROM users WHERE id = $1`,
    [session.userId]
  );

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.json({ user });
}
