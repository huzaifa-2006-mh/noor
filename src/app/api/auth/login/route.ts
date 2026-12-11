import { NextResponse } from "next/server";
import { queryOne } from "@/lib/db";
import { ensureDbInitialized } from "@/lib/seed";
import {
  createSessionToken,
  sessionCookieOptions,
  verifyPassword,
} from "@/lib/auth";

interface UserRow {
  id: number;
  username: string;
  password_hash: string;
  full_name: string;
  email: string;
  role: string;
}

export async function POST(request: Request) {
  try {
    await ensureDbInitialized();
    const body = await request.json();
    const username = String(body.username ?? "").trim().toLowerCase();
    const password = String(body.password ?? "");

    if (!username || !password) {
      return NextResponse.json(
        { error: "Username and password are required." },
        { status: 400 }
      );
    }

    const user = await queryOne<UserRow>(
      `SELECT id, username, password_hash, full_name, email, role
       FROM users WHERE LOWER(username) = $1`,
      [username]
    );

    if (!user) {
      return NextResponse.json(
        { error: "Invalid username or password." },
        { status: 401 }
      );
    }

    const valid = await verifyPassword(password, user.password_hash);
    if (!valid) {
      return NextResponse.json(
        { error: "Invalid username or password." },
        { status: 401 }
      );
    }

    const token = createSessionToken({
      userId: user.id,
      username: user.username,
      role: user.role,
    });

    const response = NextResponse.json({
      user: {
        id: user.id,
        username: user.username,
        fullName: user.full_name,
        email: user.email,
        role: user.role,
      },
    });
    response.cookies.set({
      ...sessionCookieOptions(),
      value: token,
    });
    return response;
  } catch (error) {
    console.error("Login error:", error);
    const msg =
      error instanceof Error && error.message.includes("DATABASE_URL")
        ? "Database is not configured. Please contact the site administrator."
        : "Unable to sign in right now. Please try again.";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
