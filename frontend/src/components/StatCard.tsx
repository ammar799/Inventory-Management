import type { ReactNode } from "react";

interface Props {
  label: string;
  value: string;
  icon: ReactNode;
  tone?: "default" | "success" | "warning";
}

export default function StatCard({
  label,
  value,
  icon,
  tone = "default",
}: Props) {
  const toneMap = {
    default: "bg-cyan-50 text-cyan-700",
    success: "bg-emerald-50 text-emerald-700",
    warning: "bg-amber-50 text-amber-700",
  };

  return (
    <div className="card p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-500">{label}</p>
          <h3 className="mt-2 text-2xl font-bold text-slate-900">{value}</h3>
        </div>
        <div className={`rounded-2xl p-3 ${toneMap[tone]}`}>{icon}</div>
      </div>
    </div>
  );
}
