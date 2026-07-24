import { useState } from "react";
import { Settings, Percent, CreditCard, Store, Save, CheckCircle2 } from "lucide-react";

export default function SettingsPage() {
  const [savedTax, setSavedTax] = useState(false);
  const [savedPay, setSavedPay] = useState(false);

  const handleSaveTax = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedTax(true);
    setTimeout(() => setSavedTax(false), 3000);
  };

  const handleSavePay = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedPay(true);
    setTimeout(() => setSavedPay(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
        <div>
          <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            Settings
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Configure system rules, tax parameters, and payment gateways.
          </p>
        </div>
      </section>

      {/* Settings Grid */}
      <section className="grid gap-4 md:grid-cols-2">
        {/* Tax Configuration Card */}
        <div className="card flex flex-col overflow-hidden">
          <div className="flex items-center gap-2 p-4 border-b border-slate-200 dark:border-slate-800">
            <Percent size={18} className="text-slate-500 dark:text-slate-400" />
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Tax Configuration</h2>
          </div>

          <div className="p-4 flex-1">
            {savedTax && (
              <div className="rounded-md bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 p-3 text-sm text-emerald-800 dark:text-emerald-400 flex items-center gap-2 font-medium animate-fadeIn mb-4">
                <CheckCircle2 size={16} />
                <span>Tax rules saved</span>
              </div>
            )}

            <form onSubmit={handleSaveTax} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Default GST Rate (%)
                </label>
                <input
                  className="input"
                  defaultValue="18"
                  placeholder="Default GST Rate"
                />
                <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                  Applies automatically when creating new products.
                </p>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Store Jurisdiction Code
                </label>
                <input
                  className="input"
                  defaultValue="MH-MUM-01"
                  placeholder="Store Jurisdiction"
                />
              </div>

              <button type="submit" className="btn-primary w-full justify-center">
                <Save size={16} />
                <span>Save Configuration</span>
              </button>
            </form>
          </div>
        </div>

        {/* Payment Modes Card */}
        <div className="card flex flex-col overflow-hidden">
          <div className="flex items-center gap-2 p-4 border-b border-slate-200 dark:border-slate-800">
            <CreditCard size={18} className="text-slate-500 dark:text-slate-400" />
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Payment Modes</h2>
          </div>

          <div className="p-4 flex-1 flex flex-col">
            {savedPay && (
              <div className="rounded-md bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 p-3 text-sm text-emerald-800 dark:text-emerald-400 flex items-center gap-2 font-medium animate-fadeIn mb-4">
                <CheckCircle2 size={16} />
                <span>Payment methods updated</span>
              </div>
            )}

            <form onSubmit={handleSavePay} className="flex-1 flex flex-col">
              <div className="space-y-2 mb-4">
                <label className="flex items-center justify-between p-3 rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#121214] hover:border-slate-300 dark:hover:border-slate-700 cursor-pointer transition-colors">
                  <span className="text-sm font-medium text-slate-900 dark:text-slate-100">Cash</span>
                  <input
                    type="checkbox"
                    defaultChecked
                    className="h-4 w-4 rounded accent-slate-900 dark:accent-white"
                  />
                </label>
                <label className="flex items-center justify-between p-3 rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#121214] hover:border-slate-300 dark:hover:border-slate-700 cursor-pointer transition-colors">
                  <span className="text-sm font-medium text-slate-900 dark:text-slate-100">Credit / Debit Card</span>
                  <input
                    type="checkbox"
                    defaultChecked
                    className="h-4 w-4 rounded accent-slate-900 dark:accent-white"
                  />
                </label>
                <label className="flex items-center justify-between p-3 rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#121214] hover:border-slate-300 dark:hover:border-slate-700 cursor-pointer transition-colors">
                  <span className="text-sm font-medium text-slate-900 dark:text-slate-100">UPI / Digital Wallet</span>
                  <input
                    type="checkbox"
                    defaultChecked
                    className="h-4 w-4 rounded accent-slate-900 dark:accent-white"
                  />
                </label>
              </div>

              <div className="mt-auto">
                <button type="submit" className="btn-primary w-full justify-center">
                  <Save size={16} />
                  <span>Update Gateways</span>
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Store Information Card */}
        <div className="card md:col-span-2 overflow-hidden flex flex-col">
          <div className="flex items-center gap-2 p-4 border-b border-slate-200 dark:border-slate-800">
            <Store size={18} className="text-slate-500 dark:text-slate-400" />
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Store Profile</h2>
          </div>

          <div className="p-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Store Name
              </label>
              <input
                className="input"
                defaultValue="OmniRetail Store #101"
                placeholder="Store Name"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Contact Phone
              </label>
              <input
                className="input"
                defaultValue="+91 98765 43210"
                placeholder="Phone"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
