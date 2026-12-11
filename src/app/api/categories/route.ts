import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { queryOne } from "@/lib/db";
import { getCategories } from "@/lib/data";
import { ensureDbInitialized } from "@/lib/seed";

function toSlug(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function GET() {
  try {
    const categories = await getCategories();
    return NextResponse.json({ categories });
  } catch (error) {
    console.error("GET /api/categories error:", error);
    return NextResponse.json(
      { error: "Failed to load categories." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await ensureDbInitialized();
    const body = await request.json();
    const name = String(body.name ?? "").trim();

    if (!name) {
      return NextResponse.json(
        { error: "Category name is required." },
        { status: 400 }
      );
    }

    const baseSlug = toSlug(String(body.slug || name)) || `cat-${Date.now()}`;
    const existing = await queryOne<{ id: number }>(
      `SELECT id FROM categories WHERE slug = $1`,
      [baseSlug]
    );
    const finalSlug = existing ? `${baseSlug}-${Date.now()}` : baseSlug;

    const category = await queryOne(
      `INSERT INTO categories (name, slug, description, image_url, sort_order)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [
        name,
        finalSlug,
        String(body.description ?? "").trim(),
        String(body.image_url ?? "").trim(),
        Number(body.sort_order ?? 0),
      ]
    );

    return NextResponse.json({ category }, { status: 201 });
  } catch (error) {
    console.error("POST /api/categories error:", error);
    return NextResponse.json(
      { error: "Failed to create category." },
      { status: 500 }
    );
  }
}
