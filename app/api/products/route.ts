import { NextResponse } from "next/server";
import { validateProductInput } from "@/lib/admin-product";
import { isAuthenticated } from "@/lib/auth";
import { createProduct, deleteProducts, getProducts } from "@/lib/products";
import type { ProductInput } from "@/lib/types";

export async function GET() {
  const products = await getProducts();
  return NextResponse.json(products);
}

export async function POST(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as ProductInput;
  const validationError = validateProductInput(body);
  if (validationError) {
    return NextResponse.json({ error: validationError }, { status: 400 });
  }

  const product = await createProduct(body);
  return NextResponse.json(product, { status: 201 });
}

export async function DELETE(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as { ids?: string[] };
  const ids = body.ids?.filter((id) => typeof id === "string" && id.length > 0) ?? [];

  if (ids.length === 0) {
    return NextResponse.json({ error: "No products selected" }, { status: 400 });
  }

  const count = await deleteProducts(ids);
  return NextResponse.json({ success: true, count });
}
