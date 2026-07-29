import { redirect } from "next/navigation";
import AdminPageMeta from "@/components/admin/AdminPageMeta";
import OrderListManager from "@/components/admin/OrderListManager";
import { isAuthenticated } from "@/lib/auth";
import { getOrders } from "@/lib/orders";
import type { OrderStatus } from "@/lib/types";

function countByStatus(orders: { status: OrderStatus }[], status: OrderStatus) {
  return orders.filter((o) => o.status === status).length;
}

export default async function AdminOrdersPage() {
  if (!(await isAuthenticated())) {
    redirect("/admin");
  }

  const orders = await getOrders();

  return (
    <div>
      <AdminPageMeta description={`${orders.length} total orders`} />

      <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        <div className="rounded-xl bg-white p-4 shadow">
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Pending</p>
          <p className="mt-1 text-2xl font-bold text-amber-600">
            {countByStatus(orders, "pending_payment")}
          </p>
        </div>
        <div className="rounded-xl bg-white p-4 shadow">
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Paid</p>
          <p className="mt-1 text-2xl font-bold text-green-600">
            {countByStatus(orders, "paid")}
          </p>
        </div>
        <div className="rounded-xl bg-white p-4 shadow">
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Shipped</p>
          <p className="mt-1 text-2xl font-bold text-blue-600">
            {countByStatus(orders, "shipped")}
          </p>
        </div>
        <div className="rounded-xl bg-white p-4 shadow">
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Cancelled</p>
          <p className="mt-1 text-2xl font-bold text-red-600">
            {countByStatus(orders, "cancelled")}
          </p>
        </div>
      </div>

      <OrderListManager orders={orders} />
    </div>
  );
}
