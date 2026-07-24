import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import { Store, Lock, Mail, AlertCircle, ArrowRight } from "lucide-react";

export default function LoginPage() {
  const user = useAuthStore((s) => s.user);
  const login = useAuthStore((s) => s.login);
  const loading = useAuthStore((s) => s.loading);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (user) return <Navigate to="/" replace />;

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email || !password) {
      return setError("Please enter your email and password.");
    }

    try {
      await login(email, password);
    } catch (err: unknown) {
      console.error(err);
      setError("Invalid credentials. Please verify your login details.");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 dark:bg-[#09090b] p-4 sm:p-8 transition-colors duration-150">
      <form
        onSubmit={onSubmit}
        className="card w-full max-w-md p-8 sm:p-10 shadow-lg shadow-slate-200/40 border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-[#09090b] dark:shadow-none animate-scaleIn rounded-2xl"
      >
        {/* Brand Header */}
        <div className="mb-8 text-center flex flex-col items-center">
          <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-xl overflow-hidden bg-white shadow-sm ring-1 ring-slate-100 dark:ring-slate-800 dark:bg-[#121214]">
            <img src="/logo.jpg" alt="Logo" className="h-full w-full object-cover" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Welcome back
          </h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Sign in to access your retail terminal.
          </p>
        </div>

        {error && (
          <div className="mb-6 rounded-lg bg-rose-50 dark:bg-rose-950/30 border border-rose-100 dark:border-rose-900/50 p-4 text-sm text-rose-800 dark:text-rose-400 flex items-center gap-3 font-medium animate-fadeIn">
            <AlertCircle size={18} className="shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">
              Email Address
            </label>
            <div className="relative">
              <Mail size={18} className="absolute left-3.5 top-3 text-slate-400" />
              <input
                className="input pl-10 py-2.5 text-base"
                type="email"
                placeholder="name@store.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">
              Password
            </label>
            <div className="relative">
              <Lock size={18} className="absolute left-3.5 top-3 text-slate-400" />
              <input
                className="input pl-10 py-2.5 text-base tracking-wide"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>
        </div>

        <button
          disabled={loading}
          className="btn-primary mt-8 w-full justify-center py-3 text-base shadow-sm hover:shadow-md transition-all"
        >
          {loading ? (
            <span>Signing in...</span>
          ) : (
            <>
              <span>Sign In</span>
              <ArrowRight size={18} />
            </>
          )}
        </button>

        <p className="mt-8 text-center text-sm text-slate-500 dark:text-slate-400">
          New employee?{" "}
          <Link
            to="/signup"
            className="font-semibold text-slate-900 dark:text-slate-100 hover:underline"
          >
            Register staff account
          </Link>
        </p>
      </form>
    </div>
  );
}
