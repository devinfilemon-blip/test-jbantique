import { NextResponse } from "next/server";
import { getCurrentCustomer } from "@/lib/customer-auth";
import { removeFromWishlist } from "@/lib/wishlists";

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ productId: string }> }
) {
  const customer = await getCurrentCustomer();
  if (!customer) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { productId } = await params;
  await removeFromWishlist(customer.id, productId);
  return NextResponse.json({ success: true });
}
