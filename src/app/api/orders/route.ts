import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { query, queryOne } from "@/lib/db";
import { ensureDbInitialized } from "@/lib/seed";

export async function GET() {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await ensureDbInitialized();
    const orders = await query(
      `SELECT * FROM product_orders ORDER BY created_at DESC LIMIT 50`
    );
    return NextResponse.json({ orders });
  } catch (error) {
    console.error("GET /api/orders error:", error);
    return NextResponse.json(
      { error: "Failed to fetch orders." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    await ensureDbInitialized();
    const body = await request.json();

    const customerName = String(body.customer_name ?? "").trim();
    const email = String(body.email ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const shippingAddress = String(body.shipping_address ?? "").trim();
    const cityCountry = String(body.city_country ?? "").trim();
    const items = Array.isArray(body.items) ? body.items : [];
    const totalAmount = Number(body.total_amount ?? 0);

    if (
      !customerName ||
      !email ||
      !phone ||
      !shippingAddress ||
      !cityCountry ||
      items.length === 0
    ) {
      return NextResponse.json(
        { error: "Please provide customer details and at least one book." },
        { status: 400 }
      );
    }

    const order = await queryOne(
      `INSERT INTO product_orders (
        customer_name, email, phone, shipping_address, city_country,
        items_json, total_amount
      ) VALUES ($1,$2,$3,$4,$5,$6,$7)
      RETURNING *`,
      [
        customerName,
        email,
        phone,
        shippingAddress,
        cityCountry,
        JSON.stringify(items),
        totalAmount,
      ]
    );

    return NextResponse.json({ order }, { status: 201 });
  } catch (error) {
    console.error("POST /api/orders error:", error);
    const msg =
      error instanceof Error && error.message.includes("DATABASE_URL")
        ? "Database is not configured. Please contact the site administrator."
        : "Failed to place order. Please try again.";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
