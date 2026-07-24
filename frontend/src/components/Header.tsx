import { LogOut, Wifi, WifiOff, Bell, User as UserIcon } from "lucide-react";
import { useAuthStore } from "../store/authStore";
import { useNetworkStatus } from "../hooks/useNetworkStatus";


export default function Header() {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const isOnline = useNetworkStatus();

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white dark:bg-[#09090b] dark:border-slate-800 transition-colors duration-150">
      <div className="flex items-center justify-between px-4 py-3 md:px-6">
        {/* Left Welcome Details */}
        <div>
          <div className="flex items-center gap-1.5 mb-0.5">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {user?.role} Portal
            </span>
            <span className="text-slate-300 dark:text-slate-600 text-xs">•</span>
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Store #{user?.storeId || "1"}</span>
          </div>
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            Welcome back, {user?.name || "Cashier"}
          </h2>
        </div>

        {/* Right Status Actions */}
        <div className="flex items-center gap-2">
          {/* Network Status Badge */}
          <div
            className={`badge ${
              isOnline
                ? "badge-emerald"
                : "badge-rose"
            }`}
          >
            {isOnline ? (
              <Wifi size={12} className="mr-0.5" />
            ) : (
              <WifiOff size={12} className="mr-0.5" />
            )}
            <span>{isOnline ? "Online" : "Offline"}</span>
          </div>

          <div className="h-4 w-px bg-slate-200 dark:bg-slate-800 mx-1"></div>



          {/* Quick Notification Bell */}
          <button className="btn-ghost relative">
            <Bell size={16} />
            <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-slate-900 dark:bg-white"></span>
          </button>

          <div className="h-4 w-px bg-slate-200 dark:bg-slate-800 mx-1"></div>

          {/* User Quick Info */}
          <div className="hidden sm:flex items-center gap-1.5 px-2 py-1 rounded-md border border-slate-200 bg-slate-50 dark:bg-slate-900 dark:border-slate-800">
            <UserIcon size={14} className="text-slate-500 dark:text-slate-400" />
            <span className="text-xs font-medium text-slate-700 dark:text-slate-300">{user?.name}</span>
          </div>

          {/* Logout Action */}
          <button
            onClick={logout}
            className="btn-secondary"
            title="Sign out"
          >
            <LogOut size={14} />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
}
