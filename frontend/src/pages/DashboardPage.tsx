import { Activity, AlertTriangle, Receipt, Wallet } from "lucide-react";
import { useEffect, useState } from "react";
import { dashboardApi, inventoryApi, orderApi } from "../api/client";
import StatCard from "../components/StatCard";
import type { DashboardSummary, InventoryAlert, Order } from "../types";
import { formatCurrency } from "../utils/money";

export default function DashboardPage() {
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [alerts, setAlerts] = useState<InventoryAlert[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const summaryRes = await dashboardApi.getSummary();
        console.log("SUMMARY RESPONSE:", summaryRes);
        setSummary(summaryRes);
      } catch {
        setError("Dashboard summary not available yet.");
        setSummary({
          totalSales: 0,
          totalOrders: 0,
          lowStockCount: 0,
          activeCashiers: 0,
        });
      }

      try {
        const orderRes = await orderApi.getAll();
        setOrders(orderRes);
      } catch {
        setOrders([]);
      }

      try {
        const alertRes = await inventoryApi.getAlerts();
        setAlerts(alertRes);
      } catch {
        setAlerts([]);
      }
    };
    load();
  }, []);

  


  if (!summary)
    return <div className="text-sm text-slate-500">Loading dashboard...</div>;
console.log("SUMMARY:", summary);
console.log("TOTAL SALES TYPE:", typeof summary.totalSales);
console.log("TOTAL SALES VALUE:", summary.totalSales);
  return (
    <div className="space-y-6">
      <section>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="mt-1 text-sm text-slate-500">
          Live retail overview across sales, orders, and inventory
        </p>
      </section>

      {error && (
        <div className="rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-700">
          ⚠️ {error} Some backend routes may not be ready yet.
        </div>
      )}

      <section className="grid gap-4 lg:grid-cols-4">
        <StatCard
          label="Total Sales"
          value={formatCurrency(summary.totalSales)}
          icon={<Wallet />}
        />
        <StatCard
          label="Orders Today"
          value={String(summary.totalOrders)}
          icon={<Receipt />}
          tone="success"
        />
        <StatCard
          label="Low Stock Alerts"
          value={String(summary.lowStockCount)}
          icon={<AlertTriangle />}
          tone="warning"
        />
        <StatCard
          label="Active Cashiers"
          value={String(summary.activeCashiers)}
          icon={<Activity />}
        />
      </section>

      <section className="grid gap-6 xl:grid-cols-[2fr_1fr]">
        <div className="card p-5">
          <h2 className="text-lg font-bold">Recent Orders</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="text-left text-slate-500">
                <tr>
                  <th className="pb-3">Order</th>
                  <th className="pb-3">Customer</th>
                  <th className="pb-3">Payment</th>
                  <th className="pb-3">Total</th>
                </tr>
              </thead>
              <tbody>
                {orders.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-6 text-center text-slate-400">
                      No orders yet
                    </td>
                  </tr>
                ) : (
                  orders.map((order) => (
                    <tr key={order.id} className="border-t border-slate-200">
                      <td className="py-3 font-medium">{order.orderNo}</td>
                      <td className="py-3">{order.customer}</td>
                      <td className="py-3 capitalize">{order.paymentMethod}</td>
                      <td className="py-3">{formatCurrency(order.total)}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card p-5">
          <h2 className="text-lg font-bold">Low Stock</h2>
          <div className="mt-4 space-y-3">
            {alerts.length === 0 ? (
              <p className="text-sm text-slate-400">No alerts at this time</p>
            ) : (
              alerts.map((alert) => (
                <div key={alert.id} className="rounded-2xl bg-amber-50 p-4">
                  <h3 className="font-semibold text-amber-900">{alert.name}</h3>
                  <p className="mt-1 text-sm text-amber-700">
                    Stock {alert.stock} · Reorder point {alert.reorderPoint}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
