import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import HeroFullscreen from "@/components/home/HeroFullscreen";
import AboutSection from "@/components/home/AboutSection";
import { CityMap } from "@/components/home/CityMap";
import { getCountsByZone } from "@/lib/queries/zones-counts";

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

  const t = await getTranslations({ locale });
  const isAr = locale === "ar";
  const cityCounts = await getCountsByZone();

  return (
    <>
      <HeroFullscreen
        isAr={isAr}
        heroTitle={t("home.heroTitle")}
        heroSubtitle={t("home.heroSubtitle")}
        servicesLabel={t("home.servicesLabel")}
        discover={t("home.discover")}
        services={{
          evenement: {
            title: t("home.serviceEventTitle"),
            desc: t("home.serviceEventDesc"),
          },
          activite: {
            title: t("home.serviceActivityTitle"),
            desc: t("home.serviceActivityDesc"),
          },
          hebergement: {
            title: t("home.serviceStayTitle"),
            desc: t("home.serviceStayDesc"),
          },
        }}
      />
      <CityMap isAr={isAr} locale={locale} cities={cityCounts} />
      <AboutSection locale={locale} />
    </>
  );
}
