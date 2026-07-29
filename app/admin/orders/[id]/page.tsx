import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import AdminPageMeta from "@/components/admin/AdminPageMeta";
import OrderStatusSelect from "@/components/admin/OrderStatusSelect";
import { isAuthenticated } from "@/lib/auth";
import { formatPrice } from "@/lib/format";
import { formatOrderDate } from "@/lib/order-utils";
import { getOrderById } from "@/lib/orders";

export default async function AdminOrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  if (!(await isAuthenticated())) {
    redirect("/admin");
  }

  const { id } = await params;
  const order = await getOrderById(id);

  if (!order) {
    notFound();
  }

  const { shippingAddress: addr } = order;

  return (
    <div>
      <div className="mb-6">
        <Link href="/admin/orders" className="text-sm text-amber-600 hover:text-amber-800">
          &larr; Back to Orders
        </Link>
      </div>

      <AdminPageMeta description={`Order #${order.orderNumber} · Placed on ${formatOrderDate(order.createdAt)}`}>
        <OrderStatusSelect orderId={order.id} currentStatus={order.status} />
      </AdminPageMeta>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow p-5">
            <h2 className="text-lg font-semibold text-[#1a2744] mb-4">Order Items</h2>
            <ul className="divide-y divide-gray-100">
              {order.items.map((item) => (
                <li key={item.productId} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
                  <div className="relative w-14 h-14 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                    {item.image ? (
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    ) : null}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900">{item.name}</p>
                    <p className="text-sm text-gray-500 mt-0.5">
                      {formatPrice(item.price)} &times; {item.quantity}
                    </p>
                  </div>
                  <p className="font-semibold text-[#1a2744]">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-5 pt-4 border-t border-gray-100 space-y-2 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>{formatPrice(order.subtotal)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span>{order.shipping === 0 ? "Free" : formatPrice(order.shipping)}</span>
              </div>
              <div className="flex justify-between font-bold text-[#1a2744] text-base pt-2 border-t border-dashed border-gray-200">
                <span>Total</span>
                <span>{formatPrice(order.total)}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow p-5">
            <h2 className="text-lg font-semibold text-[#1a2744] mb-4">Customer Details</h2>
            <dl className="space-y-3 text-sm">
              <div>
                <dt className="text-gray-500">Name</dt>
                <dd className="font-medium text-gray-900 mt-0.5">{addr.name}</dd>
              </div>
              <div>
                <dt className="text-gray-500">Phone</dt>
                <dd className="font-medium text-gray-900 mt-0.5">{addr.phone}</dd>
              </div>
              <div>
                <dt className="text-gray-500">Address</dt>
                <dd className="font-medium text-gray-900 mt-0.5">{addr.address}</dd>
              </div>
              <div>
                <dt className="text-gray-500">City / State</dt>
                <dd className="font-medium text-gray-900 mt-0.5">
                  {addr.city}, {addr.state}
                </dd>
              </div>
              <div>
                <dt className="text-gray-500">Postcode</dt>
                <dd className="font-medium text-gray-900 mt-0.5">{addr.postcode}</dd>
              </div>
              <div>
                <dt className="text-gray-500">Landmark</dt>
                <dd className="font-medium text-gray-900 mt-0.5">{addr.landmark}</dd>
              </div>
              {addr.notes && (
                <div>
                  <dt className="text-gray-500">Order Notes</dt>
                  <dd className="font-medium text-gray-900 mt-0.5">{addr.notes}</dd>
                </div>
              )}
            </dl>
          </div>

          <div className="bg-white rounded-xl shadow p-5">
            <h2 className="text-lg font-semibold text-[#1a2744] mb-3">Order Info</h2>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-gray-500">Order ID</dt>
                <dd className="font-mono text-xs text-gray-700 break-all text-right">{order.id}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-gray-500">Items</dt>
                <dd className="font-medium text-gray-900">
                  {order.items.reduce((sum, item) => sum + item.quantity, 0)}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-gray-500">Amount</dt>
                <dd className="font-bold text-[#1a2744]">{formatPrice(order.total)}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
