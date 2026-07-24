import { useEffect, useState } from "react";
import { inventoryApi, productApi } from "../api/client";
import type { InventoryAlert, Product } from "../types";
import { Boxes, AlertTriangle, CheckCircle, Package } from "lucide-react";

export default function InventoryPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [alerts, setAlerts] = useState<InventoryAlert[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const [prods, a] = await Promise.all([
          productApi.getAll(),
          inventoryApi.getAlerts(),
        ]);
        if (Array.isArray(prods)) {
          setProducts(prods);
        } else {
          setProducts((prods as any).products || []);
        }
        setAlerts(a);
      } catch (err) {
        console.error("Failed to load inventory data", err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div className="space-y-4">
      {/* Page Title Header */}
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
        <div>
          <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            Store Inventory
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Real-time stock visibility and reorder point alerts.
          </p>
        </div>
      </section>

      {/* Overview Stat Cards */}
      <section className="grid gap-4 sm:grid-cols-3">
        <div className="card p-4 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              Total SKUs Tracked
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">
              {loading ? "..." : products.length}
            </h2>
          </div>
          <div className="text-slate-600 dark:text-slate-400">
            <Package size={20} />
          </div>
        </div>

        <div className="card p-4 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              Low Stock Alerts
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-amber-600 dark:text-amber-500">
              {loading ? "..." : alerts.length}
            </h2>
          </div>
          <div className="text-amber-600 dark:text-amber-500">
            <AlertTriangle size={20} />
          </div>
        </div>

        <div className="card p-4 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              Healthy Stock
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-emerald-600 dark:text-emerald-500">
              {loading ? "..." : Math.max(0, products.length - alerts.length)}
            </h2>
          </div>
          <div className="text-emerald-600 dark:text-emerald-500">
            <CheckCircle size={20} />
          </div>
        </div>
      </section>

      {/* Stock Status Data Table */}
      <section className="card flex flex-col overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-800">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Stock Level Register</h2>
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Showing all registered items</span>
        </div>

        <div className="overflow-x-auto flex-1">
          <table className="min-w-full text-sm">
            <thead className="text-left text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
              <tr>
                <th className="px-4 py-2 font-medium">SKU Code</th>
                <th className="px-4 py-2 font-medium">Product Name</th>
                <th className="px-4 py-2 font-medium">Category</th>
                <th className="px-4 py-2 font-medium">Stock Quantity</th>
                <th className="px-4 py-2 font-medium">Health Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
              {loading ? (
                [1, 2, 3, 4, 5].map((i) => (
                  <tr key={i}>
                    <td className="px-4 py-2.5"><div className="h-4 w-16 bg-slate-200 dark:bg-slate-800 rounded animate-pulse"></div></td>
                    <td className="px-4 py-2.5"><div className="h-4 w-32 bg-slate-200 dark:bg-slate-800 rounded animate-pulse"></div></td>
                    <td className="px-4 py-2.5"><div className="h-4 w-20 bg-slate-200 dark:bg-slate-800 rounded animate-pulse"></div></td>
                    <td className="px-4 py-2.5"><div className="h-4 w-12 bg-slate-200 dark:bg-slate-800 rounded animate-pulse"></div></td>
                    <td className="px-4 py-2.5"><div className="h-4 w-16 bg-slate-200 dark:bg-slate-800 rounded animate-pulse"></div></td>
                  </tr>
                ))
              ) : products.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-sm text-slate-500 dark:text-slate-400">
                    No inventory records registered
                  </td>
                </tr>
              ) : (
                products.map((item) => {
                  const isLow = item.stock <= 10;
                  return (
                    <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                      <td className="px-4 py-2.5 font-mono text-slate-600 dark:text-slate-400">
                        {item.sku}
                      </td>
                      <td className="px-4 py-2.5 font-medium text-slate-900 dark:text-slate-100">{item.name}</td>
                      <td className="px-4 py-2.5 text-slate-500 dark:text-slate-400">{item.category || "General"}</td>
                      <td className="px-4 py-2.5 font-medium text-slate-900 dark:text-slate-100">{item.stock}</td>
                      <td className="px-4 py-2.5">
                        <span
                          className={`badge ${
                            isLow ? "badge-amber" : "badge-emerald"
                          }`}
                        >
                          {isLow ? "Low Stock" : "Healthy"}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
