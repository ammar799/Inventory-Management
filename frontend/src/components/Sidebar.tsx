import {
  LayoutDashboard,
  ShoppingCart,
  Boxes,
  PackageSearch,
  Receipt,
  Settings,
  Store,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

const items = [
  {
    to: "/",
    label: "Dashboard",
    icon: LayoutDashboard,
    roles: ["cashier", "manager", "admin"],
  },
  {
    to: "/pos",
    label: "POS Terminal",
    icon: ShoppingCart,
    roles: ["cashier", "manager", "admin"],
    badge: "Live",
  },
  {
    to: "/inventory",
    label: "Inventory",
    icon: Boxes,
    roles: ["manager", "admin"],
  },
  {
    to: "/products",
    label: "Products Catalog",
    icon: PackageSearch,
    roles: ["manager", "admin"],
  },
  {
    to: "/orders",
    label: "Orders & Sales",
    icon: Receipt,
    roles: ["cashier", "manager", "admin"],
  },
  {
    to: "/settings",
    label: "Settings",
    icon: Settings,
    roles: ["admin"],
  },
];

export default function Sidebar() {
  const user = useAuthStore((s) => s.user);

  return (
    <aside className="hidden md:flex md:w-56 md:flex-col md:border-r md:border-slate-200 dark:md:border-slate-800 md:bg-white dark:md:bg-[#09090b] select-none transition-colors duration-150">
      {/* Brand Header */}
      <div className="flex items-center gap-2.5 px-4 py-3 border-b border-slate-200 dark:border-slate-800">
        <div className="flex h-7 w-7 items-center justify-center rounded-md overflow-hidden bg-slate-900 dark:bg-white">
          <img src="/logo.jpg" alt="Logo" className="h-full w-full object-cover" />
        </div>
        <div className="flex items-center gap-2">
          <h1 className="text-sm font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            OmniPOS
          </h1>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 space-y-[2px] px-2 py-4 overflow-y-auto">
        <p className="px-2 pb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
          Main Menu
        </p>
        {items
          .filter((item) => user && item.roles.includes(user.role))
          .map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `group relative flex items-center justify-between rounded-md px-2 py-1.5 text-sm font-medium transition-colors duration-150 ${
                    isActive
                      ? "bg-slate-100 text-slate-900 dark:bg-slate-800/50 dark:text-slate-100"
                      : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-[#121214] hover:text-slate-900 dark:hover:text-slate-200"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <div className="flex items-center gap-2.5">
                      <Icon
                        size={16}
                        className={`transition-colors ${
                          isActive
                            ? "text-slate-900 dark:text-slate-100"
                            : "text-slate-400 dark:text-slate-500 group-hover:text-slate-600 dark:group-hover:text-slate-300"
                        }`}
                      />
                      <span>{item.label}</span>
                    </div>

                    {item.badge && (
                      <span
                        className={`rounded-md px-1.5 py-[2px] text-[10px] font-medium ${
                          isActive
                            ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                            : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
      </nav>

      {/* Footer Profile */}
      {user && (
        <div className="p-3 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2 p-1.5 rounded-md hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer transition-colors">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium text-xs">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-slate-900 dark:text-slate-100 truncate">
                {user.name}
              </p>
              <div className="flex items-center gap-1 text-[10px] text-slate-500 dark:text-slate-400 capitalize">
                <ShieldCheck size={10} />
                <span>{user.role}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
