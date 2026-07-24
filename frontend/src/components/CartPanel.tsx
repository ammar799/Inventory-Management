import { Minus, Plus, Trash2, ShoppingBag, CreditCard, Wallet as WalletIcon, Banknote, User, CheckCircle2, AlertCircle } from "lucide-react";
import { useState } from "react";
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

  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleCheckout = async () => {
    if (!cart.length) return;
    setLoading(true);
    setSuccessMsg("");
    setErrorMsg("");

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

    try {
      const result = await orderApi.create(payload);
      setSuccessMsg(`Order #${result.orderNo || result.id || "1001"} placed successfully!`);
      clearCart();
      setTimeout(() => setSuccessMsg(""), 4000);
    } catch (err: unknown) {
      console.error(err);
      setErrorMsg("Failed to complete order. Please check network.");
      setTimeout(() => setErrorMsg(""), 4000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="card flex h-[calc(100vh-8rem)] flex-col">
      {/* Panel Title */}
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 p-4">
        <div>
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <ShoppingBag size={16} />
            <span>Active Cart</span>
          </h3>
        </div>
        {cart.length > 0 && (
          <button
            onClick={clearCart}
            className="text-[11px] font-medium text-rose-600 dark:text-rose-500 hover:text-rose-700 dark:hover:text-rose-400 transition-colors"
          >
            Clear
          </button>
        )}
      </div>

      <div className="p-4 flex-1 flex flex-col overflow-hidden">
        {/* Alert Notifications */}
        {successMsg && (
          <div className="rounded-md bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 p-3 text-[11px] text-emerald-800 dark:text-emerald-400 flex items-center gap-2 font-medium mb-3">
            <CheckCircle2 size={14} />
            <span>{successMsg}</span>
          </div>
        )}

        {errorMsg && (
          <div className="rounded-md bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 p-3 text-[11px] text-rose-800 dark:text-rose-400 flex items-center gap-2 font-medium mb-3">
            <AlertCircle size={14} />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Customer & Payment Method Selector */}
        <div className="space-y-3 mb-4">
          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-300">
              <User size={12} />
              Customer Name
            </label>
            <input
              className="input py-1.5 text-xs"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Walk-in Customer"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300">
              Payment Method
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { id: "cash", label: "Cash", icon: Banknote },
                { id: "card", label: "Card", icon: CreditCard },
                { id: "wallet", label: "Wallet", icon: WalletIcon },
              ].map((pm) => {
                const Icon = pm.icon;
                const isSelected = paymentMethod === pm.id;
                return (
                  <button
                    key={pm.id}
                    type="button"
                    onClick={() => setPaymentMethod(pm.id as "cash" | "card" | "wallet")}
                    className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-md text-[11px] font-medium transition-colors duration-150 border ${
                      isSelected
                        ? "bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900 dark:border-white"
                        : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 hover:text-slate-900 dark:bg-[#121214] dark:border-slate-800 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:bg-slate-800/50"
                    }`}
                  >
                    <Icon size={12} />
                    <span>{pm.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 space-y-2 overflow-y-auto pr-1">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center gap-2 text-slate-400 dark:text-slate-500">
              <ShoppingBag size={24} className="text-slate-300 dark:text-slate-600" />
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Cart is empty</p>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="rounded-md border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#09090b] p-3 transition-colors hover:border-slate-300 dark:hover:border-slate-700"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="font-semibold text-xs text-slate-900 dark:text-slate-100">{item.name}</h4>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      {formatCurrency(item.price)} each
                    </p>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-slate-400 hover:text-rose-600 dark:hover:text-rose-500 transition-colors"
                    title="Remove item"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>

                <div className="mt-2.5 flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800/60">
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => decrement(item.id)}
                      className="h-6 w-6 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                    >
                      <Minus size={10} />
                    </button>
                    <span className="min-w-[24px] text-center font-medium text-[11px] text-slate-900 dark:text-slate-100">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => increment(item.id)}
                      className="h-6 w-6 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                    >
                      <Plus size={10} />
                    </button>
                  </div>
                  <span className="font-semibold text-xs text-slate-900 dark:text-slate-100">
                    {formatCurrency(
                      item.quantity *
                        item.price *
                        (1 - (item.discountPercent || 0) / 100)
                    )}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Cart Summary & Checkout Trigger */}
        <div className="mt-4 pt-3 space-y-1.5 border-t border-slate-200 dark:border-slate-800">
          <div className="flex justify-between text-[11px] text-slate-500 dark:text-slate-400 font-medium">
            <span>Subtotal</span>
            <span className="font-semibold text-slate-700 dark:text-slate-300">{formatCurrency(subtotal())}</span>
          </div>
          <div className="flex justify-between text-[11px] text-slate-500 dark:text-slate-400 font-medium">
            <span>Taxes (GST)</span>
            <span className="font-semibold text-slate-700 dark:text-slate-300">{formatCurrency(taxTotal())}</span>
          </div>
          <div className="flex justify-between text-sm font-semibold text-slate-900 dark:text-slate-100 pt-2 border-t border-slate-200 dark:border-slate-800 mt-2">
            <span>Total</span>
            <span>{formatCurrency(grandTotal())}</span>
          </div>

          <button
            onClick={handleCheckout}
            disabled={cart.length === 0 || loading}
            className="btn-primary w-full mt-3 py-2.5 justify-center"
          >
            {loading ? "Processing..." : `Checkout (${cart.length})`}
          </button>
        </div>
      </div>
    </section>
  );
}
