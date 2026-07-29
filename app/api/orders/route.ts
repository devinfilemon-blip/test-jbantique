import { NextResponse } from "next/server";
import { validateOrderInput } from "@/lib/admin-order";
import { createOrder } from "@/lib/orders";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const error = validateOrderInput(body);
    if (error) {
      return NextResponse.json({ error }, { status: 400 });
    }

    const order = await createOrder({
      items: body.items,
      subtotal: body.subtotal,
      shipping: body.shipping,
      total: body.total,
      shippingAddress: body.shippingAddress,
    });

    return NextResponse.json(order, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to place order" }, { status: 500 });
  }
}
