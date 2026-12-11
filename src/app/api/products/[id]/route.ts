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

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await ensureDbInitialized();
    const { id } = await context.params;
    const product = await queryOne(
      `SELECT p.*, c.name AS category_name, c.slug AS category_slug
       FROM products p
       LEFT JOIN categories c ON c.id = p.category_id
       WHERE p.id = $1`,
      [Number(id)]
    );
    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }
    return NextResponse.json({ product });
  } catch (error) {
    console.error("GET /api/products/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to fetch product." },
      { status: 500 }
    );
  }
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
    const productId = Number(id);
    const body = await request.json();

    const title = String(body.title ?? "").trim();
    const price = Number(body.price);
    const imageUrl = String(body.image_url ?? "").trim();

    if (!title || Number.isNaN(price) || price < 0 || !imageUrl) {
      return NextResponse.json(
        { error: "Title, valid price, and product image are required." },
        { status: 400 }
      );
    }

    const baseSlug = toSlug(String(body.slug || title)) || `product-${productId}`;
    const conflict = await queryOne<{ id: number }>(
      `SELECT id FROM products WHERE slug = $1 AND id <> $2`,
      [baseSlug, productId]
    );
    const finalSlug = conflict ? `${baseSlug}-${productId}` : baseSlug;

    const categoryId = body.category_id ? Number(body.category_id) : null;
    const comparePrice =
      body.compare_price !== undefined &&
      body.compare_price !== null &&
      body.compare_price !== ""
        ? Number(body.compare_price)
        : null;

    const updated = await queryOne(
      `UPDATE products SET
        category_id = $1,
        title = $2,
        slug = $3,
        price = $4,
        compare_price = $5,
        image_url = $6,
        short_description = $7,
        description = $8,
        badge = $9,
        stock_status = $10,
        is_featured = $11,
        meta_title = $12,
        meta_description = $13,
        meta_keywords = $14,
        updated_at = NOW()
       WHERE id = $15
       RETURNING *`,
      [
        categoryId,
        title,
        finalSlug,
        price,
        comparePrice,
        imageUrl,
        String(body.short_description ?? "").trim(),
        String(body.description ?? "").trim(),
        String(body.badge ?? "").trim(),
        String(body.stock_status || "in_stock"),
        Boolean(body.is_featured),
        String(body.meta_title ?? "").trim(),
        String(body.meta_description ?? "").trim(),
        String(body.meta_keywords ?? "").trim(),
        productId,
      ]
    );

    if (!updated) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json({ product: updated });
  } catch (error) {
    console.error("PUT /api/products/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to update product." },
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
      `DELETE FROM products WHERE id = $1 RETURNING id`,
      [Number(id)]
    );

    if (deleted.length === 0) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("DELETE /api/products/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to delete product." },
      { status: 500 }
    );
  }
}
