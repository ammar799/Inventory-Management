import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import { productApi } from "../api/client";
import type { Product } from "../types";
import { formatCurrency } from "../utils/money";

interface Props {
  onAdd: (product: Product) => void;
}

export default function ProductSearch({ onAdd }: Props) {
  const [query, setQuery] = useState("");
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    const load = async () => {
      const data = query.trim()
        ? await productApi.search(query)
        : await productApi.getAll();
      setProducts(data);
    };
    load();
  }, [query]);

  return (
    <section className="card p-5">
      <div className="relative mb-4">
        <Search size={18} className="absolute left-3 top-3.5 text-slate-400" />
        <input
          className="input pl-10"
          placeholder="Search by name, SKU, or barcode"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {products.map((product) => (
          <button
            key={product.id}
            onClick={() => onAdd(product)}
            className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-left transition hover:border-cyan-300 hover:bg-cyan-50"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              {product.variants?.[0]?.sku || "N/A"}
            </p>
            <h3 className="mt-1 text-base font-bold text-slate-900">
              {product.name}
            </h3>
            <p className="mt-1 text-sm text-slate-500">{product.category}</p>
            <div className="mt-3 flex items-center justify-between">
              <span className="font-semibold text-cyan-700">
                {formatCurrency(product.basePrice)}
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
          </button>
        ))}
      </div>
    </section>
  );
}
