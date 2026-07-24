import ProductSearch from "../components/ProductSearch";
import CartPanel from "../components/CartPanel";
import { usePosStore } from "../store/posStore";
import { Zap } from "lucide-react";

export default function POSPage() {
  const addToCart = usePosStore((s) => s.addToCart);

  return (
    <div className="space-y-4">
      {/* POS Terminal Header */}
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="badge badge-cyan flex items-center gap-1">
              <Zap size={12} />
              Fast Checkout Mode
            </span>
          </div>
          <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
            Point of Sale
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Search items, build cart, and process checkout.
          </p>
        </div>
      </section>

      {/* Terminal Main Grid */}
      <section className="grid gap-4 xl:grid-cols-[1.8fr_1fr] items-start">
        <ProductSearch onAdd={addToCart} />
        <div className="sticky top-20">
          <CartPanel />
        </div>
      </section>
    </div>
  );
}
