import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { MapPin, Wifi, Car, Waves, Utensils, Wind, Coffee, Dumbbell, Sparkles, ArrowRight } from "lucide-react";
import type { Hebergement } from "@/db/schema";
import { pickLocalized } from "@/lib/i18n/pick";

const TYPE_GRADIENT: Record<string, string> = {
  hotel:   "from-amber-500 to-orange-800",
  auberge: "from-emerald-500 to-teal-800",
  motel:   "from-sky-500 to-indigo-800",
};

const AMENITY_ICON: Record<string, React.ReactNode> = {
  wifi:            <Wifi size={12} />,
  parking:         <Car size={12} />,
  piscine:         <Waves size={12} />,
  restaurant:      <Utensils size={12} />,
  clim:            <Wind size={12} />,
  petit_dejeuner:  <Coffee size={12} />,
  salle_sport:     <Dumbbell size={12} />,
  spa:             <Sparkles size={12} />,
};

export async function StayCard({ stay, locale }: { stay: Hebergement; locale: string }) {
  const t = await getTranslations({ locale });
  const isAr = locale === "ar";
  const nom = pickLocalized(locale, stay.nomFr, stay.nomAr, stay.nomEn);
  const gradient = TYPE_GRADIENT[stay.type] ?? TYPE_GRADIENT.hotel;
  const typeLabel = t(`stays.${stay.type}` as "stays.hotel");
  const amenities = (stay.commodites ?? []).slice(0, 3);

  return (
    <article className="group bg-white rounded-[22px] border border-slate-200/80 shadow-[0_2px_8px_-2px_rgba(10,27,58,0.05)] hover:shadow-[0_12px_24px_-6px_rgba(10,27,58,0.12)] hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden">
      {/* Visual Header */}
      <div className={`relative h-48 bg-gradient-to-br ${gradient} flex flex-col justify-between p-4`}>
        {stay.image && (
          <img
            src={stay.image}
            alt={nom}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1B3A]/85 via-[#0A1B3A]/15 to-transparent" />

        {/* Top Badges */}
        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-amber-500 text-white shadow-sm">
            {typeLabel}
          </span>
          <span className="text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white border border-white/25">
            {stay.zone}
          </span>
        </div>

        {/* Bottom Location Caption */}
        <div className="relative z-10 flex items-center gap-1.5 text-xs font-bold text-white/95">
          <MapPin size={13} className="shrink-0 text-[var(--color-secondary)]" />
          <span className="line-clamp-1">{stay.adresse}</span>
        </div>
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col gap-3 flex-1">
        <h3 className="font-extrabold text-[var(--color-primary)] text-base md:text-lg leading-snug line-clamp-2 group-hover:text-[var(--color-secondary)] transition-colors">
          {nom}
        </h3>

        {amenities.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {amenities.map((key) => (
              <span
                key={key}
                className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[var(--color-surface-container-low)] text-[var(--color-primary)] border border-[var(--color-surface-container-high)]"
              >
                {AMENITY_ICON[key]}
                {t(`stays.amenitiesList.${key}` as "stays.amenitiesList.wifi")}
              </span>
            ))}
          </div>
        )}

        {/* Footer */}
        <div className="mt-auto pt-4 flex items-center justify-between border-t border-slate-100">
          <span className="text-lg font-extrabold text-[var(--color-secondary)]">
            {stay.tarifIndicatif
              ? `${stay.tarifIndicatif.toLocaleString()} DA${t("common.perNight")}`
              : t("common.from")}
          </span>
          <Link
            href={`/hebergements/${stay.slug}` as "/"}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--color-primary)] text-white text-xs font-extrabold hover:bg-[var(--color-secondary)] transition-colors shadow-sm"
          >
            <span>{t("common.seeDetails")}</span>
            <ArrowRight size={13} className={isAr ? "rotate-180" : ""} />
          </Link>
        </div>
      </div>
    </article>
  );
}
