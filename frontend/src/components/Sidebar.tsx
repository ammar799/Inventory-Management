import {
  LayoutDashboard,
  ShoppingCart,
  Boxes,
  PackageSearch,
  Receipt,
  Settings,
  User,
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
  { to: "/settings", label: "Settings", icon: Settings, roles: ["admin"] },
];

export default function Sidebar() {
  const user = useAuthStore((s) => s.user);
  console.log("Sidebar user:", user);

  return (
    <aside className="hidden md:flex md:w-64 md:flex-col md:border-r md:border-slate-200 md:bg-slate-950 md:text-white">
      <div className="px-6 py-6">
        <h1 className="text-xl font-bold">Retail POS</h1>
        <p className="mt-1 text-sm text-slate-400">Omnichannel Console</p>
      </div>

      <nav className="flex-1 space-y-1 px-3">
        {items
          .filter((item) => user && item.roles.includes(user.role))
          .map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                    isActive
                      ? "bg-cyan-600 text-white"
                      : "text-slate-300 hover:bg-slate-800 hover:text-white"
                  }`
                }
              >
                <Icon size={18} />
                {item.label}
              </NavLink>
            );
          })}
      </nav>
    </aside>
  );
  
}
