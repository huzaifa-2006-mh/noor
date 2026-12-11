import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { query, queryOne } from "@/lib/db";
import { ensureDbInitialized } from "@/lib/seed";

function toSlug(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await ensureDbInitialized();
    const { id } = await context.params;
    const categoryId = Number(id);
    const body = await request.json();
    const name = String(body.name ?? "").trim();

    if (!name) {
      return NextResponse.json(
        { error: "Category name is required." },
        { status: 400 }
      );
    }

    const baseSlug = toSlug(String(body.slug || name)) || `cat-${categoryId}`;
    const conflict = await queryOne<{ id: number }>(
      `SELECT id FROM categories WHERE slug = $1 AND id <> $2`,
      [baseSlug, categoryId]
    );
    const finalSlug = conflict ? `${baseSlug}-${categoryId}` : baseSlug;

    const updated = await queryOne(
      `UPDATE categories
       SET name = $1, slug = $2, description = $3, image_url = $4, sort_order = $5
       WHERE id = $6
       RETURNING *`,
      [
        name,
        finalSlug,
        String(body.description ?? "").trim(),
        String(body.image_url ?? "").trim(),
        Number(body.sort_order ?? 0),
        categoryId,
      ]
    );

    if (!updated) {
      return NextResponse.json({ error: "Category not found" }, { status: 404 });
    }

    return NextResponse.json({ category: updated });
  } catch (error) {
    console.error("PUT /api/categories/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to update category." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await ensureDbInitialized();
    const { id } = await context.params;
    const deleted = await query(
      `DELETE FROM categories WHERE id = $1 RETURNING id`,
      [Number(id)]
    );

    if (deleted.length === 0) {
      return NextResponse.json({ error: "Category not found" }, { status: 404 });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("DELETE /api/categories/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to delete category." },
      { status: 500 }
    );
  }
}
