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
      <span className={`${base} ${sizeClass} bg-red-100 text-red-700 border border-red-300`}>
        <span className="w-1.5 h-1.5 rounded-full bg-red-600" />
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
    <span className={`${base} ${sizeClass} bg-green-100 text-green-700 border border-green-300`}>
      <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
      {label}
    </span>
  );
}
