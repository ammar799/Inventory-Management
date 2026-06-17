import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { productApi } from "../api/client";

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
      return setError("Name, SKU, price and stock are required.");
    }

    try {
      setLoading(true);
      await productApi.create({
      name: form.name,
      category: form.category,
      basePrice: parseFloat(form.price),
      stock: parseInt(form.stock, 10),
      taxRate: parseFloat(form.taxRate),

    variants: [
    {
      sku: form.sku,
      barcode: form.barcode,
      price: parseFloat(form.price),
    },
  ],
});
      // await productApi.create({
      //   name: form.name,
      //   sku: form.sku,
      //   barcode: form.barcode,
      //   category: form.category,
      //   price: parseFloat(form.price),
      //   stock: parseInt(form.stock, 10),
      //   taxRate: parseFloat(form.taxRate),
      //   discountPercent: parseFloat(form.discountPercent),
      // });
      navigate("/products");
    } catch (err: unknown) {
      const message =
        (err as { response?: { data?: { message?: string } } })?.response?.data
          ?.message || "Failed to create product. Please try again.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <section>
        <h1 className="text-2xl font-bold">Add New Product</h1>
        <p className="mt-1 text-sm text-slate-500">
          Register a new SKU to the product catalog
        </p>
      </section>

      <form onSubmit={handleSubmit} className="card max-w-2xl p-8">
        {error && (
          <div className="mb-4 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {error}
          </div>
        )}

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium">
              Product Name <span className="text-rose-500">*</span>
            </label>
            <input
              className="input"
              name="name"
              placeholder="e.g. Wireless Mouse"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">
              SKU <span className="text-rose-500">*</span>
            </label>
            <input
              className="input"
              name="sku"
              placeholder="e.g. SKU-201"
              value={form.sku}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Barcode</label>
            <input
              className="input"
              name="barcode"
              placeholder="e.g. 890100000099"
              value={form.barcode}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Category</label>
            <input
              className="input"
              name="category"
              placeholder="e.g. Accessories"
              value={form.category}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">
              Price (₹) <span className="text-rose-500">*</span>
            </label>
            <input
              className="input"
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
            <label className="mb-1 block text-sm font-medium">
              Initial Stock <span className="text-rose-500">*</span>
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
            <label className="mb-1 block text-sm font-medium">
              GST Rate (%)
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
            <label className="mb-1 block text-sm font-medium">
              Discount (%)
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

        <div className="mt-6 flex gap-3">
          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? "Saving..." : "Add Product"}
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
