import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Calendar, MapPin, Award, ArrowRight } from "lucide-react";
import type { Evenement } from "@/db/schema";
import { pickLocalized } from "@/lib/i18n/pick";
import { PlacesBadge } from "@/components/common/PlacesBadge";
import { RegistrationBadge } from "@/components/common/RegistrationBadge";
import { computeRegistrationStatus } from "@/lib/registration-status";

type EventWithPlaces = Evenement & {
  placesRestantes?: number | null;
  complet?: boolean;
  dernieresPlaces?: boolean;
};

const SPORT_GRADIENT: Record<string, string> = {
  course:    "from-orange-500 to-red-700",
  randonnee: "from-emerald-500 to-teal-800",
  cyclisme:  "from-blue-600 to-indigo-800",
  natation:  "from-cyan-500 to-blue-700",
  trail:     "from-amber-500 to-orange-800",
  autre:     "from-slate-600 to-slate-800",
};

export async function EventCard({ event, locale }: { event: EventWithPlaces; locale: string }) {
  const t = await getTranslations({ locale });
  const isAr = locale === "ar";
  const titre = pickLocalized(locale, event.titreFr, event.titreAr, event.titreEn);
  const lieu = pickLocalized(locale, event.lieuFr, event.lieuAr);
  const isUpcoming = new Date(event.dateDebut) > new Date();
  const gradient = SPORT_GRADIENT[event.sportType] ?? SPORT_GRADIENT.autre;

  const dateStr = new Intl.DateTimeFormat(isAr ? "ar-DZ" : "fr-DZ", {
    day: "numeric", month: "short", year: "numeric",
  }).format(new Date(event.dateDebut));

  const regStatus = computeRegistrationStatus({
    dateInscriptionDebut: event.dateInscriptionDebut,
    dateInscriptionFin: event.dateInscriptionFin,
    placesMax: event.placesMax,
    placesRestantes: event.placesRestantes,
    dateDebut: event.dateDebut,
  });

  return (
    <article className="group bg-white rounded-[22px] border border-slate-200/80 shadow-[0_2px_8px_-2px_rgba(10,27,58,0.05)] hover:shadow-[0_12px_24px_-6px_rgba(10,27,58,0.12)] hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden">
      {/* Visual Header */}
      <div className={`relative h-48 bg-gradient-to-br ${gradient} flex flex-col justify-between p-4`}>
        {event.image && (
          <img
            src={event.image}
            alt={titre}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1B3A]/85 via-[#0A1B3A]/15 to-transparent" />

        {/* Top Badges (Separated Left / Right) */}
        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-[var(--color-secondary)] text-white shadow-sm">
            {t(`enums.sportType.${event.sportType}` as "enums.sportType.course")}
          </span>
          <span
            className={`text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full backdrop-blur-md border ${
              isUpcoming
                ? "bg-emerald-500/25 text-emerald-100 border-emerald-400/40"
                : "bg-black/50 text-white/80 border-white/20"
            }`}
          >
            {isUpcoming ? t("common.upcoming") : t("common.past")}
          </span>
        </div>

        {/* Bottom Location Caption */}
        <div className="relative z-10 flex items-center gap-1.5 text-xs font-bold text-white/95">
          <MapPin size={13} className="shrink-0 text-[var(--color-secondary)]" />
          <span className="line-clamp-1">{lieu} • {event.zone}</span>
        </div>
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col gap-3 flex-1">
        <h3 className="font-extrabold text-[var(--color-primary)] text-base md:text-lg leading-snug line-clamp-2 group-hover:text-[var(--color-secondary)] transition-colors">
          {titre}
        </h3>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-semibold text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <Calendar size={14} className="shrink-0 text-[var(--color-tertiary)]" />
            <bdi dir="ltr">{dateStr}</bdi>
          </span>
          {event.niveau && (
            <span className="inline-flex items-center gap-1.5">
              <Award size={14} className="shrink-0 text-[var(--color-secondary)]" />
              {t(`enums.niveau.${event.niveau}` as "enums.niveau.debutant")}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {regStatus.kind !== "none" && <RegistrationBadge status={regStatus} locale={locale} />}
          {isUpcoming && event.placesRestantes !== undefined && event.placesRestantes !== null && regStatus.kind !== "full" && (
            <PlacesBadge
              placesRestantes={event.placesRestantes}
              complet={event.complet ?? false}
              dernieresPlaces={event.dernieresPlaces ?? false}
            />
          )}
        </div>

        {/* Footer */}
        <div className="mt-auto pt-4 flex items-center justify-between border-t border-slate-100">
          <div>
            <span className="text-lg font-extrabold text-[var(--color-secondary)]">
              {event.prix ? `${event.prix.toLocaleString()} DA` : t("common.free")}
            </span>
          </div>
          <Link
            href={`/evenements/${event.slug}` as "/"}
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
