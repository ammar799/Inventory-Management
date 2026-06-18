import { useEffect, useState } from "react";
import { inventoryApi, productApi } from "../api/client";
import type { InventoryAlert, Product } from "../types";

export default function InventoryPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [alerts, setAlerts] = useState<InventoryAlert[]>([]);

  useEffect(() => {
    const load = async () => {
      const [p, a] = await Promise.all([
        productApi.getAll(),
        inventoryApi.getAlerts(),
      ]);
      setProducts(p);
      setAlerts(a);
    };
    load();
  }, []);

  return (
    <div className="space-y-6">
      <section>
        <h1 className="text-2xl font-bold">Inventory</h1>
        <p className="mt-1 text-sm text-slate-500">
          Real-time stock visibility and reorder alerts
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <div className="card p-5">
          <p className="text-sm text-slate-500">Total Products</p>
          <h2 className="mt-2 text-3xl font-bold">{products.length}</h2>
        </div>
        <div className="card p-5">
          <p className="text-sm text-slate-500">Low Stock Items</p>
          <h2 className="mt-2 text-3xl font-bold">{alerts.length}</h2>
        </div>
        <div className="card p-5">
          <p className="text-sm text-slate-500">Healthy Stock</p>
          <h2 className="mt-2 text-3xl font-bold">
            {products.length - alerts.length}
          </h2>
        </div>
      </section>

      <section className="card p-5">
        <h2 className="text-lg font-bold">Stock Table</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="text-left text-slate-500">
              <tr>
                <th className="pb-3">SKU</th>
                <th className="pb-3">Product</th>
                <th className="pb-3">Category</th>
                <th className="pb-3">Stock</th>
                <th className="pb-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {products.map((item) => (
                <tr key={item.id} className="border-t border-slate-200">
                  <td className="py-3">{item.variants?.[0]?.sku || "N/A"}</td>
                  <td className="py-3 font-medium">{item.name}</td>
                  <td className="py-3">{item.category}</td>
                  <td className="py-3">{item.stock}</td>
                  <td className="py-3">
                    <span
                      className={`badge ${
                        item.stock <= 10
                          ? "bg-amber-100 text-amber-700"
                          : "bg-emerald-100 text-emerald-700"
                      }`}
                    >
                      {item.stock <= 10 ? "Low" : "Healthy"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
