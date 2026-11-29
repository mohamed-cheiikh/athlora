import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getEvenementsALaUne } from "@/lib/queries/evenements";
import { getActivitesSport, getActivitesTourisme } from "@/lib/queries/activites";
import { getHebergementsAccueil } from "@/lib/queries/hebergements";
import { EventCard } from "@/components/cards/EventCard";
import { ActivityCard } from "@/components/cards/ActivityCard";
import { StayCard } from "@/components/cards/StayCard";
import { HeroCarousel, type CarouselSlide } from "@/components/home/HeroCarousel";
import { QuickSearchBar } from "@/components/home/QuickSearchBar";
import { FadeIn, FadeInStagger, FadeInItem } from "@/components/home/FadeIn";
import { Mountain, Heart, Users, Calendar, MapPin, Sparkles, ArrowRight } from "lucide-react";

const SPORT_GRADIENT: Record<string, string> = {
  course: "from-orange-400 to-red-600",
  randonnee: "from-emerald-500 to-teal-700",
  cyclisme: "from-blue-500 to-indigo-700",
  natation: "from-cyan-400 to-blue-600",
  trail: "from-amber-500 to-orange-800",
  autre: "from-slate-400 to-slate-600",
};

const ACTIVITY_GRADIENT: Record<string, string> = {
  sport: "from-teal-500 to-emerald-700",
  tourisme: "from-purple-500 to-indigo-700",
};

const STAY_GRADIENT: Record<string, string> = {
  hotel: "from-amber-500 to-orange-700",
  auberge: "from-green-500 to-emerald-700",
  motel: "from-sky-400 to-indigo-600",
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "seo" });
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://athlora.com";
  return {
    title: t("siteTitle"),
    description: t("siteDescription"),
    alternates: {
      canonical: locale === "ar" ? `${base}/ar` : base,
      languages: { fr: base, ar: `${base}/ar`, "x-default": base },
    },
  };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [t, featuredEvents, sportActivities, tourismActivities, stays] = await Promise.all([
    getTranslations({ locale }),
    getEvenementsALaUne(6).catch(() => []),
    getActivitesSport(6).catch(() => []),
    getActivitesTourisme(4).catch(() => []),
    getHebergementsAccueil(5).catch(() => []),
  ]);

  const isAr = locale === "ar";

  // ── Build carousel slides ──────────────────────────────────────
  const eventSlides: CarouselSlide[] = featuredEvents.map((e) => ({
    id: e.id,
    titre: isAr && e.titreAr ? e.titreAr : e.titreFr,
    lieu: isAr && e.lieuAr ? e.lieuAr : e.lieuFr,
    zone: e.zone,
    image: e.image,
    href: `/evenements/${e.slug}`,
    gradient: SPORT_GRADIENT[e.sportType] ?? SPORT_GRADIENT.autre,
    category: "evenement",
  }));

  const activitySlides: CarouselSlide[] = [...sportActivities, ...tourismActivities].map((a) => ({
    id: a.id,
    titre: isAr && a.titreAr ? a.titreAr : a.titreFr,
    lieu: isAr && a.lieuAr ? a.lieuAr : a.lieuFr,
    zone: a.zone,
    image: a.image,
    href: `/activites/${a.slug}`,
    gradient: ACTIVITY_GRADIENT[a.categoriePrincipale] ?? ACTIVITY_GRADIENT.sport,
    category: "activite",
  }));

  const staySlides: CarouselSlide[] = stays.map((s) => ({
    id: s.id,
    titre: isAr && s.nomAr ? s.nomAr : s.nomFr,
    lieu: s.adresse,
    zone: s.zone,
    image: s.image,
    href: `/hebergements/${s.slug}`,
    gradient: STAY_GRADIENT[s.type] ?? STAY_GRADIENT.hotel,
    category: "hebergement",
  }));

  const values = [
    { icon: <Heart className="w-6 h-6 text-[var(--color-secondary)]" />, titleKey: "home.value1Title" as const, descKey: "home.value1Desc" as const },
    { icon: <Mountain className="w-6 h-6 text-[var(--color-secondary)]" />, titleKey: "home.value2Title" as const, descKey: "home.value2Desc" as const },
    { icon: <Users className="w-6 h-6 text-[var(--color-secondary)]" />, titleKey: "home.value3Title" as const, descKey: "home.value3Desc" as const },
  ];

  const topEvent = featuredEvents[0] ?? null;

  return (
    <>
      {/* ── Hero Split v2 Pro ─────────────────────────────────────────── */}
      <section className="relative bg-[var(--color-primary)] overflow-hidden">
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{ backgroundImage: "radial-gradient(circle at 20% 45%, #FF5E00 0%, transparent 45%), radial-gradient(circle at 85% 20%, #2563EB 0%, transparent 40%)" }}
        />
        <div className="relative max-w-7xl mx-auto px-4 lg:px-[var(--spacing-margin)] py-14 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Colonne Gauche : Titre + Search Bar + CTA */}
          <div className="lg:col-span-7 flex flex-col gap-6 items-start">
            <FadeIn direction="none" delay={0.1}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-[var(--color-secondary)] animate-pulse" />
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-[var(--color-secondary)]">
                  Alger • Oran • Mostaganem
                </span>
              </div>
            </FadeIn>

            <FadeIn direction="up" delay={0.15}>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] tracking-tight max-w-2xl">
                {t("home.heroTitle")}
              </h1>
            </FadeIn>

            <FadeIn direction="up" delay={0.25}>
              <p className="text-base md:text-lg text-slate-300 max-w-xl leading-relaxed">
                {t("home.heroSubtitle")}
              </p>
            </FadeIn>

            {/* Barre de recherche rapide v2 Pro */}
            <FadeIn direction="up" delay={0.35} className="w-full pt-1">
              <QuickSearchBar locale={locale} />
            </FadeIn>

            <FadeIn direction="up" delay={0.45}>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/evenements"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 border border-white/20 text-white font-bold text-xs sm:text-sm hover:bg-white/20 transition-colors backdrop-blur-sm"
                >
                  {t("home.discoverEvents")}
                </Link>
                <Link
                  href="/activites"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 border border-white/20 text-white font-bold text-xs sm:text-sm hover:bg-white/20 transition-colors backdrop-blur-sm"
                >
                  {t("home.exploreActivities")}
                </Link>
              </div>
            </FadeIn>
          </div>

          {/* Colonne Droite : Carte Vedette "À la une" */}
          <div className="lg:col-span-5">
            <FadeIn direction="up" delay={0.3}>
              {topEvent ? (
                <div className="rounded-3xl bg-[#11254D]/90 backdrop-blur-xl border border-white/15 p-5 shadow-2xl flex flex-col gap-4">
                  <div className="relative h-44 rounded-2xl overflow-hidden bg-gradient-to-br from-[#163266] to-[#0A1B3A] flex flex-col justify-between p-4">
                    {topEvent.image && (
                      <img
                        src={topEvent.image}
                        alt={isAr && topEvent.titreAr ? topEvent.titreAr : topEvent.titreFr}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A1B3A]/90 via-[#0A1B3A]/20 to-transparent" />
                    <div className="relative z-10 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[var(--color-secondary)] text-white text-[10px] font-extrabold uppercase tracking-wider shadow-sm">
                        <Sparkles size={11} />
                        {t("common.featured")}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-[10px] font-extrabold uppercase tracking-wider backdrop-blur-sm">
                        {topEvent.zone}
                      </span>
                    </div>
                    <div className="relative z-10 flex items-center gap-1.5 text-xs font-bold text-slate-200">
                      <MapPin size={13} className="text-[var(--color-secondary)] shrink-0" />
                      <span className="truncate">{isAr && topEvent.lieuAr ? topEvent.lieuAr : topEvent.lieuFr}</span>
                    </div>
                  </div>

                  <div className="space-y-2 px-1">
                    <h2 className="text-lg md:text-xl font-extrabold text-white leading-snug line-clamp-2">
                      {isAr && topEvent.titreAr ? topEvent.titreAr : topEvent.titreFr}
                    </h2>
                    <div className="flex items-center gap-3 text-xs text-slate-300 font-semibold">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar size={13} className="text-[var(--color-secondary)]" />
                        <bdi dir="ltr">
                          {new Intl.DateTimeFormat(isAr ? "ar-DZ" : "fr-DZ", { day: "numeric", month: "short", year: "numeric" }).format(new Date(topEvent.dateDebut))}
                        </bdi>
                      </span>
                      <span>•</span>
                      <span>{t(`enums.sportType.${topEvent.sportType}` as "enums.sportType.course")}</span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between px-1">
                    <div>
                      <span className="text-xl font-extrabold text-[var(--color-secondary)]">
                        {topEvent.prix ? `${topEvent.prix.toLocaleString()} DA` : t("common.free")}
                      </span>
                    </div>
                    <Link
                      href={`/evenements/${topEvent.slug}` as "/"}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[var(--color-primary)] text-xs font-extrabold hover:bg-slate-100 transition-colors shadow-sm"
                    >
                      <span>{t("common.seeDetails")}</span>
                      <ArrowRight size={14} className={isAr ? "rotate-180" : ""} />
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="rounded-3xl bg-[#11254D]/90 backdrop-blur-xl border border-white/15 p-6 shadow-2xl flex flex-col gap-4">
                  <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[var(--color-secondary)]">
                    <Sparkles size={14} />
                    <span>{isAr ? "منصة أتلور" : "Plateforme Athlora"}</span>
                  </div>
                  <p className="text-xl font-extrabold text-white leading-snug">
                    {isAr ? "اكتشف أفضل المسارات والأنشطة الرياضية في الجزائر" : "Trails côtiers, sports nautiques et hébergements labellisés"}
                  </p>
                  <div className="grid grid-cols-3 gap-3 pt-2">
                    <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
                      <p className="text-xl font-extrabold text-[var(--color-secondary)]">3</p>
                      <p className="text-[11px] text-slate-300 font-semibold">{isAr ? "ولايات" : "Wilayas"}</p>
                    </div>
                    <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
                      <p className="text-xl font-extrabold text-blue-400">24h</p>
                      <p className="text-[11px] text-slate-300 font-semibold">{isAr ? "تأكيد" : "Réponse"}</p>
                    </div>
                    <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
                      <p className="text-xl font-extrabold text-emerald-400">100%</p>
                      <p className="text-[11px] text-slate-300 font-semibold">{isAr ? "موثوق" : "Certifié"}</p>
                    </div>
                  </div>
                </div>
              )}
            </FadeIn>
          </div>
        </div>

        {/* ── Photo carousel by category ───────────────────────────── */}
        <HeroCarousel
          slides={{
            evenements: eventSlides,
            activites: activitySlides,
            hebergements: staySlides,
          }}
          labels={{
            evenements: t("admin.events"),
            activites: t("admin.activities"),
            hebergements: t("admin.stays"),
            discover: t("common.seeDetails"),
          }}
          dir={isAr ? "rtl" : "ltr"}
        />
      </section>

      {/* ── Événements à la une ─────────────────────────────────────── */}
      {featuredEvents.length > 0 && (
        <section className="py-16 md:py-20 max-w-7xl mx-auto px-4 lg:px-[var(--spacing-margin)]">
          <FadeIn direction="left">
            <SectionHeader
              title={t("home.featuredEvents")}
              linkHref="/evenements"
              linkLabel={t("home.seeAllEvents")}
            />
          </FadeIn>
          <FadeInStagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8" staggerDelay={0.08}>
            {featuredEvents.slice(0, 3).map((event) => (
              <FadeInItem key={event.id}>
                <EventCard event={event} locale={locale} />
              </FadeInItem>
            ))}
          </FadeInStagger>
        </section>
      )}

      {/* ── Activités sportives ─────────────────────────────────────── */}
      {sportActivities.length > 0 && (
        <section className="py-16 md:py-20 bg-[var(--color-surface-container-low)]">
          <div className="max-w-7xl mx-auto px-4 lg:px-[var(--spacing-margin)]">
            <FadeIn direction="left">
              <SectionHeader
                title={t("home.sportActivities")}
                linkHref="/activites"
                linkLabel={t("home.seeAll")}
              />
            </FadeIn>
            <FadeInStagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8" staggerDelay={0.07}>
              {sportActivities.slice(0, 4).map((act) => (
                <FadeInItem key={act.id}>
                  <ActivityCard activity={act} locale={locale} />
                </FadeInItem>
              ))}
            </FadeInStagger>
          </div>
        </section>
      )}

      {/* ── Activités touristiques ──────────────────────────────────── */}
      {tourismActivities.length > 0 && (
        <section className="py-16 md:py-20 max-w-7xl mx-auto px-4 lg:px-[var(--spacing-margin)]">
          <FadeIn direction="left">
            <SectionHeader
              title={t("home.tourismActivities")}
              linkHref="/activites"
              linkLabel={t("home.seeAll")}
            />
          </FadeIn>
          <FadeInStagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8" staggerDelay={0.07}>
            {tourismActivities.map((act) => (
              <FadeInItem key={act.id}>
                <ActivityCard activity={act} locale={locale} />
              </FadeInItem>
            ))}
          </FadeInStagger>
        </section>
      )}

      {/* ── Hébergements ────────────────────────────────────────────── */}
      {stays.length > 0 && (
        <section className="py-16 md:py-20 bg-[var(--color-surface-container-low)]">
          <div className="max-w-7xl mx-auto px-4 lg:px-[var(--spacing-margin)]">
            <FadeIn direction="left">
              <SectionHeader
                title={t("home.ourStays")}
                linkHref="/hebergements"
                linkLabel={t("home.seeAllStays")}
              />
            </FadeIn>
            <FadeInStagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8" staggerDelay={0.08}>
              {stays.slice(0, 3).map((stay) => (
                <FadeInItem key={stay.id}>
                  <StayCard stay={stay} locale={locale} />
                </FadeInItem>
              ))}
            </FadeInStagger>
          </div>
        </section>
      )}

      {/* ── Valeurs ─────────────────────────────────────────────────── */}
      <section className="py-16 md:py-20 max-w-7xl mx-auto px-4 lg:px-[var(--spacing-margin)]">
        <FadeIn direction="left">
          <SectionHeader title={t("home.ourValues")} />
        </FadeIn>
        <FadeInStagger className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8" staggerDelay={0.1}>
          {values.map(({ icon, titleKey, descKey }) => (
            <FadeInItem key={titleKey}>
              <div className="rounded-2xl border border-[var(--color-outline-variant)] bg-[var(--color-surface)] p-6 flex flex-col gap-3 hover:shadow-md transition-shadow duration-300">
                <div className="w-12 h-12 rounded-xl bg-[var(--color-secondary)]/10 flex items-center justify-center">
                  {icon}
                </div>
                <h3 className="font-extrabold text-[var(--color-on-surface)] text-lg">
                  {t(titleKey)}
                </h3>
                <p className="text-sm text-[var(--color-on-surface-variant)] leading-relaxed">
                  {t(descKey)}
                </p>
              </div>
            </FadeInItem>
          ))}
        </FadeInStagger>
      </section>
    </>
  );
}

function SectionHeader({
  title,
  linkHref,
  linkLabel,
}: {
  title: string;
  linkHref?: string;
  linkLabel?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <div className="w-1 h-7 rounded-full bg-[var(--color-secondary)]" />
        <h2 className="text-2xl font-extrabold text-[var(--color-on-surface)]">{title}</h2>
      </div>
      {linkHref && linkLabel && (
        <Link
          href={linkHref as "/"}
          className="text-sm font-bold text-[var(--color-secondary)] hover:underline"
        >
          {linkLabel} →
        </Link>
      )}
    </div>
  );
}
