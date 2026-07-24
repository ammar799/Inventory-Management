import { Search, Plus, Package, RefreshCw, Check } from "lucide-react";
import { useEffect, useState, useMemo } from "react";
import { productApi } from "../api/client";
import type { Product } from "../types";
import { formatCurrency } from "../utils/money";

interface Props {
  onAdd: (product: Product) => void;
}

export default function ProductSearch({ onAdd }: Props) {
  const [query, setQuery] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [addedId, setAddedId] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const data = query.trim()
          ? await productApi.search(query)
          : await productApi.getAll();
        if (isMounted) {
          if (Array.isArray(data)) {
            setProducts(data);
          } else {
            setProducts((data as any).products || []);
          }
        }
      } catch (err) {
        console.error("Failed to load products", err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }, 250);

    return () => {
      isMounted = false;
      clearTimeout(timer);
    };
  }, [query]);

  // Extract unique categories
  const categories = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => {
      if (p.category) set.add(p.category);
    });
    return ["All", ...Array.from(set)];
  }, [products]);

  // Filtered products by category
  const filteredProducts = useMemo(() => {
    if (selectedCategory === "All") return products;
    return products.filter((p) => p.category === selectedCategory);
  }, [products, selectedCategory]);

  const handleAdd = (product: Product) => {
    onAdd(product);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 800);
  };

  return (
    <section className="card flex flex-col p-4 space-y-4">
      {/* Search Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            Catalog Search
          </h2>
        </div>
        <div className="relative flex-1 sm:max-w-xs">
          <Search size={16} className="absolute left-3 top-2 text-slate-400" />
          <input
            className="input pl-9"
            placeholder="Search SKU or name..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute right-3 top-2 text-xs font-medium text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Pills */}
      {categories.length > 1 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-md px-2 py-1 text-xs font-medium whitespace-nowrap transition-colors duration-150 border ${
                selectedCategory === cat
                  ? "bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900 dark:border-white"
                  : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 hover:text-slate-900 dark:bg-[#121214] dark:border-slate-800 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:bg-slate-800/50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {/* Product Grid */}
      {loading ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="card p-3 space-y-3 animate-pulse border-slate-200 dark:border-slate-800">
              <div className="h-3 w-16 bg-slate-200 dark:bg-slate-800 rounded"></div>
              <div className="h-4 w-32 bg-slate-200 dark:bg-slate-800 rounded"></div>
              <div className="h-3 w-20 bg-slate-200 dark:bg-slate-800 rounded"></div>
              <div className="flex items-center justify-between pt-2">
                <div className="h-5 w-16 bg-slate-200 dark:bg-slate-800 rounded"></div>
                <div className="h-6 w-16 bg-slate-200 dark:bg-slate-800 rounded-md"></div>
              </div>
            </div>
          ))}
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="rounded-md border border-dashed border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#121214] p-8 text-center space-y-3">
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-400">
            <Package size={20} />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">No products found</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Try searching with another keyword.
            </p>
          </div>
          {query && (
            <button
              onClick={() => {
                setQuery("");
                setSelectedCategory("All");
              }}
              className="btn-secondary text-xs inline-flex items-center gap-1.5 mx-auto"
            >
              <RefreshCw size={12} />
              Reset Search
            </button>
          )}
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => {
            const isJustAdded = addedId === product.id;
            const isLowStock = product.stock <= 10;
            return (
              <div
                key={product.id}
                onClick={() => handleAdd(product)}
                className="card p-3 flex flex-col justify-between group cursor-pointer hover:border-slate-300 dark:hover:border-slate-700 transition-colors"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="text-[10px] font-mono font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-[#09090b] px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-800">
                      {product.sku}
                    </span>
                    <span
                      className={`badge text-[10px] ${
                        isLowStock ? "badge-amber" : "badge-emerald"
                      }`}
                    >
                      Stock {product.stock}
                    </span>
                  </div>

                  <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 line-clamp-1">
                    {product.name}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">
                    {product.category || "General"}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 dark:border-slate-800/60 pt-3">
                  <div>
                    <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {formatCurrency(product.price)}
                    </span>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAdd(product);
                    }}
                    className={`h-7 px-2 rounded-md flex items-center gap-1.5 text-[11px] font-medium transition-colors ${
                      isJustAdded
                        ? "bg-emerald-600 text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-900 hover:text-white dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-white dark:hover:text-slate-900"
                    }`}
                  >
                    {isJustAdded ? (
                      <>
                        <Check size={12} />
                        Added
                      </>
                    ) : (
                      <>
                        <Plus size={12} />
                        Add
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
