import { prisma } from "./db";
import type { Order, OrderInput, OrderItem, ShippingAddress } from "./types";
import type { Order as DbOrder, OrderItem as DbOrderItem } from "@/lib/generated/prisma";

function rowToOrder(row: DbOrder & { items: DbOrderItem[] }): Order {
  let shippingAddress: ShippingAddress;
  try {
    shippingAddress = JSON.parse(row.shippingAddress) as ShippingAddress;
  } catch {
    shippingAddress = {
      name: "",
      phone: "",
      address: "",
      state: "",
      city: "",
      postcode: "",
      landmark: "",
    };
  }

  return {
    id: row.id,
    orderNumber: row.orderNumber,
    items: row.items.map((item) => ({
      productId: item.productId,
      name: item.name,
      price: item.price,
      image: item.image,
      quantity: item.quantity,
    })),
    subtotal: row.subtotal,
    shipping: row.shipping,
    total: row.total,
    shippingAddress,
    status: row.status as Order["status"],
    createdAt: row.createdAt.toISOString(),
  };
}

async function nextOrderNumber(): Promise<number> {
  const result = await prisma.order.aggregate({ _max: { orderNumber: true } });
  return (result._max.orderNumber ?? 1000) + 1;
}

export async function getOrders(): Promise<Order[]> {
  const rows = await prisma.order.findMany({
    include: { items: true },
    orderBy: { createdAt: "desc" },
  });
  return rows.map(rowToOrder);
}

export async function getOrderById(id: string): Promise<Order | undefined> {
  const row = await prisma.order.findUnique({
    where: { id },
    include: { items: true },
  });
  return row ? rowToOrder(row) : undefined;
}

export async function createOrder(input: OrderInput): Promise<Order> {
  const orderNumber = await nextOrderNumber();
  const row = await prisma.order.create({
    data: {
      id: crypto.randomUUID(),
      orderNumber,
      subtotal: input.subtotal,
      shipping: input.shipping,
      total: input.total,
      shippingAddress: JSON.stringify(input.shippingAddress),
      status: "pending_payment",
      items: {
        create: input.items.map((item: OrderItem) => ({
          productId: item.productId,
          name: item.name,
          price: item.price,
          image: item.image,
          quantity: item.quantity,
        })),
      },
    },
    include: { items: true },
  });
  return rowToOrder(row);
}

export async function updateOrderStatus(
  id: string,
  status: Order["status"]
): Promise<Order | undefined> {
  try {
    const row = await prisma.order.update({
      where: { id },
      data: { status },
      include: { items: true },
    });
    return rowToOrder(row);
  } catch {
    return undefined;
  }
}

export async function deleteOrder(id: string): Promise<boolean> {
  try {
    await prisma.order.delete({ where: { id } });
    return true;
  } catch {
    return false;
  }
}

export async function importOrder(order: Order): Promise<"created" | "skipped"> {
  const existingById = await prisma.order.findUnique({ where: { id: order.id } });
  if (existingById) return "skipped";

  const existingByNumber = await prisma.order.findUnique({
    where: { orderNumber: order.orderNumber },
  });
  if (existingByNumber) return "skipped";

  await prisma.order.create({
    data: {
      id: order.id,
      orderNumber: order.orderNumber,
      subtotal: order.subtotal,
      shipping: order.shipping,
      total: order.total,
      shippingAddress: JSON.stringify(order.shippingAddress),
      status: order.status,
      createdAt: new Date(order.createdAt),
      items: {
        create: order.items.map((item) => ({
          productId: item.productId,
          name: item.name,
          price: item.price,
          image: item.image,
          quantity: item.quantity,
        })),
      },
    },
  });

  return "created";
}

export async function importOrders(
  orders: Order[]
): Promise<{ created: number; skipped: number; errors: string[] }> {
  let created = 0;
  let skipped = 0;
  const errors: string[] = [];

  for (let index = 0; index < orders.length; index += 1) {
    const order = orders[index];
    const label = order.orderNumber ? `Order #${order.orderNumber}` : `Row ${index + 1}`;

    if (!order.items?.length) {
      errors.push(`${label}: Order must include at least one item`);
      continue;
    }

    if (!order.shippingAddress?.name?.trim()) {
      errors.push(`${label}: Shipping name is required`);
      continue;
    }

    try {
      const result = await importOrder(order);
      if (result === "created") created += 1;
      else skipped += 1;
    } catch {
      errors.push(`${label}: Failed to import order`);
    }
  }

  return { created, skipped, errors };
}
