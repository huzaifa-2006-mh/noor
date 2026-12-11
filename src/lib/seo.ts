import type { Metadata } from "next";
import { queryOne } from "./db";
import { ensureDbInitialized } from "./seed";

export interface PageSeoRow {
  id: number;
  page_key: string;
  page_name: string;
  route_path: string;
  meta_title: string;
  meta_description: string;
  meta_keywords: string;
  og_title: string;
  og_description: string;
  canonical_url: string;
  robots_index: boolean;
  updated_at: string;
}

export async function getPageMetadata(
  pageKey: string,
  fallback: { title: string; description: string }
): Promise<Metadata> {
  try {
    await ensureDbInitialized();
    const row = await queryOne<PageSeoRow>(
      `SELECT * FROM page_seo WHERE page_key = $1`,
      [pageKey]
    );
    if (!row) {
      return {
        title: fallback.title,
        description: fallback.description,
      };
    }

    return {
      title: row.meta_title || fallback.title,
      description: row.meta_description || fallback.description,
      keywords: row.meta_keywords
        ? row.meta_keywords.split(",").map((k) => k.trim()).filter(Boolean)
        : undefined,
      openGraph: {
        title: row.og_title || row.meta_title || fallback.title,
        description:
          row.og_description || row.meta_description || fallback.description,
        type: "website",
      },
      alternates: row.canonical_url
        ? { canonical: row.canonical_url }
        : undefined,
      robots: {
        index: row.robots_index,
        follow: row.robots_index,
      },
    };
  } catch {
    return {
      title: fallback.title,
      description: fallback.description,
    };
  }
}
