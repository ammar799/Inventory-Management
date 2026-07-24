import { Activity, AlertTriangle, Receipt, Wallet, ArrowUpRight, TrendingUp, Sparkles, RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { dashboardApi, inventoryApi, orderApi } from "../api/client";
import { useAuthStore } from "../store/authStore";
import type { DashboardSummary, InventoryAlert, Order } from "../types";
import AdminDashboard from "../components/dashboards/AdminDashboard";
import ManagerDashboard from "../components/dashboards/ManagerDashboard";
import CashierDashboard from "../components/dashboards/CashierDashboard";
import { formatCurrency } from "../utils/money";

export default function DashboardPage() {
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [alerts, setAlerts] = useState<InventoryAlert[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const user = useAuthStore((s) => s.user);

  const loadData = async () => {
    setLoading(true);
    setError("");

    const [summaryRes, orderRes, alertRes] = await Promise.allSettled([
      dashboardApi.getSummary(),
      orderApi.getAll(),
      inventoryApi.getAlerts(),
    ]);

    if (summaryRes.status === "fulfilled") {
      setSummary(summaryRes.value);
    } else {
      setError("Backend route not available yet. Showing demo overview.");
      setSummary({
        totalSales: 48920,
        totalOrders: 142,
        lowStockCount: 3,
        activeCashiers: 4,
      });
    }

    if (orderRes.status === "fulfilled") {
      if (Array.isArray(orderRes.value)) {
        setOrders(orderRes.value.slice(0, 5));
      } else {
        setOrders((orderRes.value as any).orders?.slice(0, 5) || []);
      }
    } else {
      setOrders([]);
    }

    if (alertRes.status === "fulfilled") {
      setAlerts(alertRes.value);
    } else {
      setAlerts([]);
    }

    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="space-y-4">
      {/* Dashboard Top Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-6">
        <div>
          <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
            Overview
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Real-time telemetry across revenue and inventory.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={loadData}
            className="btn-secondary"
            disabled={loading}
          >
            <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
            <span>Refresh</span>
          </button>
          <Link to="/pos" className="btn-primary">
            <Sparkles size={14} />
            <span>Open POS</span>
          </Link>
        </div>
      </div>

      {/* Backend Status Alert (if fallback used) */}
      {error && (
        <div className="rounded-md bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50 px-3 py-2 text-sm text-amber-800 dark:text-amber-400 flex items-center justify-between font-medium mb-4">
          <div className="flex items-center gap-2">
            <AlertTriangle size={16} />
            <span>{error}</span>
          </div>
        </div>
      )}

      {/* Dynamic Role-Based Workspace */}
      {user?.role === "admin" && (
        <AdminDashboard summary={summary} orders={orders} alerts={alerts} loading={loading} />
      )}
      {user?.role === "manager" && (
        <ManagerDashboard summary={summary} orders={orders} alerts={alerts} loading={loading} />
      )}
      {user?.role === "cashier" && (
        <CashierDashboard summary={summary} orders={orders} loading={loading} />
      )}
    </div>
  );
}
