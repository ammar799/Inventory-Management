import { Navigate, Route, Routes } from "react-router-dom";
import React from "react";
import AppShell from "./components/AppShell";
import DashboardPage from "./pages/DashboardPage";
import InventoryPage from "./pages/InventoryPage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import OrdersPage from "./pages/OrdersPage";
import POSPage from "./pages/POSPage";
import ProductsPage from "./pages/ProductsPage";
import AddProductPage from "./pages/AddProductPage";
import SettingsPage from "./pages/SettingsPage";
import { useAuthStore } from "./store/authStore";
import type { Role } from "./types";

function ProtectedRoute({ children }: { children: React.ReactElement }) {
  const user = useAuthStore((s) => s.user);
  return user ? children : <Navigate to="/login" replace />;
}

function RoleRoute({
  roles,
  children,
}: {
  roles: Role[];
  children: React.ReactElement;
}) {
  const user = useAuthStore((s) => s.user);
  if (!user) return <Navigate to="/login" replace />;
  return roles.includes(user.role) ? children : <Navigate to="/" replace />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <AppShell />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardPage />} />
        <Route path="pos" element={<POSPage />} />
        <Route
          path="inventory"
          element={
            <RoleRoute roles={["manager", "admin"]}>
              <InventoryPage />
            </RoleRoute>
          }
        />
        <Route
          path="products"
          element={
            <RoleRoute roles={["manager", "admin"]}>
              <ProductsPage />
            </RoleRoute>
          }
        />
        <Route
          path="products/add"
          element={
            <RoleRoute roles={["manager", "admin"]}>
              <AddProductPage />
            </RoleRoute>
          }
        />
        <Route path="orders" element={<OrdersPage />} />
        <Route
          path="settings"
          element={
            <RoleRoute roles={["admin"]}>
              <SettingsPage />
            </RoleRoute>
          }
        />
      </Route>
    </Routes>
  );
}
