import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { productApi } from "../api/client";
import type { Product } from "../types";
import { formatCurrency } from "../utils/money";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    productApi.getAll().then(setProducts);
  }, []);

  return (
    <div className="space-y-6">
      <section className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold">Products</h1>
          <p className="mt-1 text-sm text-slate-500">
            Catalog view for search, pricing, and SKU management
          </p>
        </div>
        <button
          className="btn-primary"
          onClick={() => navigate("/products/add")}
        >
          + Add Product
        </button>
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
              <span className="text-sm text-slate-500">
                Stock {product.stock}
              </span>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
