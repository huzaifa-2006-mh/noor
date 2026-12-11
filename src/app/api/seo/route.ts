import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { queryOne } from "@/lib/db";
import { getAllPageSeo } from "@/lib/data";
import { ensureDbInitialized } from "@/lib/seed";

export async function GET() {
  try {
    const pages = await getAllPageSeo();
    return NextResponse.json({ pages });
  } catch (error) {
    console.error("GET /api/seo error:", error);
    return NextResponse.json(
      { error: "Failed to fetch page SEO settings." },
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
    const pageKey = String(body.page_key ?? "").trim();

    if (!pageKey) {
      return NextResponse.json(
        { error: "page_key is required." },
        { status: 400 }
      );
    }

    const updated = await queryOne(
      `UPDATE page_seo
       SET meta_title = $1,
           meta_description = $2,
           meta_keywords = $3,
           og_title = $4,
           og_description = $5,
           canonical_url = $6,
           robots_index = $7,
           updated_at = NOW()
       WHERE page_key = $8
       RETURNING *`,
      [
        String(body.meta_title ?? "").trim(),
        String(body.meta_description ?? "").trim(),
        String(body.meta_keywords ?? "").trim(),
        String(body.og_title ?? "").trim(),
        String(body.og_description ?? "").trim(),
        String(body.canonical_url ?? "").trim(),
        body.robots_index !== false,
        pageKey,
      ]
    );

    if (!updated) {
      return NextResponse.json(
        { error: "Page SEO entry not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ page: updated });
  } catch (error) {
    console.error("PUT /api/seo error:", error);
    return NextResponse.json(
      { error: "Failed to update page SEO." },
      { status: 500 }
    );
  }
}
