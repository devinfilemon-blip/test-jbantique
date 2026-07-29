import { NextResponse } from "next/server";
import {
  csvRowToOrderImport,
  normalizeImportedOrders,
} from "@/lib/admin-import-export";
import { isAuthenticated } from "@/lib/auth";
import { parseCsv } from "@/lib/csv";
import { importOrders } from "@/lib/orders";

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
    items = parseCsv(body.content).map(csvRowToOrderImport);
  } else {
    items = normalizeImportedOrders(body.data);
  }

  if (items.length === 0) {
    return NextResponse.json({ error: "No orders found in import file" }, { status: 400 });
  }

  const result = await importOrders(items);
  return NextResponse.json({
    success: true,
    total: items.length,
    ...result,
  });
}
