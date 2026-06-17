import { Minus, Plus, Trash2 } from "lucide-react";
import { orderApi } from "../api/client";
import { usePosStore } from "../store/posStore";
import { formatCurrency } from "../utils/money";

export default function CartPanel() {
  const {
    cart,
    increment,
    decrement,
    removeFromCart,
    paymentMethod,
    setPaymentMethod,
    customerName,
    setCustomerName,
    subtotal,
    taxTotal,
    grandTotal,
    clearCart,
  } = usePosStore();

  const handleCheckout = async () => {
    console.log("step 1");
    if (!cart.length) return;

    const payload = {
      customerName,
      paymentMethod,
      items: cart.map((item) => ({
        productId: item.id,
        quantity: item.quantity,
        unitPrice: item.price,
      })),
      subtotal: subtotal(),
      tax: taxTotal(),
      total: grandTotal(),
    };

    console.log("Checkout Payload:", payload);

    const result = await orderApi.create(payload);
    alert(`Order placed successfully`);
    clearCart();
  };

  return (
    <section className="card flex h-full flex-col p-5">
      <div className="mb-4">
        <h3 className="text-lg font-bold">Active Cart</h3>
        <p className="text-sm text-slate-500">Fast cashier checkout panel</p>
      </div>

      <div className="mb-4 space-y-3">
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Customer
          </label>
          <input
            className="input"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Payment Method
          </label>
          <select
            className="input"
            value={paymentMethod}
            onChange={(e) =>
              setPaymentMethod(e.target.value as "cash" | "card" | "wallet")
            }
          >
            <option value="cash">Cash</option>
            <option value="card">Card</option>
            <option value="wallet">Wallet</option>
          </select>
        </div>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto">
        {cart.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">
            No items in cart
          </div>
        ) : (
          cart.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-slate-200 p-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h4 className="font-semibold">{item.name}</h4>
                  <p className="text-sm text-slate-500">
                    {formatCurrency(item.price)}
                  </p>
                </div>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-rose-600"
                >
                  <Trash2 size={16} />
                </button>
              </div>

              <div className="mt-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => decrement(item.id)}
                    className="rounded-lg border p-2"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="min-w-8 text-center font-semibold">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => increment(item.id)}
                    className="rounded-lg border p-2"
                  >
                    <Plus size={14} />
                  </button>
                </div>
                <span className="font-semibold">
                  {formatCurrency(
                    item.quantity *
                      item.price *
                      (1 - (item.discountPercent || 0) / 100),
                  )}
                </span>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="mt-5 border-t border-slate-200 pt-4">
        <div className="mb-2 flex justify-between text-sm">
          <span className="text-slate-500">Subtotal</span>
          <span>{formatCurrency(subtotal())}</span>
        </div>
        <div className="mb-2 flex justify-between text-sm">
          <span className="text-slate-500">Tax</span>
          <span>{formatCurrency(taxTotal())}</span>
        </div>
        <div className="mb-4 flex justify-between text-base font-bold">
          <span>Total</span>
          <span>{formatCurrency(grandTotal())}</span>
        </div>

        <button onClick={handleCheckout} className="btn-primary w-full">
          Complete Checkout
        </button>
      </div>
    </section>
  );
}
