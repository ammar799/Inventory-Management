import { Pencil, Trash2, X, Plus, Search, Grid, List, Package, AlertCircle, CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { productApi } from "../api/client";
import { useAuthStore } from "../store/authStore";
import type { Product } from "../types";
import { formatCurrency } from "../utils/money";

export default function ProductsPage() {
  const user = useAuthStore((s) => s.user);
  const canEdit = user?.role === "manager" || user?.role === "admin";

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");

  // Server-side pagination states
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const limit = 12;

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

  const loadProducts = async () => {
    setLoading(true);
    try {
      const data = await productApi.getAll(page, limit);
      if (Array.isArray(data)) {
        setProducts(data);
        setTotalPages(1);
        setTotalItems(data.length);
      } else {
        setProducts(data.products || []);
        setTotalPages(data.totalPages || 1);
        setTotalItems(data.totalItems || 0);
      }
    } catch (err) {
      console.error("Failed to fetch products", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, [page]);

  const filteredProducts = useMemo(() => {
    if (!searchQuery.trim()) return products;
    const q = searchQuery.toLowerCase();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.category?.toLowerCase().includes(q)
    );
  }, [products, searchQuery]);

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
        price: Number(form.price),
        stock: Number(form.stock),
        taxRate: Number(form.taxRate),
        discountPercent: Number(form.discountPercent),
      });
      setProducts((prev) =>
        prev.map((p) => (p.id === updated.id ? { ...p, ...updated } : p))
      );
      setMessage({ text: "Product updated successfully.", type: "success" });
      setTimeout(closeEdit, 1000);
    } catch {
      setMessage({
        text: "Update failed. Please check permissions or connection.",
        type: "error",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to delete "${name}"?`)) return;
    try {
      await productApi.delete(id);
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } catch {
      alert("Delete failed. You may not have administrative permissions.");
    }
  };

  return (
    <div className="space-y-4">
      {/* Page Title & Top Actions */}
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
        <div>
          <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
            Products & SKUs
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Manage your retail inventory catalog ({totalItems} items).
          </p>
        </div>

        {canEdit && (
          <Link to="/products/add" className="btn-primary">
            <Plus size={16} />
            <span>Add Product</span>
          </Link>
        )}
      </section>

      {/* Search & View Mode Controls */}
      <section className="card p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 sm:max-w-md">
          <Search size={16} className="absolute left-3 top-2 text-slate-400" />
          <input
            className="input pl-9"
            placeholder="Search by SKU, product name, or category..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-[#09090b] rounded-md border border-slate-200 dark:border-slate-800">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-1.5 rounded-sm text-sm font-medium transition-colors duration-150 ${
                viewMode === "grid"
                  ? "bg-white text-slate-900 dark:bg-slate-800 dark:text-slate-100 shadow-sm"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
              }`}
              title="Grid View"
            >
              <Grid size={16} />
            </button>
            <button
              onClick={() => setViewMode("table")}
              className={`p-1.5 rounded-sm text-sm font-medium transition-colors duration-150 ${
                viewMode === "table"
                  ? "bg-white text-slate-900 dark:bg-slate-800 dark:text-slate-100 shadow-sm"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
              }`}
              title="Table View"
            >
              <List size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* Catalog Listing */}
      {loading ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="card p-4 animate-pulse space-y-3">
              <div className="h-4 w-20 bg-slate-200 dark:bg-slate-800 rounded"></div>
              <div className="h-6 w-36 bg-slate-200 dark:bg-slate-800 rounded"></div>
              <div className="h-4 w-24 bg-slate-200 dark:bg-slate-800 rounded"></div>
            </div>
          ))}
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="card p-12 text-center text-slate-500 dark:text-slate-400 space-y-3">
          <Package size={32} className="mx-auto text-slate-400 dark:text-slate-500" />
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">No products match search criteria</h3>
          <p className="text-sm">Try searching for a different SKU or product name.</p>
        </div>
      ) : viewMode === "grid" ? (
        <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <div key={product.id} className="card p-4 flex flex-col justify-between group">
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <span className="text-[11px] font-mono font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-[#09090b] px-2 py-0.5 rounded border border-slate-200 dark:border-slate-800">
                    {product.sku}
                  </span>
                  <span className="badge badge-slate text-[11px]">
                    {product.taxRate}% GST
                  </span>
                </div>

                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  {product.name}
                </h2>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                  {product.category || "General Category"}
                </p>
              </div>

              <div className="mt-4 border-t border-slate-200 dark:border-slate-800 pt-3">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 block font-medium">Unit Price</span>
                    <span className="text-base font-semibold text-slate-900 dark:text-slate-100">
                      {formatCurrency(product.price)}
                    </span>
                  </div>
                  <span
                    className={`badge ${
                      product.stock <= 10 ? "badge-amber" : "badge-emerald"
                    }`}
                  >
                    Stock: {product.stock}
                  </span>
                </div>

                {canEdit && (
                  <div className="mt-3 flex items-center gap-2">
                    <button
                      onClick={() => openEdit(product)}
                      className="btn-secondary flex-1"
                    >
                      <Pencil size={14} />
                      <span>Edit</span>
                    </button>
                    <button
                      onClick={() => handleDelete(product.id, product.name)}
                      className="btn-danger p-1.5"
                      title="Delete Product"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </section>
      ) : (
        <section className="card overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="text-left text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
              <tr>
                <th className="px-4 py-2 font-medium">SKU</th>
                <th className="px-4 py-2 font-medium">Product Name</th>
                <th className="px-4 py-2 font-medium">Category</th>
                <th className="px-4 py-2 font-medium text-right">Price</th>
                <th className="px-4 py-2 font-medium">Stock</th>
                <th className="px-4 py-2 font-medium">GST</th>
                {canEdit && <th className="px-4 py-2 font-medium text-right">Actions</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
              {filteredProducts.map((product) => (
                <tr key={product.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                  <td className="px-4 py-2.5 font-mono text-slate-600 dark:text-slate-400">
                    {product.sku}
                  </td>
                  <td className="px-4 py-2.5 font-medium text-slate-900 dark:text-slate-100">{product.name}</td>
                  <td className="px-4 py-2.5 text-slate-500 dark:text-slate-400">{product.category}</td>
                  <td className="px-4 py-2.5 text-right font-medium text-slate-900 dark:text-slate-100">
                    {formatCurrency(product.price)}
                  </td>
                  <td className="px-4 py-2.5">
                    <span
                      className={`badge ${
                        product.stock <= 10 ? "badge-amber" : "badge-emerald"
                      }`}
                    >
                      {product.stock}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-slate-500 dark:text-slate-400">{product.taxRate}%</td>
                  {canEdit && (
                    <td className="px-4 py-2.5 text-right space-x-2">
                      <button
                        onClick={() => openEdit(product)}
                        className="text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        onClick={() => handleDelete(product.id, product.name)}
                        className="text-slate-400 hover:text-rose-600 dark:hover:text-rose-500 transition-colors"
                      >
                        <Trash2 size={14} />
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {/* Server-Side Pagination Bar */}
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

      {/* Edit Modal */}
      {editTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 dark:bg-[#000000]/60 p-4 animate-fadeIn">
          <div className="card w-full max-w-md p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">Edit Product</h2>
              <button onClick={closeEdit} className="text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors">
                <X size={16} />
              </button>
            </div>

            {message.text && (
              <div
                className={`rounded-md p-3 text-sm flex items-center gap-2 font-medium border ${
                  message.type === "success"
                    ? "bg-emerald-50 border-emerald-200 text-emerald-800 dark:bg-emerald-950/30 dark:border-emerald-900/50 dark:text-emerald-400"
                    : "bg-rose-50 border-rose-200 text-rose-800 dark:bg-rose-950/30 dark:border-rose-900/50 dark:text-rose-400"
                }`}
              >
                {message.type === "success" ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
                <span>{message.text}</span>
              </div>
            )}

            <form onSubmit={handleUpdate} className="space-y-3">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Product Name
                </label>
                <input
                  className="input"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                    Price (₹)
                  </label>
                  <input
                    className="input"
                    type="number"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                    Stock Quantity
                  </label>
                  <input
                    className="input"
                    type="number"
                    value={form.stock}
                    onChange={(e) => setForm({ ...form, stock: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                    Tax Rate (%)
                  </label>
                  <input
                    className="input"
                    type="number"
                    value={form.taxRate}
                    onChange={(e) => setForm({ ...form, taxRate: e.target.value })}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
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

              <div className="flex gap-2 pt-3">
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
