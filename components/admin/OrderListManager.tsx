"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import DeleteOrderButton from "@/components/admin/DeleteOrderButton";
import ImportExportToolbar from "@/components/admin/ImportExportToolbar";
import OrderStatusBadge from "@/components/admin/OrderStatusBadge";
import { formatPrice } from "@/lib/format";
import { formatOrderDate } from "@/lib/order-utils";
import type { Order } from "@/lib/types";

export default function OrderListManager({ orders }: { orders: Order[] }) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const allSelected = orders.length > 0 && selectedIds.length === orders.length;
  const someSelected = selectedIds.length > 0 && !allSelected;
  const selectedSet = useMemo(() => new Set(selectedIds), [selectedIds]);

  const toggleAll = () => {
    setSelectedIds(allSelected ? [] : orders.map((order) => order.id));
  };

  const toggleOne = (id: string) => {
    setSelectedIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    );
  };

  return (
    <div className="space-y-4">
      <ImportExportToolbar entity="orders" selectedIds={selectedIds} />

      {selectedIds.length > 0 && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          {selectedIds.length} order{selectedIds.length === 1 ? "" : "s"} selected for export.
        </div>
      )}

      <div className="overflow-x-auto rounded-xl bg-white shadow">
        <table className="w-full min-w-[900px] text-sm">
          <thead className="border-b border-gray-200 bg-gray-50">
            <tr>
              <th className="w-12 px-4 py-3">
                <input
                  type="checkbox"
                  checked={allSelected}
                  ref={(input) => {
                    if (input) input.indeterminate = someSelected;
                  }}
                  onChange={toggleAll}
                  aria-label="Select all orders"
                  className="h-4 w-4 rounded border-gray-300 text-amber-500 focus:ring-amber-500"
                />
              </th>
              <th className="px-4 py-3 text-left font-medium text-gray-600">Order</th>
              <th className="px-4 py-3 text-left font-medium text-gray-600">Customer</th>
              <th className="px-4 py-3 text-left font-medium text-gray-600">Items</th>
              <th className="px-4 py-3 text-left font-medium text-gray-600">Total</th>
              <th className="px-4 py-3 text-left font-medium text-gray-600">Status</th>
              <th className="px-4 py-3 text-right font-medium text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {orders.map((order) => {
              const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0);
              const isSelected = selectedSet.has(order.id);

              return (
                <tr
                  key={order.id}
                  className={isSelected ? "bg-amber-50/70 hover:bg-amber-50" : "hover:bg-gray-50"}
                >
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => toggleOne(order.id)}
                      aria-label={`Select order #${order.orderNumber}`}
                      className="h-4 w-4 rounded border-gray-300 text-amber-500 focus:ring-amber-500"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-semibold text-gray-900">#{order.orderNumber}</p>
                    <p className="mt-0.5 text-xs text-gray-500">{formatOrderDate(order.createdAt)}</p>
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-gray-900">{order.shippingAddress.name}</p>
                    <p className="mt-0.5 text-xs text-gray-500">{order.shippingAddress.phone}</p>
                    <p className="text-xs text-gray-500">
                      {order.shippingAddress.city}, {order.shippingAddress.state}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    {itemCount} item{itemCount !== 1 ? "s" : ""}
                  </td>
                  <td className="px-4 py-3 font-semibold text-[#1a2744]">
                    {formatPrice(order.total)}
                  </td>
                  <td className="px-4 py-3">
                    <OrderStatusBadge status={order.status} />
                  </td>
                  <td className="space-x-3 whitespace-nowrap px-4 py-3 text-right">
                    <Link
                      href={`/admin/orders/${order.id}`}
                      className="font-medium text-amber-600 hover:text-amber-800"
                    >
                      View
                    </Link>
                    <DeleteOrderButton id={order.id} orderNumber={order.orderNumber} />
                  </td>
                </tr>
              );
            })}
            {orders.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-12 text-center text-gray-500">
                  No orders yet. Orders will appear here when customers place them.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
