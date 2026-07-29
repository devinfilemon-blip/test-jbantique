import { NextResponse } from "next/server";
import { productsToCsv, productsToJson } from "@/lib/admin-import-export";
import { isAuthenticated } from "@/lib/auth";
import { getProducts } from "@/lib/products";

export async function GET(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const format = searchParams.get("format") ?? "json";
  const idsParam = searchParams.get("ids");
  const selectedIds = idsParam?.split(",").filter(Boolean) ?? [];

  let products = await getProducts();
  if (selectedIds.length > 0) {
    const idSet = new Set(selectedIds);
    products = products.filter((product) => idSet.has(product.id));
  }

  if (format === "csv") {
    return new NextResponse(productsToCsv(products), {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="products-${new Date().toISOString().slice(0, 10)}.csv"`,
      },
    });
  }

  return new NextResponse(productsToJson(products), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": `attachment; filename="products-${new Date().toISOString().slice(0, 10)}.json"`,
    },
  });
}
