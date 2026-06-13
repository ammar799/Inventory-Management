import { LogOut, Wifi, WifiOff } from "lucide-react";
import { useAuthStore } from "../store/authStore";
import { useNetworkStatus } from "../hooks/useNetworkStatus";

export default function Header() {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const isOnline = useNetworkStatus();
  console.log(user);

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="flex items-center justify-between px-4 py-4 md:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Logged in as {user?.role}
          </p>
          <h2 className="text-lg font-bold text-slate-900">{user?.name}</h2>
        </div>

        <div className="flex items-center gap-3">
          <div
            className={`badge ${
              isOnline
                ? "bg-emerald-100 text-emerald-700"
                : "bg-rose-100 text-rose-700"
            }`}
          >
            {isOnline ? (
              <Wifi size={14} className="mr-1" />
            ) : (
              <WifiOff size={14} className="mr-1" />
            )}
            {isOnline ? "Online" : "Offline"}
          </div>

          <button onClick={logout} className="btn-secondary">
            <LogOut size={16} className="mr-2" />
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}
