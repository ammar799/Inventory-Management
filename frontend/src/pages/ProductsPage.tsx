import { Pencil, Trash2, X } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { productApi } from "../api/client";
import { useAuthStore } from "../store/authStore";
import type { Product } from "../types";
import { formatCurrency } from "../utils/money";

export default function ProductsPage() {
  const user = useAuthStore((s) => s.user);
  const canEdit = user?.role === "manager" || user?.role === "admin";

  const [products, setProducts] = useState<Product[]>([]);
  const [editTarget, setEditTarget] = useState<Product | null>(null);
  const [form, setForm] = useState({
    name: "",
    price: "",
    stock: "",
    taxRate: "",
    discountPercent: "",
  });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });

  useEffect(() => {
    productApi.getAll().then(setProducts);
  }, []);

  const openEdit = (product: Product) => {
    setEditTarget(product);
    setForm({
      name: product.name,
      price: String(product.price),
      stock: String(product.stock),
      taxRate: String(product.taxRate),
      discountPercent: String(product.discountPercent || 0),
    });
    setMessage({ text: "", type: "" });
  };

  const closeEdit = () => {
    setEditTarget(null);
    setMessage({ text: "", type: "" });
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editTarget) return;
    setSaving(true);
    try {
      const updated = await productApi.update(editTarget.id, {
        name: form.name,
        basePrice: Number(form.price),
        stock: Number(form.stock),
        taxRate: Number(form.taxRate),
        discountPercent: Number(form.discountPercent),
      });
      console.log("UPDATED:", updated);
      console.log("UPDATED ID:", updated.id);
      console.log("UPDATED _ID:", (updated as any)._id);
      //

      setProducts((prev) =>
        prev.map((p) =>
          p.id === (updated as any)._id ||
          (p as any)._id === (updated as any)._id
            ? {
                ...p,
                ...updated,
                id: (updated as any)._id,
              }
            : p,
        ),
      );

      setMessage({ text: "Product updated successfully.", type: "success" });
      setTimeout(closeEdit, 1200);
    } catch {
      setMessage({
        text: "Update failed. Check your connection or permissions.",
        type: "error",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Delete "${name}"? This cannot be undone.`)) return;
    try {
      await productApi.delete(id);
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } catch {
      alert(
        "Delete failed. You may not have permission or the server is unavailable.",
      );
    }
  };

  return (
    <div className="space-y-6">
      

      {/* add product button only for manager and admin */}
      <section className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Products</h1>
          <p className="mt-1 text-sm text-slate-500">
            Catalog management — view, edit, and remove products
          </p>
        </div>

        {canEdit && (
          <Link to="/products/add" className="btn-primary">
            Add Product
          </Link>
        )}
      </section>


      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {products.map((product) => (
          <div key={product.id} className="card p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {product.sku}
                </p>
                <h2 className="mt-1 text-lg font-bold">{product.name}</h2>
                <p className="text-sm text-slate-500">{product.category}</p>
              </div>
              <span className="badge bg-cyan-100 text-cyan-700">
                {product.taxRate}% GST
              </span>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <span className="text-lg font-bold text-cyan-700">
                {formatCurrency(product.price)}
              </span>
              <span
                className={`badge ${
                  product.stock <= 10
                    ? "bg-amber-100 text-amber-700"
                    : "bg-emerald-100 text-emerald-700"
                }`}
              >
                Stock {product.stock}
              </span>
            </div>

            {canEdit && (
              <div className="mt-4 flex gap-2 border-t border-slate-100 pt-4">
                <button
                  onClick={() => openEdit(product)}
                  className="btn-secondary flex-1"
                >
                  <Pencil size={14} className="mr-2" />
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(product.id, product.name)}
                  className="inline-flex items-center justify-center rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm font-semibold text-rose-600 hover:bg-rose-100 transition"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            )}
          </div>
        ))}
      </section>
      {/* Edit Modal */}
      {editTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="card w-full max-w-md p-6">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold">Edit Product</h2>
              <button onClick={closeEdit}>
                <X size={20} className="text-slate-400" />
              </button>
            </div>

            {message.text && (
              <div
                className={`mb-4 rounded-xl px-4 py-3 text-sm ${
                  message.type === "success"
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-rose-50 text-rose-700"
                }`}
              >
                {message.text}
              </div>
            )}

            <form onSubmit={handleUpdate} className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium">
                  Product Name
                </label>
                <input
                  className="input"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1 block text-sm font-medium">
                    Price (₹)
                  </label>
                  <input
                    className="input"
                    type="number"
                    value={form.price}
                    onChange={(e) =>
                      setForm({ ...form, price: e.target.value })
                    }
                    required
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium">
                    Stock
                  </label>
                  <input
                    className="input"
                    type="number"
                    value={form.stock}
                    onChange={(e) =>
                      setForm({ ...form, stock: e.target.value })
                    }
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1 block text-sm font-medium">
                    Tax Rate (%)
                  </label>
                  <input
                    className="input"
                    type="number"
                    value={form.taxRate}
                    onChange={(e) =>
                      setForm({ ...form, taxRate: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium">
                    Discount (%)
                  </label>
                  <input
                    className="input"
                    type="number"
                    value={form.discountPercent}
                    onChange={(e) =>
                      setForm({ ...form, discountPercent: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  disabled={saving}
                  className="btn-primary flex-1"
                >
                  {saving ? "Saving..." : "Save Changes"}
                </button>
                <button
                  type="button"
                  onClick={closeEdit}
                  className="btn-secondary flex-1"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
