import type { LucideIcon } from "lucide-react";

interface Props {
  icon: LucideIcon;
  title: string;
  description?: string;
  tone?: "emerald" | "slate" | "amber";
}

const TONE: Record<string, { iconBg: string; iconColor: string; ring: string }> = {
  emerald: { iconBg: "bg-emerald-50", iconColor: "text-emerald-600", ring: "ring-emerald-100" },
  slate:   { iconBg: "bg-slate-50",   iconColor: "text-slate-500",   ring: "ring-slate-100" },
  amber:   { iconBg: "bg-amber-50",   iconColor: "text-amber-600",   ring: "ring-amber-100" },
};

export function AdminEmptyState({ icon: Icon, title, description, tone = "slate" }: Props) {
  const t = TONE[tone];
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-10 md:p-14 text-center shadow-[0_2px_8px_-2px_rgba(10,27,58,0.04)]">
      <div className={`inline-flex w-16 h-16 rounded-2xl items-center justify-center ${t.iconBg} ring-8 ${t.ring} mb-4`}>
        <Icon size={28} className={t.iconColor} />
      </div>
      <h3 className="text-lg font-extrabold text-[#0A1B3A] mb-1">{title}</h3>
      {description && (
        <p className="text-sm text-slate-500 max-w-md mx-auto">{description}</p>
      )}
    </div>
  );
}
