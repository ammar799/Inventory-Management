import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";

export default function AppShell() {
  return (
    <div className="grid min-h-screen md:grid-cols-[256px_1fr]">
      <Sidebar />
      <div className="min-h-screen bg-slate-50">
        <Header />
        <main className="p-4 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
