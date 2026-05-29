export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <section>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="mt-1 text-sm text-slate-500">
          Store configuration, tax rules, payment settings, and admin controls
        </p>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="card p-5">
          <h2 className="text-lg font-bold">Tax Configuration</h2>
          <div className="mt-4 space-y-4">
            <input className="input" placeholder="Default GST Rate" />
            <input className="input" placeholder="Store Jurisdiction" />
            <button className="btn-primary">Save Tax Rules</button>
          </div>
        </div>

        <div className="card p-5">
          <h2 className="text-lg font-bold">Payment Modes</h2>
          <div className="mt-4 space-y-4">
            <label className="flex items-center gap-3">
              <input type="checkbox" defaultChecked /> Cash
            </label>
            <label className="flex items-center gap-3">
              <input type="checkbox" defaultChecked /> Card
            </label>
            <label className="flex items-center gap-3">
              <input type="checkbox" defaultChecked /> Wallet
            </label>
            <button className="btn-primary">Update Methods</button>
          </div>
        </div>
      </section>
    </div>
  );
}
