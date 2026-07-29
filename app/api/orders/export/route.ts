import { NextResponse } from "next/server";
import { ordersToCsv, ordersToJson } from "@/lib/admin-import-export";
import { isAuthenticated } from "@/lib/auth";
import { getOrders } from "@/lib/orders";

export async function GET(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const format = searchParams.get("format") ?? "json";
  const idsParam = searchParams.get("ids");
  const selectedIds = idsParam?.split(",").filter(Boolean) ?? [];

  let orders = await getOrders();
  if (selectedIds.length > 0) {
    const idSet = new Set(selectedIds);
    orders = orders.filter((order) => idSet.has(order.id));
  }

  if (format === "csv") {
    return new NextResponse(ordersToCsv(orders), {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="orders-${new Date().toISOString().slice(0, 10)}.csv"`,
      },
    });
  }

  return new NextResponse(ordersToJson(orders), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": `attachment; filename="orders-${new Date().toISOString().slice(0, 10)}.json"`,
    },
  });
}
