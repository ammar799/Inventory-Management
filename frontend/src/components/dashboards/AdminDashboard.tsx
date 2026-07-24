import { Activity, AlertTriangle, Receipt, Wallet, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import StatCard from "../StatCard";
import TiltCard from "../TiltCard";
import type { DashboardSummary, InventoryAlert, Order } from "../../types";
import { formatCurrency } from "../../utils/money";

interface DashboardProps {
  summary: DashboardSummary | null;
  orders: Order[];
  alerts: InventoryAlert[];
  loading: boolean;
}

export default function AdminDashboard({ summary, orders, alerts, loading }: DashboardProps) {
  return (
    <>
      {/* Top Metric Cards */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Total Sales Revenue"
          value={formatCurrency(summary?.totalSales || 0)}
          icon={<Wallet size={16} />}
          change="+12.4%"
          changeType="increase"
          loading={loading}
        />
        <StatCard
          label="Orders Processed"
          value={String(summary?.totalOrders || 0)}
          icon={<Receipt size={16} />}
          tone="success"
          change="+8.2%"
          changeType="increase"
          loading={loading}
        />
        <StatCard
          label="Low Stock Items"
          value={String(summary?.lowStockCount || 0)}
          icon={<AlertTriangle size={16} />}
          tone="warning"
          change="-2"
          changeType="decrease"
          loading={loading}
        />
        <StatCard
          label="Active Terminals"
          value={String(summary?.activeCashiers || 0)}
          icon={<Activity size={16} />}
          change="Online"
          changeType="neutral"
          loading={loading}
        />
      </section>

      {/* Main Grid: Orders & Low Stock */}
      <section className="grid gap-4 lg:grid-cols-[2fr_1fr] mt-2">
        {/* Recent Orders Table */}
        <TiltCard intensity={5} className="h-full">
          <div className="card flex flex-col h-full shadow-sm border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-800">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                Global Transactions
              </h2>
              <Link
                to="/orders"
                className="text-xs font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200 inline-flex items-center gap-1 transition-colors"
              >
                View All <ArrowUpRight size={14} />
              </Link>
            </div>

            <div className="overflow-x-auto flex-1">
              <table className="min-w-full text-sm">
                <thead className="text-left text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
                  <tr>
                    <th className="px-4 py-2 font-medium">Order ID</th>
                    <th className="px-4 py-2 font-medium">Customer</th>
                    <th className="px-4 py-2 font-medium">Payment</th>
                    <th className="px-4 py-2 font-medium text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                  {loading ? (
                    [1, 2, 3, 4, 5].map((i) => (
                      <tr key={i}>
                        <td className="px-4 py-2.5"><div className="h-4 w-16 bg-slate-200 dark:bg-slate-800 rounded animate-pulse"></div></td>
                        <td className="px-4 py-2.5"><div className="h-4 w-24 bg-slate-200 dark:bg-slate-800 rounded animate-pulse"></div></td>
                        <td className="px-4 py-2.5"><div className="h-4 w-16 bg-slate-200 dark:bg-slate-800 rounded animate-pulse"></div></td>
                        <td className="px-4 py-2.5"><div className="h-4 w-16 bg-slate-200 dark:bg-slate-800 rounded animate-pulse ml-auto"></div></td>
                      </tr>
                    ))
                  ) : orders.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="px-4 py-8 text-center text-sm text-slate-500 dark:text-slate-400">
                        No recent sales found
                      </td>
                    </tr>
                  ) : (
                    orders.slice(0, 5).map((order) => (
                      <tr key={order.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                        <td className="px-4 py-2.5 font-mono text-slate-600 dark:text-slate-300">
                          {order.orderNo}
                        </td>
                        <td className="px-4 py-2.5 font-medium text-slate-900 dark:text-slate-100">{order.customer}</td>
                        <td className="px-4 py-2.5 capitalize">
                          <span className="badge badge-slate">
                            {order.paymentMethod}
                          </span>
                        </td>
                        <td className="px-4 py-2.5 text-right font-medium text-slate-900 dark:text-slate-100">
                          {formatCurrency(order.total)}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </TiltCard>

        {/* Low Stock Telemetry Sidebar */}
        <TiltCard intensity={8} className="h-full">
          <div className="card flex flex-col h-full shadow-sm border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-800">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                Reorder Alerts
              </h2>
              <Link
                to="/inventory"
                className="text-xs font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200 transition-colors"
              >
                Inventory
              </Link>
            </div>

            <div className="p-4 space-y-2 flex-1 max-h-[300px] overflow-y-auto">
              {loading ? (
                [1, 2, 3].map((i) => (
                  <div key={i} className="p-3 border border-slate-200 dark:border-slate-800 rounded-md animate-pulse space-y-2">
                    <div className="h-4 w-32 bg-slate-200 dark:bg-slate-800 rounded"></div>
                    <div className="h-3 w-20 bg-slate-200 dark:bg-slate-800 rounded"></div>
                  </div>
                ))
              ) : alerts.length === 0 ? (
                <div className="rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#121214] p-6 text-center text-sm text-slate-500 dark:text-slate-400">
                  All inventory levels healthy
                </div>
              ) : (
                alerts.map((alert) => (
                  <div
                    key={alert.id}
                    className="rounded-md border border-slate-200 dark:border-slate-800 p-3 space-y-1 hover:border-slate-300 dark:hover:border-slate-700 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="font-medium text-sm text-slate-900 dark:text-slate-100 truncate pr-2">
                        {alert.name}
                      </h3>
                      <span className="badge badge-amber shrink-0">
                        {alert.stock} left
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      SKU: {alert.sku} • Reorder at {alert.reorderPoint}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        </TiltCard>
      </section>
    </>
  );
}
