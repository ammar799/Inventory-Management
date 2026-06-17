import { Outlet, NavLink } from "react-router-dom";
import { LayoutDashboard, ShoppingCart, Boxes, Receipt } from "lucide-react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import { useAuthStore } from "../store/authStore";

export default function AppShell() {
  const user = useAuthStore((s) => s.user);

  const bottomItems = [
    {
      to: "/",
      label: "Dashboard",
      icon: LayoutDashboard,
      roles: ["cashier", "manager", "admin"],
    },
    {
      to: "/pos",
      label: "POS",
      icon: ShoppingCart,
      roles: ["cashier", "manager", "admin"],
    },
    {
      to: "/inventory",
      label: "Inventory",
      icon: Boxes,
      roles: ["manager", "admin"],
    },
    {
      to: "/orders",
      label: "Orders",
      icon: Receipt,
      roles: ["cashier", "manager", "admin"],
    },
  ].filter((item) => user && item.roles.includes(user.role));

  return (
    <div className="grid min-h-screen md:grid-cols-[256px_1fr]">
      {/* Desktop Sidebar — hidden on mobile */}
      <Sidebar />

      {/* Main content area */}
      <div className="flex min-h-screen flex-col bg-slate-50">
        <Header />

        <main className="flex-1 p-4 pb-20 md:p-8 md:pb-8">
          <Outlet />
        </main>

        {/* Mobile Bottom Navigation — only shown below md breakpoint */}
        <nav className="fixed bottom-0 left-0 right-0 z-30 border-t border-slate-200 bg-white md:hidden">
          <div className="grid grid-cols-4 gap-0">
            {bottomItems.slice(0, 4).map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex flex-col items-center justify-center py-3 text-xs font-medium transition ${
                      isActive
                        ? "text-cyan-600"
                        : "text-slate-500 hover:text-slate-900"
                    }`
                  }
                >
                  <Icon size={20} className="mb-1" />
                  {item.label}
                </NavLink>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}
