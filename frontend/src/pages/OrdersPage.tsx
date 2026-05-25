import { useEffect, useState } from "react";
import { orderApi } from "../api/client";
import type { Order } from "../types";
import { formatCurrency } from "../utils/money";

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    orderApi.getAll().then(setOrders);
  }, []);

  return (
    <div className="space-y-6">
      <section>
        <h1 className="text-2xl font-bold">Orders</h1>
        <p className="mt-1 text-sm text-slate-500">
          Sales history, payment method tracking, and refund reference
        </p>
      </section>

      <section className="card p-5">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="text-left text-slate-500">
              <tr>
                <th className="pb-3">Order No</th>
                <th className="pb-3">Customer</th>
                <th className="pb-3">Payment</th>
                <th className="pb-3">Status</th>
                <th className="pb-3">Total</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-t border-slate-200">
                  <td className="py-3 font-medium">{order.orderNo}</td>
                  <td className="py-3">{order.customer}</td>
                  <td className="py-3 capitalize">{order.paymentMethod}</td>
                  <td className="py-3">
                    <span className="badge bg-emerald-100 text-emerald-700 capitalize">
                      {order.status}
                    </span>
                  </td>
                  <td className="py-3">{formatCurrency(order.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
