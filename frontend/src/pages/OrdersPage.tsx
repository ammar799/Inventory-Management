import { useEffect, useState, useMemo } from "react";
import { orderApi } from "../api/client";
import type { Order } from "../types";
import { formatCurrency } from "../utils/money";
import { Receipt, Search, CreditCard, Banknote, Wallet, ChevronLeft, ChevronRight } from "lucide-react";

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  // Pagination state
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const limit = 15;

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const data = await orderApi.getAll(page, limit);
        if (Array.isArray(data)) {
          setOrders(data);
          setTotalPages(1);
          setTotalItems(data.length);
        } else {
          setOrders(data.orders || []);
          setTotalPages(data.totalPages || 1);
          setTotalItems(data.totalItems || 0);
        }
      } catch (err) {
        console.error("Failed to load orders history", err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [page]);

  const filteredOrders = useMemo(() => {
    if (!searchQuery.trim()) return orders;
    const q = searchQuery.toLowerCase();
    return orders.filter(
      (o) =>
        o.orderNo.toLowerCase().includes(q) ||
        o.customer.toLowerCase().includes(q) ||
        o.paymentMethod.toLowerCase().includes(q)
    );
  }, [orders, searchQuery]);

  const totalRevenue = useMemo(() => {
    return filteredOrders.reduce((sum, o) => sum + (o.total || 0), 0);
  }, [filteredOrders]);

  return (
    <div className="space-y-4">
      {/* Header */}
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            Orders & Sales
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Historical sales transaction ledger and payment reference.
          </p>
        </div>

        <div className="card px-3 py-2 flex items-center gap-2 border-slate-200 dark:border-slate-800">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Filtered Total:</span>
          <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            {formatCurrency(totalRevenue)}
          </span>
        </div>
      </section>

      {/* Search Controls */}
      <section className="card p-3">
        <div className="relative max-w-md">
          <Search size={16} className="absolute left-3 top-2 text-slate-400" />
          <input
            className="input pl-9"
            placeholder="Search by Order ID, customer, or payment method..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </section>

      {/* Orders Table */}
      <section className="card flex flex-col overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-800">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Sales Register</h2>
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
            Showing {filteredOrders.length} transactions
          </span>
        </div>

        <div className="overflow-x-auto flex-1">
          <table className="min-w-full text-sm">
            <thead className="text-left text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
              <tr>
                <th className="px-4 py-2 font-medium">Order Number</th>
                <th className="px-4 py-2 font-medium">Customer</th>
                <th className="px-4 py-2 font-medium">Payment Mode</th>
                <th className="px-4 py-2 font-medium">Status</th>
                <th className="px-4 py-2 font-medium text-right">Order Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
              {loading ? (
                [1, 2, 3, 4, 5, 6].map((i) => (
                  <tr key={i}>
                    <td className="px-4 py-2.5"><div className="h-4 w-20 bg-slate-200 dark:bg-slate-800 rounded animate-pulse"></div></td>
                    <td className="px-4 py-2.5"><div className="h-4 w-28 bg-slate-200 dark:bg-slate-800 rounded animate-pulse"></div></td>
                    <td className="px-4 py-2.5"><div className="h-4 w-16 bg-slate-200 dark:bg-slate-800 rounded animate-pulse"></div></td>
                    <td className="px-4 py-2.5"><div className="h-4 w-16 bg-slate-200 dark:bg-slate-800 rounded animate-pulse"></div></td>
                    <td className="px-4 py-2.5"><div className="h-4 w-16 bg-slate-200 dark:bg-slate-800 rounded animate-pulse ml-auto"></div></td>
                  </tr>
                ))
              ) : filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-sm text-slate-500 dark:text-slate-400">
                    No matching sales records found
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => {
                  const methodIcon =
                    order.paymentMethod === "card"
                      ? CreditCard
                      : order.paymentMethod === "wallet"
                      ? Wallet
                      : Banknote;
                  const MethodIcon = methodIcon;

                  return (
                    <tr key={order.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                      <td className="px-4 py-2.5 font-mono text-slate-600 dark:text-slate-400">
                        {order.orderNo}
                      </td>
                      <td className="px-4 py-2.5 font-medium text-slate-900 dark:text-slate-100">{order.customer}</td>
                      <td className="px-4 py-2.5 capitalize">
                        <span className="badge badge-slate inline-flex items-center gap-1">
                          <MethodIcon size={12} />
                          {order.paymentMethod}
                        </span>
                      </td>
                      <td className="px-4 py-2.5">
                        <span
                          className={`badge ${
                            order.status === "paid" || order.status === undefined
                              ? "badge-emerald"
                              : order.status === "pending"
                              ? "badge-amber"
                              : "badge-rose"
                          }`}
                        >
                          {order.status || "paid"}
                        </span>
                      </td>
                      <td className="px-4 py-2.5 text-right font-medium text-slate-900 dark:text-slate-100">
                        {formatCurrency(order.total)}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <section className="flex items-center justify-between border-t border-slate-200 dark:border-slate-800 pt-4">
          <span className="text-sm text-slate-500 dark:text-slate-400 font-medium">
            Page {page} of {totalPages}
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="btn-secondary"
            >
              <ChevronLeft size={14} />
              <span>Previous</span>
            </button>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="btn-secondary"
            >
              <span>Next</span>
              <ChevronRight size={14} />
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
