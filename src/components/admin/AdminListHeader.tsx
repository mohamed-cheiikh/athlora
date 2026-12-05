import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ChevronRight, Download } from "lucide-react";

export type StatCard = {
  label: string;
  value: number;
  tone: "amber" | "emerald" | "rose" | "slate" | "orange";
  icon: LucideIcon;
};

export type FilterPill = {
  value: string;
  label: string;
  count?: number;
  tone?: "amber" | "emerald" | "rose" | "slate";
};

const TONE_BG: Record<string, { bg: string; text: string; border: string; dot: string }> = {
  amber:   { bg: "bg-amber-50",   text: "text-amber-700",   border: "border-amber-200",   dot: "bg-amber-500" },
  emerald: { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200", dot: "bg-emerald-500" },
  rose:    { bg: "bg-rose-50",    text: "text-rose-700",    border: "border-rose-200",    dot: "bg-rose-500" },
  orange:  { bg: "bg-orange-50",  text: "text-orange-700",  border: "border-orange-200",  dot: "bg-[#FF5E00]" },
  slate:   { bg: "bg-slate-50",   text: "text-slate-700",   border: "border-slate-200",   dot: "bg-slate-400" },
};

interface Props {
  title: string;
  subtitle?: string;
  stats: StatCard[];
  filters: FilterPill[];
  filterParam: string;
  activeFilter: string | undefined;
  exportUrl?: string;
  rightActions?: React.ReactNode;
}

export function AdminListHeader({
  title,
  subtitle,
  stats,
  filters,
  filterParam,
  activeFilter,
  exportUrl,
  rightActions,
}: Props) {
  return (
    <div className="mb-8 space-y-6">
      {/* Breadcrumb + title row */}
      <div>
        <nav className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 mb-2">
          <Link href="/admin" className="hover:text-[#FF5E00] transition-colors">
            Tableau de bord
          </Link>
          <ChevronRight size={12} />
          <span className="text-slate-600">{title}</span>
        </nav>
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-[#0A1B3A]">
              {title}
            </h1>
            {subtitle && (
              <p className="text-sm text-slate-500 mt-1">{subtitle}</p>
            )}
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {rightActions}
            {exportUrl && (
              <a
                href={exportUrl}
                download
                className="inline-flex items-center gap-2 text-xs font-bold px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-colors shadow-sm"
              >
                <Download size={14} /> Exporter CSV
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {stats.map((s) => {
          const t = TONE_BG[s.tone];
          const Icon = s.icon;
          return (
            <div
              key={s.label}
              className={`relative overflow-hidden p-4 rounded-2xl border ${t.border} ${t.bg} shadow-[0_2px_8px_-2px_rgba(10,27,58,0.04)]`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className={`inline-flex w-8 h-8 rounded-lg ${t.bg} border ${t.border} items-center justify-center ${t.text}`}>
                  <Icon size={16} />
                </span>
                <span className={`text-[10px] font-extrabold uppercase tracking-wider ${t.text}`}>
                  {s.label}
                </span>
              </div>
              <p className="text-2xl md:text-3xl font-extrabold text-slate-900 tabular-nums">
                {s.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Filter pills with counts */}
      <div className="flex flex-wrap gap-2">
        {filters.map((f) => {
          const isOn = activeFilter === f.value || (!activeFilter && !f.value);
          const t = f.tone ? TONE_BG[f.tone] : null;
          return (
            <Link
              key={f.value || "all"}
              href={f.value ? `?${filterParam}=${f.value}` : "?"}
              className={`inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.1em] px-4 py-2 rounded-full border transition-all ${
                isOn
                  ? "bg-[#0A1B3A] text-white border-[#0A1B3A] shadow-[0_4px_12px_-2px_rgba(10,27,58,0.25)] ring-2 ring-[#FF5E00]/40"
                  : "bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900"
              }`}
            >
              {t && !isOn && (
                <span className={`w-1.5 h-1.5 rounded-full ${t.dot}`} />
              )}
              <span>{f.label}</span>
              {typeof f.count === "number" && (
                <span className={`inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full text-[10px] font-extrabold tabular-nums ${
                  isOn
                    ? "bg-white/15 text-white"
                    : "bg-slate-100 text-slate-600"
                }`}>
                  {f.count}
                </span>
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
