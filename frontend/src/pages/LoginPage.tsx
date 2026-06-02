import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

export default function LoginPage() {
  const user = useAuthStore((s) => s.user);
  const login = useAuthStore((s) => s.login);
  const loading = useAuthStore((s) => s.loading);

  const [email, setEmail] = useState("cashier@demo.com");
  const [password, setPassword] = useState("123456");

  if (user) return <Navigate to="/" replace />;

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await login(email, password);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-100 via-white to-cyan-50 p-4">
      <form onSubmit={onSubmit} className="card w-full max-w-md p-8">
        <div className="mb-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-cyan-600">
            Omnichannel POS
          </p>
          <h1 className="mt-2 text-3xl font-bold">Welcome back</h1>
          <p className="mt-2 text-sm text-slate-500">
            Use cashier@demo.com, manager@demo.com, or admin@demo.com
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">Email</label>
            <input
              className="input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Password</label>
            <input
              className="input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </div>

        <button disabled={loading} className="btn-primary mt-6 w-full">
          {loading ? "Signing in..." : "Login"}
        </button>
        <p className="mt-4 text-center text-sm text-slate-500">
          New employee?{" "}
          <Link to="/signup" className="text-cyan-600 hover:underline">
            Register account
          </Link>
        </p>
      </form>
    </div>
  );
}
