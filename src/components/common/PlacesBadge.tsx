import { useTranslations } from "next-intl";

interface Props {
  placesRestantes: number | null;
  complet: boolean;
  dernieresPlaces: boolean;
  size?: "sm" | "md" | "lg";
}

export function PlacesBadge({ placesRestantes, complet, dernieresPlaces, size = "sm" }: Props) {
  const t = useTranslations("common");
  if (placesRestantes === null) return null;

  const base = "inline-flex items-center gap-1 font-extrabold uppercase tracking-wider rounded-full";
  const sizeClass =
    size === "lg"
      ? "text-sm px-4 py-2"
      : size === "md"
      ? "text-xs px-3 py-1.5"
      : "text-[10px] px-2.5 py-1";

  if (complet) {
    return (
      <span className={`${base} ${sizeClass} bg-rose-100 text-rose-700 border border-rose-200`}>
        <span className="w-1.5 h-1.5 rounded-full bg-rose-600" />
        {t("complet")}
      </span>
    );
  }

  if (dernieresPlaces) {
    const label =
      placesRestantes === 1
        ? t("placeRestante")
        : t("placesRestantes", { n: placesRestantes });
    return (
      <span className={`${base} ${sizeClass} bg-orange-100 text-orange-700 border border-orange-200 animate-pulse`}>
        🔥 {label}
      </span>
    );
  }

  const label =
    placesRestantes === 1
      ? t("placeRestante")
      : t("placesRestantes", { n: placesRestantes });
  return (
    <span className={`${base} ${sizeClass} bg-emerald-50 text-emerald-700 border border-emerald-200`}>
      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
      {label}
    </span>
  );
}
