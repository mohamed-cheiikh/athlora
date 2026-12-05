import type { ReactNode } from "react";

export type StatusTone = "amber" | "emerald" | "rose" | "slate";

const TONE: Record<StatusTone, {
  bg: string;
  text: string;
  border: string;
  dot: string;
  pulse: boolean;
}> = {
  amber:   { bg: "bg-amber-50",   text: "text-amber-700",   border: "border-amber-200",   dot: "bg-amber-500",   pulse: true  },
  emerald: { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200", dot: "bg-emerald-500", pulse: false },
  rose:    { bg: "bg-rose-50",    text: "text-rose-700",    border: "border-rose-200",    dot: "bg-rose-500",    pulse: false },
  slate:   { bg: "bg-slate-50",   text: "text-slate-600",   border: "border-slate-200",   dot: "bg-slate-400",   pulse: false },
};

interface Props {
  tone: StatusTone;
  children: ReactNode;
  size?: "sm" | "md";
}

export function StatusBadge({ tone, children, size = "sm" }: Props) {
  const t = TONE[tone];
  const sizeCls = size === "md" ? "text-xs px-3 py-1.5" : "text-[10px] px-2.5 py-1";
  return (
    <span className={`inline-flex items-center gap-1.5 font-extrabold uppercase tracking-[0.15em] rounded-full border ${sizeCls} ${t.bg} ${t.text} ${t.border}`}>
      <span className="relative flex w-1.5 h-1.5">
        {t.pulse && (
          <span className={`absolute inset-0 rounded-full ${t.dot} opacity-75 animate-ping`} />
        )}
        <span className={`relative inline-flex w-1.5 h-1.5 rounded-full ${t.dot}`} />
      </span>
      {children}
    </span>
  );
}
