import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authApi } from "../api/client";
import { Store, User, Mail, Shield, Building, Lock, AlertCircle, UserPlus } from "lucide-react";

export default function SignupPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "cashier",
    storeId: "store-1",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!form.name || !form.email || !form.password || !form.storeId) {
      return setError("All form fields are required.");
    }
    if (form.password !== form.confirmPassword) {
      return setError("Passwords do not match.");
    }
    if (form.password.length < 6) {
      return setError("Password must be at least 6 characters long.");
    }

    try {
      setLoading(true);
      await authApi.signup({
        name: form.name,
        email: form.email,
        password: form.password,
        role: form.role,
        storeId: form.storeId,
      });
      navigate("/login");
    } catch (err: unknown) {
      console.error(err);
      const message =
        (err as { response?: { data?: { message?: string } } })?.response?.data
          ?.message || "Registration failed. Please try again.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 dark:bg-[#09090b] p-4 sm:p-6 transition-colors duration-150 py-8">
      <form
        onSubmit={handleSubmit}
        className="card w-full max-w-md p-6 sm:p-8 shadow-lg shadow-slate-200/40 border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-[#09090b] dark:shadow-none animate-scaleIn rounded-2xl"
      >
        <div className="mb-6 text-center flex flex-col items-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl overflow-hidden bg-white shadow-sm ring-1 ring-slate-100 dark:ring-slate-800 dark:bg-[#121214]">
            <img src="/logo.jpg" alt="Logo" className="h-full w-full object-cover" />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Register Account
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Create a new employee profile.
          </p>
        </div>

        {error && (
          <div className="mb-5 rounded-lg bg-rose-50 dark:bg-rose-950/30 border border-rose-100 dark:border-rose-900/50 p-3 text-sm text-rose-800 dark:text-rose-400 flex items-center gap-2 font-medium animate-fadeIn">
            <AlertCircle size={16} className="shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-700 dark:text-slate-300">
              Full Name
            </label>
            <div className="relative">
              <User size={16} className="absolute left-3 top-2.5 text-slate-400" />
              <input
                className="input pl-9 py-2 text-sm"
                name="name"
                placeholder="Rahul Mehta"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-700 dark:text-slate-300">
              Email Address
            </label>
            <div className="relative">
              <Mail size={16} className="absolute left-3 top-2.5 text-slate-400" />
              <input
                className="input pl-9 py-2 text-sm"
                type="email"
                name="email"
                placeholder="rahul@store.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-slate-700 dark:text-slate-300">
                System Role
              </label>
              <div className="relative">
                <Shield size={16} className="absolute left-3 top-2.5 text-slate-400" />
                <select
                  className="input pl-9 py-2 text-sm appearance-none"
                  name="role"
                  value={form.role}
                  onChange={handleChange}
                >
                  <option value="cashier">Cashier</option>
                  <option value="manager">Manager</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-semibold text-slate-700 dark:text-slate-300">
                Store ID
              </label>
              <div className="relative">
                <Building size={16} className="absolute left-3 top-2.5 text-slate-400" />
                <input
                  className="input pl-9 py-2 text-sm"
                  name="storeId"
                  placeholder="store-1"
                  value={form.storeId}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-700 dark:text-slate-300">
              Password
            </label>
            <div className="relative">
              <Lock size={16} className="absolute left-3 top-2.5 text-slate-400" />
              <input
                className="input pl-9 py-2 text-sm tracking-wide"
                type="password"
                name="password"
                placeholder="Min 6 characters"
                value={form.password}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-700 dark:text-slate-300">
              Confirm Password
            </label>
            <div className="relative">
              <Lock size={16} className="absolute left-3 top-2.5 text-slate-400" />
              <input
                className="input pl-9 py-2 text-sm tracking-wide"
                type="password"
                name="confirmPassword"
                placeholder="Repeat password"
                value={form.confirmPassword}
                onChange={handleChange}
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
            <span>Creating...</span>
          ) : (
            <>
              <UserPlus size={18} />
              <span>Create Account</span>
            </>
          )}
        </button>

        <p className="mt-8 text-center text-sm text-slate-500 dark:text-slate-400">
          Already registered?{" "}
          <Link
            to="/login"
            className="font-semibold text-slate-900 dark:text-slate-100 hover:underline"
          >
            Log in
          </Link>
        </p>
      </form>
    </div>
  );
}
