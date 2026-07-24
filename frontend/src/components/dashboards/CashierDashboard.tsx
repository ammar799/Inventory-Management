import { Receipt, Sparkles, TrendingUp, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import StatCard from "../StatCard";
import TiltCard from "../TiltCard";
import type { DashboardSummary, Order } from "../../types";
import { formatCurrency } from "../../utils/money";
import { useAuthStore } from "../../store/authStore";

interface DashboardProps {
  summary: DashboardSummary | null;
  orders: Order[];
  loading: boolean;
}

export default function CashierDashboard({ summary, orders, loading }: DashboardProps) {
  const user = useAuthStore((s) => s.user);

  return (
    <>
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Welcome, {user?.name || "Cashier"}</h2>
      </div>

      <section className="grid gap-6 lg:grid-cols-[1fr_2fr]">
        {/* Quick Launch POS Card */}
        <TiltCard intensity={15} className="h-full">
          <Link
            to="/pos"
            className="flex flex-col items-center justify-center h-full p-8 rounded-2xl border-2 border-dashed border-indigo-200 dark:border-indigo-900 bg-indigo-50/50 dark:bg-indigo-950/20 hover:bg-indigo-50 dark:hover:bg-indigo-900/40 hover:border-indigo-400 dark:hover:border-indigo-500 transition-all group"
          >
            <div className="h-16 w-16 bg-indigo-600 text-white rounded-full flex items-center justify-center shadow-lg shadow-indigo-600/30 group-hover:scale-110 transition-transform duration-300">
              <Sparkles size={28} />
            </div>
            <h3 className="mt-4 text-xl font-bold text-indigo-950 dark:text-indigo-100">Start New Sale</h3>
            <p className="mt-2 text-sm text-indigo-600/80 dark:text-indigo-300/80 text-center">
              Open the POS terminal to process a new transaction.
            </p>
          </Link>
        </TiltCard>

        {/* My Metrics */}
        <div className="flex flex-col gap-4">
          <div className="grid gap-4 sm:grid-cols-2 h-full">
            <StatCard
              label="My Transactions Today"
              value={String(summary?.totalOrders || 0)}
              icon={<Receipt size={16} />}
              tone="success"
              loading={loading}
            />
            <StatCard
              label="My Shift Revenue"
              value={formatCurrency((summary?.totalSales || 0) * 0.4)} // Mocking a portion for this cashier
              icon={<TrendingUp size={16} />}
              tone="default"
              loading={loading}
            />
          </div>

          <TiltCard intensity={3} className="flex-1">
            <div className="card flex flex-col h-full shadow-sm border border-slate-200 dark:border-slate-800 p-5">
              <div className="flex items-center gap-2 mb-4">
                <Clock size={16} className="text-slate-400" />
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">My Recent Activity</h3>
              </div>
              
              <div className="space-y-3">
                {loading ? (
                  <div className="animate-pulse flex gap-2"><div className="h-4 w-full bg-slate-100 dark:bg-slate-800 rounded"></div></div>
                ) : orders.slice(0, 3).map(o => (
                  <div key={o.id} className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-800/30">
                    <div>
                      <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{o.orderNo}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{o.customer}</p>
                    </div>
                    <span className="font-semibold text-slate-900 dark:text-slate-100">{formatCurrency(o.total)}</span>
                  </div>
                ))}
                {orders.length === 0 && !loading && (
                   <p className="text-sm text-slate-500 text-center py-4">No recent activity found.</p>
                )}
              </div>
            </div>
          </TiltCard>
        </div>
      </section>
    </>
  );
}
