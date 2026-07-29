import { NextResponse } from "next/server";
import {
  csvRowToProductInput,
  normalizeImportedProducts,
} from "@/lib/admin-import-export";
import { isAuthenticated } from "@/lib/auth";
import { parseCsv } from "@/lib/csv";
import { importProducts } from "@/lib/products";

export async function POST(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as {
    format?: "json" | "csv";
    data?: unknown;
    content?: string;
  };

  let items = [];

  if (body.format === "csv") {
    if (!body.content?.trim()) {
      return NextResponse.json({ error: "CSV content is required" }, { status: 400 });
    }
    items = parseCsv(body.content).map(csvRowToProductInput);
  } else {
    items = normalizeImportedProducts(body.data);
  }

  if (items.length === 0) {
    return NextResponse.json({ error: "No products found in import file" }, { status: 400 });
  }

  const result = await importProducts(items);
  return NextResponse.json({
    success: true,
    total: items.length,
    ...result,
  });
}
