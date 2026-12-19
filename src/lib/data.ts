import { query, queryOne } from "./db";
import { ensureDbInitialized } from "./seed";

export interface CategoryRow {
  id: number;
  name: string;
  slug: string;
  description: string;
  image_url: string;
  sort_order: number;
  product_count?: number;
  created_at: string;
}

export interface ProductRow {
  id: number;
  category_id: number | null;
  category_name?: string | null;
  category_slug?: string | null;
  title: string;
  slug: string;
  price: string;
  compare_price: string | null;
  currency: string;
  image_url: string;
  short_description: string;
  description: string;
  badge: string;
  stock_status: string;
  is_featured: boolean;
  meta_title: string;
  meta_description: string;
  meta_keywords: string;
  created_at: string;
  updated_at: string;
}

export interface SiteSettingsRow {
  id: number;
  academy_name: string;
  tagline: string;
  email: string;
  phone: string;
  whatsapp: string;
  address: string;
  trial_cta_text: string;
  footer_about: string;
  updated_at: string;
}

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

const DEFAULT_SETTINGS: SiteSettingsRow = {
  id: 1,
  academy_name: "Noor Quran Academy",
  tagline: "Illuminating Young Hearts with Hifz, Nazra & Ahadis",
  email: "aliyanirfan120@gmail.com",
  phone: "+92 334 1271463",
  whatsapp: "+92 334 1271463",
  address: "Global Online Campus — Pakistan, UK, USA, Canada & Australia",
  trial_cta_text: "Book 3-Day Free Trial",
  footer_about:
    "Noor Quran Academy provides structured one-on-one online Hifz-ul-Quran, Nazra Quran, Noorani Qaida, and Ahadis classes for children worldwide, alongside an authentic bookstore of Quran Pak and Hadith volumes.",
  updated_at: new Date().toISOString(),
};

export async function getSiteSettings(): Promise<SiteSettingsRow> {
  try {
    await ensureDbInitialized();
    const row = await queryOne<SiteSettingsRow>(
      `SELECT * FROM site_settings WHERE id = 1`
    );
    return row ?? DEFAULT_SETTINGS;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export async function getCategories(): Promise<CategoryRow[]> {
  try {
    await ensureDbInitialized();
    return query<CategoryRow>(
      `SELECT c.*, COUNT(p.id)::int AS product_count
       FROM categories c
       LEFT JOIN products p ON p.category_id = c.id
       GROUP BY c.id
       ORDER BY c.sort_order ASC, c.id ASC`
    );
  } catch {
    return [];
  }
}

export async function getProducts(options?: {
  categorySlug?: string;
  search?: string;
  featuredOnly?: boolean;
}): Promise<ProductRow[]> {
  try {
    await ensureDbInitialized();

    const clauses: string[] = [];
    const params: unknown[] = [];

    if (options?.categorySlug && options.categorySlug !== "all") {
      params.push(options.categorySlug);
      clauses.push(`c.slug = $${params.length}`);
    }

    if (options?.featuredOnly) {
      clauses.push(`p.is_featured = TRUE`);
    }

    if (options?.search && options.search.trim()) {
      params.push(`%${options.search.trim()}%`);
      clauses.push(
        `(p.title ILIKE $${params.length} OR p.short_description ILIKE $${params.length} OR p.description ILIKE $${params.length})`
      );
    }

    const whereSql = clauses.length > 0 ? `WHERE ${clauses.join(" AND ")}` : "";

    return query<ProductRow>(
      `SELECT p.*, c.name AS category_name, c.slug AS category_slug
       FROM products p
       LEFT JOIN categories c ON c.id = p.category_id
       ${whereSql}
       ORDER BY p.is_featured DESC, p.created_at DESC, p.id DESC`,
      params
    );
  } catch {
    return [];
  }
}

export async function getProductBySlug(
  slug: string
): Promise<ProductRow | null> {
  try {
    await ensureDbInitialized();
    return queryOne<ProductRow>(
      `SELECT p.*, c.name AS category_name, c.slug AS category_slug
       FROM products p
       LEFT JOIN categories c ON c.id = p.category_id
       WHERE p.slug = $1`,
      [slug]
    );
  } catch {
    return null;
  }
}

export async function getAllPageSeo(): Promise<PageSeoRow[]> {
  try {
    await ensureDbInitialized();
    return query<PageSeoRow>(`SELECT * FROM page_seo ORDER BY id ASC`);
  } catch {
    return [];
  }
}
