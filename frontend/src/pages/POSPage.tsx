import ProductSearch from "../components/ProductSearch";
import CartPanel from "../components/CartPanel";
import { usePosStore } from "../store/posStore";

export default function POSPage() {
  const addToCart = usePosStore((s) => s.addToCart);

  return (
    <div className="space-y-6">
      <section>
        <h1 className="text-2xl font-bold">POS Terminal</h1>
        <p className="mt-1 text-sm text-slate-500">
          Optimized for fast search, cart building, and checkout
        </p>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.7fr_1fr]">
        <ProductSearch onAdd={addToCart} />
        <CartPanel />
      </section>
    </div>
  );
}
