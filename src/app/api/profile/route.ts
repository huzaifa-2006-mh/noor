import { NextResponse } from "next/server";
import {
  createSessionToken,
  getAdminSession,
  hashPassword,
  sessionCookieOptions,
  verifyPassword,
} from "@/lib/auth";
import { queryOne } from "@/lib/db";
import { getSiteSettings } from "@/lib/data";
import { ensureDbInitialized } from "@/lib/seed";

interface UserRow {
  id: number;
  username: string;
  password_hash: string;
  full_name: string;
  email: string;
  role: string;
  avatar_url: string;
  bio: string;
}

export async function GET() {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await ensureDbInitialized();
    const user = await queryOne<Omit<UserRow, "password_hash">>(
      `SELECT id, username, full_name, email, role, avatar_url, bio
       FROM users WHERE id = $1`,
      [session.userId]
    );
    const settings = await getSiteSettings();

    return NextResponse.json({ user, settings });
  } catch (error) {
    console.error("GET /api/profile error:", error);
    return NextResponse.json(
      { error: "Failed to load profile settings." },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await ensureDbInitialized();
    const body = await request.json();

    const user = await queryOne<UserRow>(
      `SELECT * FROM users WHERE id = $1`,
      [session.userId]
    );
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    let nextPasswordHash = user.password_hash;
    if (body.new_password && String(body.new_password).trim()) {
      const currentPassword = String(body.current_password ?? "");
      const valid = await verifyPassword(currentPassword, user.password_hash);
      if (!valid) {
        return NextResponse.json(
          { error: "Current password is incorrect." },
          { status: 400 }
        );
      }
      nextPasswordHash = await hashPassword(String(body.new_password).trim());
    }

    const nextUsername =
      String(body.username ?? user.username).trim().toLowerCase() ||
      user.username;

    const updatedUser = await queryOne<Omit<UserRow, "password_hash">>(
      `UPDATE users
       SET username = $1,
           password_hash = $2,
           full_name = $3,
           email = $4,
           avatar_url = $5,
           bio = $6,
           updated_at = NOW()
       WHERE id = $7
       RETURNING id, username, full_name, email, role, avatar_url, bio`,
      [
        nextUsername,
        nextPasswordHash,
        String(body.full_name ?? user.full_name).trim(),
        String(body.email ?? user.email).trim(),
        String(body.avatar_url ?? user.avatar_url).trim(),
        String(body.bio ?? user.bio).trim(),
        user.id,
      ]
    );

    let updatedSettings = await getSiteSettings();
    if (body.settings) {
      const s = body.settings;
      const row = await queryOne(
        `UPDATE site_settings
         SET academy_name = $1,
             tagline = $2,
             email = $3,
             phone = $4,
             whatsapp = $5,
             address = $6,
             trial_cta_text = $7,
             footer_about = $8,
             updated_at = NOW()
         WHERE id = 1
         RETURNING *`,
        [
          String(s.academy_name ?? updatedSettings.academy_name).trim(),
          String(s.tagline ?? updatedSettings.tagline).trim(),
          String(s.email ?? updatedSettings.email).trim(),
          String(s.phone ?? updatedSettings.phone).trim(),
          String(s.whatsapp ?? updatedSettings.whatsapp).trim(),
          String(s.address ?? updatedSettings.address).trim(),
          String(s.trial_cta_text ?? updatedSettings.trial_cta_text).trim(),
          String(s.footer_about ?? updatedSettings.footer_about).trim(),
        ]
      );
      if (row) {
        updatedSettings = row as typeof updatedSettings;
      }
    }

    const response = NextResponse.json({
      user: updatedUser,
      settings: updatedSettings,
    });

    if (updatedUser && updatedUser.username !== session.username) {
      const token = createSessionToken({
        userId: updatedUser.id,
        username: updatedUser.username,
        role: updatedUser.role,
      });
      response.cookies.set({
        ...sessionCookieOptions(),
        value: token,
      });
    }

    return response;
  } catch (error) {
    console.error("PUT /api/profile error:", error);
    return NextResponse.json(
      { error: "Failed to save profile settings." },
      { status: 500 }
    );
  }
}
