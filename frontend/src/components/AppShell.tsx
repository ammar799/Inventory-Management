import { Outlet, NavLink } from "react-router-dom";
import { LayoutDashboard, ShoppingCart, Boxes, Receipt, PackageSearch } from "lucide-react";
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
      to: "/products",
      label: "Products",
      icon: PackageSearch,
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
    <div className="flex min-h-screen md:grid md:grid-cols-[224px_1fr] bg-slate-50 dark:bg-[#09090b] text-slate-900 dark:text-slate-100 selection:bg-slate-900/20 selection:text-slate-900 dark:selection:bg-slate-100/20 dark:selection:text-white transition-colors duration-150">
      {/* Desktop Sidebar */}
      <Sidebar />

      {/* Main Container */}
      <div className="flex min-h-screen w-full flex-col bg-slate-50 dark:bg-[#09090b]">
        <Header />

        {/* Content Page Container */}
        <main className="flex-1 p-3 pb-20 md:p-6 md:pb-6 animate-fadeIn">
          <Outlet />
        </main>

        {/* Mobile Bottom Navigation */}
        <nav className="fixed bottom-0 left-0 right-0 z-30 border-t border-slate-200 bg-white dark:bg-[#09090b] dark:border-slate-800 md:hidden">
          <div className="grid grid-flow-col auto-cols-fr gap-1 px-2 py-1.5">
            {bottomItems.slice(0, 5).map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex flex-col items-center justify-center rounded-md py-1.5 text-[10px] font-medium transition-colors duration-150 ${
                      isActive
                        ? "text-slate-900 bg-slate-100 dark:bg-slate-800 dark:text-slate-100 font-semibold"
                        : "text-slate-500 hover:text-slate-900 hover:bg-slate-50 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:bg-[#121214]"
                    }`
                  }
                >
                  <Icon size={16} className="mb-1" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}
