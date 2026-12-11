import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { queryOne } from "@/lib/db";
import { getProducts } from "@/lib/data";
import { ensureDbInitialized } from "@/lib/seed";

function toSlug(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category") ?? undefined;
    const search = searchParams.get("search") ?? undefined;
    const products = await getProducts({ categorySlug: category, search });
    return NextResponse.json({ products });
  } catch (error) {
    console.error("GET /api/products error:", error);
    return NextResponse.json(
      { error: "Failed to fetch products." },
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

    const title = String(body.title ?? "").trim();
    const price = Number(body.price);
    const imageUrl = String(body.image_url ?? "").trim();

    if (!title || Number.isNaN(price) || price < 0 || !imageUrl) {
      return NextResponse.json(
        { error: "Title, valid price, and product image are required." },
        { status: 400 }
      );
    }

    const baseSlug = toSlug(String(body.slug || title)) || `product-${Date.now()}`;
    const existingSlug = await queryOne<{ id: number }>(
      `SELECT id FROM products WHERE slug = $1`,
      [baseSlug]
    );
    const finalSlug = existingSlug ? `${baseSlug}-${Date.now()}` : baseSlug;

    const categoryId = body.category_id ? Number(body.category_id) : null;
    const comparePrice =
      body.compare_price !== undefined &&
      body.compare_price !== null &&
      body.compare_price !== ""
        ? Number(body.compare_price)
        : null;

    const created = await queryOne(
      `INSERT INTO products (
        category_id, title, slug, price, compare_price, currency, image_url,
        short_description, description, badge, stock_status, is_featured,
        meta_title, meta_description, meta_keywords
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15)
      RETURNING *`,
      [
        categoryId,
        title,
        finalSlug,
        price,
        comparePrice,
        String(body.currency || "PKR"),
        imageUrl,
        String(body.short_description ?? "").trim(),
        String(body.description ?? "").trim(),
        String(body.badge ?? "").trim(),
        String(body.stock_status || "in_stock"),
        Boolean(body.is_featured),
        String(body.meta_title ?? "").trim() || `${title} | Noor Quran Store`,
        String(body.meta_description ?? "").trim() ||
          String(body.short_description ?? "").trim(),
        String(body.meta_keywords ?? "").trim(),
      ]
    );

    return NextResponse.json({ product: created }, { status: 201 });
  } catch (error) {
    console.error("POST /api/products error:", error);
    return NextResponse.json(
      { error: "Failed to create product." },
      { status: 500 }
    );
  }
}
