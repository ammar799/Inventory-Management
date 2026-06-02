import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authApi } from "../api/client";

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
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!form.name || !form.email || !form.password || !form.storeId) {
      return setError("All fields are required.");
    }
    if (form.password !== form.confirmPassword) {
      return setError("Passwords do not match.");
    }
    if (form.password.length < 6) {
      return setError("Password must be at least 6 characters.");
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
      const message =
        (err as { response?: { data?: { message?: string } } })?.response?.data
          ?.message || "Signup failed. Please try again.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-100 via-white to-cyan-50 p-4">
      <form onSubmit={handleSubmit} className="card w-full max-w-md p-8">
        <div className="mb-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-cyan-600">
            Omnichannel POS
          </p>
          <h1 className="mt-2 text-3xl font-bold">Register Employee</h1>
          <p className="mt-2 text-sm text-slate-500">
            Create a new staff account for your store
          </p>
        </div>

        {error && (
          <div className="mb-4 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {error}
          </div>
        )}

        <div className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">Full Name</label>
            <input
              className="input"
              name="name"
              placeholder="e.g. Rahul Mehta"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Email</label>
            <input
              className="input"
              type="email"
              name="email"
              placeholder="e.g. rahul@store.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Role</label>
            <select
              className="input"
              name="role"
              value={form.role}
              onChange={handleChange}
            >
              <option value="cashier">Cashier</option>
              <option value="manager">Inventory Manager</option>
              <option value="admin">System Administrator</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Store ID</label>
            <input
              className="input"
              name="storeId"
              placeholder="e.g. store-1"
              value={form.storeId}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Password</label>
            <input
              className="input"
              type="password"
              name="password"
              placeholder="Min 6 characters"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">
              Confirm Password
            </label>
            <input
              className="input"
              type="password"
              name="confirmPassword"
              placeholder="Repeat password"
              value={form.confirmPassword}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <button disabled={loading} className="btn-primary mt-6 w-full">
          {loading ? "Creating account..." : "Create Account"}
        </button>

        <p className="mt-4 text-center text-sm text-slate-500">
          Already have an account?{" "}
          <Link to="/login" className="text-cyan-600 hover:underline">
            Log in
          </Link>
        </p>
      </form>
    </div>
  );
}
