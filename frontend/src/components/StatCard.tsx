import type { ReactNode } from "react";

import TiltCard from "./TiltCard";

interface Props {
  label: string;
  value: string;
  icon: ReactNode;
  tone?: "default" | "success" | "warning" | "danger";
  change?: string;
  changeType?: "increase" | "decrease" | "neutral";
  loading?: boolean;
}

export default function StatCard({
  label,
  value,
  icon,
  tone = "default",
  change,
  changeType = "neutral",
  loading = false,
}: Props) {
  const toneMap = {
    default: "text-slate-600 dark:text-slate-400",
    success: "text-emerald-600 dark:text-emerald-500",
    warning: "text-amber-600 dark:text-amber-500",
    danger: "text-rose-600 dark:text-rose-500",
  };

  if (loading) {
    return (
      <TiltCard className="h-full">
        <div className="card p-4 h-full border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="h-4 w-24 bg-slate-200 dark:bg-slate-800 rounded-sm animate-pulse"></div>
            <div className="h-5 w-5 bg-slate-200 dark:bg-slate-800 rounded-sm animate-pulse"></div>
          </div>
          <div className="mt-3 h-7 w-28 bg-slate-200 dark:bg-slate-800 rounded-sm animate-pulse"></div>
          <div className="mt-2 h-3 w-20 bg-slate-200/60 dark:bg-slate-800/60 rounded-sm animate-pulse"></div>
        </div>
      </TiltCard>
    );
  }

  return (
    <TiltCard className="h-full">
      <div className="card p-4 flex flex-col justify-between h-full border border-slate-200 dark:border-slate-800 shadow-sm transition-colors hover:border-indigo-500/30 dark:hover:border-indigo-400/30">
        <div className="flex items-start justify-between mb-2">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            {label}
          </p>
          <div className={`${toneMap[tone]} bg-slate-100 dark:bg-slate-800/50 p-2 rounded-lg`}>
            {icon}
          </div>
        </div>
        
        <div className="mt-4">
          <h3 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            {value}
          </h3>
          
          {change && (
            <div className="mt-2 flex items-center gap-1.5">
              <span
                className={`text-xs font-semibold ${
                  changeType === "increase"
                    ? "text-emerald-600 dark:text-emerald-400"
                    : changeType === "decrease"
                    ? "text-rose-600 dark:text-rose-400"
                    : "text-slate-500 dark:text-slate-400"
                }`}
              >
                {change}
              </span>
              <span className="text-xs font-medium text-slate-400 dark:text-slate-500">vs last period</span>
            </div>
          )}
        </div>
      </div>
    </TiltCard>
  );
}
