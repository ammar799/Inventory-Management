import { Activity, AlertTriangle, Users, Target, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import StatCard from "../StatCard";
import TiltCard from "../TiltCard";
import type { DashboardSummary, InventoryAlert, Order } from "../../types";

interface DashboardProps {
  summary: DashboardSummary | null;
  orders: Order[];
  alerts: InventoryAlert[];
  loading: boolean;
}

export default function ManagerDashboard({ summary, alerts, loading }: DashboardProps) {
  return (
    <>
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">Operations Overview</h2>
        {/* Top Metric Cards */}
        <section className="grid gap-4 sm:grid-cols-3">
          <StatCard
            label="Active Terminals"
            value={String(summary?.activeCashiers || 0)}
            icon={<Activity size={16} />}
            tone="success"
            change="Online"
            changeType="neutral"
            loading={loading}
          />
          <StatCard
            label="Daily Orders Target"
            value={String(summary?.totalOrders || 0) + " / 200"}
            icon={<Target size={16} />}
            tone="default"
            change={`${Math.round(((summary?.totalOrders || 0) / 200) * 100)}%`}
            changeType="increase"
            loading={loading}
          />
          <StatCard
            label="Low Stock Items"
            value={String(summary?.lowStockCount || 0)}
            icon={<AlertTriangle size={16} />}
            tone="warning"
            change="Action needed"
            changeType="neutral"
            loading={loading}
          />
        </section>
      </div>

      <section className="grid gap-4 lg:grid-cols-2 mt-2">
        {/* Low Stock Telemetry Sidebar */}
        <TiltCard intensity={5} className="h-full">
          <div className="card flex flex-col h-full shadow-sm border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-800">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                Reorder Alerts
              </h2>
              <Link
                to="/inventory"
                className="text-xs font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200 transition-colors"
              >
                Manage Inventory <ArrowUpRight size={14} className="inline" />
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

        {/* Staff / Active Sessions */}
        <TiltCard intensity={5} className="h-full">
          <div className="card flex flex-col h-full shadow-sm border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-800">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                Active Staff Sessions
              </h2>
              <Users size={16} className="text-slate-400" />
            </div>

            <div className="p-4 flex-1">
              <div className="rounded-md border border-slate-200 dark:border-slate-800 p-4 flex items-center gap-4">
                <div className="h-10 w-10 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                  <Activity size={20} />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{summary?.activeCashiers || 0} Cashiers Online</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Operating across all terminals</p>
                </div>
              </div>
            </div>
          </div>
        </TiltCard>
      </section>
    </>
  );
}
