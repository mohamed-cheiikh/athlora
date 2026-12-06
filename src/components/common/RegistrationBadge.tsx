import { useTranslations } from "next-intl";
import type { RegistrationStatus } from "@/lib/registration-status";

interface Props {
  status: RegistrationStatus;
  locale: string;
  size?: "sm" | "md";
}

export function RegistrationBadge({ status, locale, size = "sm" }: Props) {
  const t = useTranslations("common");
  if (status.kind === "none") return null;

  const base = "inline-flex items-center gap-1.5 font-extrabold uppercase tracking-wider rounded-full border";
  const sizeClass = size === "md" ? "text-xs px-3 py-1.5" : "text-[10px] px-2.5 py-1";
  const dot = "w-1.5 h-1.5 rounded-full";

  if (status.kind === "open") {
    return (
      <span className={`${base} ${sizeClass} bg-green-100 text-green-700 border-green-300`}>
        <span className={`${dot} bg-green-500`} />
        {t("registrationOpen")}
      </span>
    );
  }

  if (status.kind === "comingSoon") {
    const date = new Intl.DateTimeFormat(locale === "ar" ? "ar-DZ" : "fr-DZ", {
      day: "numeric", month: "short",
    }).format(status.opensAt);
    return (
      <span className={`${base} ${sizeClass} bg-amber-100 text-amber-800 border-amber-300`}>
        <span className={`${dot} bg-amber-500`} />
        {t("registrationComingSoon")} · {date}
      </span>
    );
  }

  if (status.kind === "closedByDate") {
    return (
      <span className={`${base} ${sizeClass} bg-slate-200 text-slate-700 border-slate-300`}>
        <span className={`${dot} bg-slate-500`} />
        {t("registrationClosed")}
      </span>
    );
  }

  return (
    <span className={`${base} ${sizeClass} bg-red-100 text-red-700 border-red-300`}>
      <span className={`${dot} bg-red-600`} />
      {t("complet")}
    </span>
  );
}
