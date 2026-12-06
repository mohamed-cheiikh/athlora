import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { MapPin, Clock, ArrowRight } from "lucide-react";
import type { Activite } from "@/db/schema";
import { pickLocalized } from "@/lib/i18n/pick";
import { PlacesBadge } from "@/components/common/PlacesBadge";
import { RegistrationBadge } from "@/components/common/RegistrationBadge";
import { computeRegistrationStatus } from "@/lib/registration-status";

type ActivityWithPlaces = Activite & {
  placesRestantes?: number | null;
  complet?: boolean;
  dernieresPlaces?: boolean;
};

const CATEGORY_GRADIENT: Record<string, string> = {
  sport:    "from-blue-600 to-indigo-800",
  tourisme: "from-teal-500 to-emerald-800",
};

export async function ActivityCard({ activity, locale }: { activity: ActivityWithPlaces; locale: string }) {
  const t = await getTranslations({ locale });
  const isAr = locale === "ar";
  const titre = pickLocalized(locale, activity.titreFr, activity.titreAr, activity.titreEn);
  const lieu = pickLocalized(locale, activity.lieuFr, activity.lieuAr);
  const duree = pickLocalized(locale, activity.dureeFr ?? "", activity.dureeAr) || null;
  const gradient = CATEGORY_GRADIENT[activity.categoriePrincipale] ?? CATEGORY_GRADIENT.sport;

  const catLabel = activity.categoriePrincipale === "sport"
    ? t("activities.sport")
    : t("activities.tourism");

  const sousCatKey = `activities.subCategories.${activity.sousCategorie}` as "activities.subCategories.course";
  const sousCatLabel = t.has(sousCatKey) ? t(sousCatKey) : activity.sousCategorie;

  return (
    <article className="group bg-white rounded-[22px] border border-slate-200/80 shadow-[0_2px_8px_-2px_rgba(10,27,58,0.05)] hover:shadow-[0_12px_24px_-6px_rgba(10,27,58,0.12)] hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden">
      {/* Visual Header */}
      <div className={`relative h-48 bg-gradient-to-br ${gradient} flex flex-col justify-between p-4`}>
        {activity.image && (
          <img
            src={activity.image}
            alt={titre}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1B3A]/85 via-[#0A1B3A]/15 to-transparent" />

        {/* Top Badges */}
        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-[var(--color-tertiary)] text-white shadow-sm">
            {sousCatLabel}
          </span>
          <span className="text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white border border-white/25">
            {catLabel}
          </span>
        </div>

        {/* Bottom Location Caption */}
        <div className="relative z-10 flex items-center gap-1.5 text-xs font-bold text-white/95">
          <MapPin size={13} className="shrink-0 text-[var(--color-secondary)]" />
          <span className="line-clamp-1">{lieu} • {activity.zone}</span>
        </div>
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col gap-3 flex-1">
        <h3 className="font-extrabold text-[var(--color-primary)] text-base md:text-lg leading-snug line-clamp-2 group-hover:text-[var(--color-secondary)] transition-colors">
          {titre}
        </h3>

        {duree && (
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <Clock size={14} className="shrink-0 text-[var(--color-tertiary)]" />
            <span>{duree}</span>
          </div>
        )}

        {(() => {
          const regStatus = computeRegistrationStatus({
            dateInscriptionDebut: activity.dateInscriptionDebut,
            dateInscriptionFin: activity.dateInscriptionFin,
            placesMax: activity.placesMax,
            placesRestantes: activity.placesRestantes,
          });
          return (
            <div className="flex flex-wrap items-center gap-2">
              {regStatus.kind !== "none" && <RegistrationBadge status={regStatus} locale={locale} />}
              {activity.placesRestantes !== undefined && activity.placesRestantes !== null && regStatus.kind !== "full" && (
                <PlacesBadge
                  placesRestantes={activity.placesRestantes}
                  complet={activity.complet ?? false}
                  dernieresPlaces={activity.dernieresPlaces ?? false}
                />
              )}
            </div>
          );
        })()}

        {/* Footer */}
        <div className="mt-auto pt-4 flex items-center justify-between border-t border-slate-100">
          <span className="text-lg font-extrabold text-[var(--color-secondary)]">
            {activity.prix ? `${activity.prix.toLocaleString()} DA` : t("common.free")}
          </span>
          <Link
            href={`/activites/${activity.slug}` as "/"}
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
