import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { productApi } from "../api/client";
import { ArrowLeft, PackagePlus, AlertCircle } from "lucide-react";

export default function AddProductPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    sku: "",
    barcode: "",
    category: "",
    price: "",
    stock: "",
    taxRate: "18",
    discountPercent: "0",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!form.name || !form.sku || !form.price || !form.stock) {
      return setError("Product Name, SKU, price, and initial stock are required fields.");
    }

    try {
      setLoading(true);
      await productApi.create({
        name: form.name,
        sku: form.sku,
        barcode: form.barcode,
        category: form.category,
        price: parseFloat(form.price),
        stock: parseInt(form.stock, 10),
        taxRate: parseFloat(form.taxRate),
        discountPercent: parseFloat(form.discountPercent),
      });
      navigate("/products");
    } catch (err: unknown) {
      console.error(err);
      const message =
        (err as { response?: { data?: { message?: string } } })?.response?.data
          ?.message || "Failed to create product. Please try again.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4 max-w-3xl">
      {/* Back Button & Header */}
      <div>
        <Link
          to="/products"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors mb-4"
        >
          <ArrowLeft size={16} />
          Back to Catalog
        </Link>
        <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <PackagePlus size={20} />
          <span>Add New Product</span>
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Register a new SKU with price and tax definitions.
        </p>
      </div>

      {/* Main Form Card */}
      <form onSubmit={handleSubmit} className="card p-6 space-y-6">
        {error && (
          <div className="rounded-md bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 p-3 text-sm text-rose-800 dark:text-rose-400 flex items-center gap-2 font-medium animate-fadeIn">
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Product Name <span className="text-rose-600 dark:text-rose-500">*</span>
            </label>
            <input
              className="input"
              name="name"
              placeholder="e.g. Ergonomic Mouse"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
              SKU Code <span className="text-rose-600 dark:text-rose-500">*</span>
            </label>
            <input
              className="input uppercase tracking-wider font-mono"
              name="sku"
              placeholder="e.g. SKU-WM-001"
              value={form.sku}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Barcode / EAN
            </label>
            <input
              className="input"
              name="barcode"
              placeholder="e.g. 890100000099"
              value={form.barcode}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Category
            </label>
            <input
              className="input"
              name="category"
              placeholder="e.g. Peripherals"
              value={form.category}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Base Price (₹) <span className="text-rose-600 dark:text-rose-500">*</span>
            </label>
            <input
              className="input font-medium"
              type="number"
              name="price"
              placeholder="e.g. 799"
              min="0"
              step="0.01"
              value={form.price}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Initial Stock <span className="text-rose-600 dark:text-rose-500">*</span>
            </label>
            <input
              className="input"
              type="number"
              name="stock"
              placeholder="e.g. 50"
              min="0"
              value={form.stock}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
              GST Tax Rate (%)
            </label>
            <input
              className="input"
              type="number"
              name="taxRate"
              placeholder="e.g. 18"
              min="0"
              max="100"
              value={form.taxRate}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Promotional Discount (%)
            </label>
            <input
              className="input"
              type="number"
              name="discountPercent"
              placeholder="e.g. 5"
              min="0"
              max="100"
              value={form.discountPercent}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2">
          <button
            type="submit"
            disabled={loading}
            className="btn-primary"
          >
            {loading ? "Registering..." : "Save Product"}
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => navigate("/products")}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
