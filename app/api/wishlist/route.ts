import { NextResponse } from "next/server";
import { getCurrentCustomer } from "@/lib/customer-auth";
import {
  addToWishlist,
  getWishlistProductIds,
  removeFromWishlist,
} from "@/lib/wishlists";

export async function GET() {
  const customer = await getCurrentCustomer();
  if (!customer) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const productIds = await getWishlistProductIds(customer.id);
  return NextResponse.json({ productIds });
}

export async function POST(request: Request) {
  const customer = await getCurrentCustomer();
  if (!customer) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { productId } = await request.json();
  if (!productId || typeof productId !== "string") {
    return NextResponse.json({ error: "Product ID is required" }, { status: 400 });
  }

  const added = await addToWishlist(customer.id, productId);
  if (!added) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}

export async function DELETE(request: Request) {
  const customer = await getCurrentCustomer();
  if (!customer) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { productId } = await request.json();
  if (!productId || typeof productId !== "string") {
    return NextResponse.json({ error: "Product ID is required" }, { status: 400 });
  }

  await removeFromWishlist(customer.id, productId);
  return NextResponse.json({ success: true });
}
