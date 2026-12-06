import { setRequestLocale, getTranslations } from "next-intl/server";
import ProposeForm, { type ProposeFormLabels } from "@/components/propose/ProposeForm";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "propose" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
  };
}

export default async function ProposerPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const isAr = locale === "ar";
  const t = await getTranslations({ locale, namespace: "propose" });

  const labels: ProposeFormLabels = {
    intro: t("intro"),
    types: {
      evenement: t("types.evenement"),
      activite: t("types.activite"),
      hebergement: t("types.hebergement"),
    },
    proposer: {
      section: t("proposer.section"),
      nom: t("proposer.nom"),
      email: t("proposer.email"),
      tel: t("proposer.tel"),
      nomPlaceholder: t("proposer.nomPlaceholder"),
      emailPlaceholder: t("proposer.emailPlaceholder"),
      telPlaceholder: t("proposer.telPlaceholder"),
      linksSection: t("proposer.linksSection"),
      siteWeb: t("proposer.siteWeb"),
      siteWebPlaceholder: t("proposer.siteWebPlaceholder"),
      instagram: t("proposer.instagram"),
      instagramPlaceholder: t("proposer.instagramPlaceholder"),
      tiktok: t("proposer.tiktok"),
      tiktokPlaceholder: t("proposer.tiktokPlaceholder"),
      facebook: t("proposer.facebook"),
      facebookPlaceholder: t("proposer.facebookPlaceholder"),
    },
    details: {
      section: t("details.section"),
      titre: t("details.titre"),
      titrePlaceholder: t("details.titrePlaceholder"),
      nom: t("details.nom"),
      nomPlaceholder: t("details.nomPlaceholder"),
      description: t("details.description"),
      descriptionPlaceholder: t("details.descriptionPlaceholder"),
      sportType: t("details.sportType"),
      sportTypes: {
        course: t("details.sportTypes.course"),
        randonnee: t("details.sportTypes.randonnee"),
        cyclisme: t("details.sportTypes.cyclisme"),
        natation: t("details.sportTypes.natation"),
        trail: t("details.sportTypes.trail"),
        autre: t("details.sportTypes.autre"),
      },
      niveau: t("details.niveau"),
      niveaux: {
        debutant: t("details.niveaux.debutant"),
        intermediaire: t("details.niveaux.intermediaire"),
        confirme: t("details.niveaux.confirme"),
        expert: t("details.niveaux.expert"),
      },
      dateDebut: t("details.dateDebut"),
      dateInscriptionDebut: t("details.dateInscriptionDebut"),
      dateInscriptionFin: t("details.dateInscriptionFin"),
      lieu: t("details.lieu"),
      lieuPlaceholder: t("details.lieuPlaceholder"),
      zone: t("details.zone"),
      zonePlaceholder: t("details.zonePlaceholder"),
      prix: t("details.prix"),
      prixOptional: t("details.prixOptional"),
      placesMax: t("details.placesMax"),
      placesMaxPlaceholder: t("details.placesMaxPlaceholder"),
      categorie: t("details.categorie"),
      categories: {
        sport: t("details.categories.sport"),
        tourisme: t("details.categories.tourisme"),
      },
      sousCategorie: t("details.sousCategorie"),
      sousCategoriePlaceholder: t("details.sousCategoriePlaceholder"),
      duree: t("details.duree"),
      dureePlaceholder: t("details.dureePlaceholder"),
      typeHebergement: t("details.typeHebergement"),
      typesHebergement: {
        hotel: t("details.typesHebergement.hotel"),
        auberge: t("details.typesHebergement.auberge"),
        motel: t("details.typesHebergement.motel"),
      },
      adresse: t("details.adresse"),
      adressePlaceholder: t("details.adressePlaceholder"),
      tarif: t("details.tarif"),
      chooseOption: t("details.chooseOption"),
      photo: t("details.photo"),
      photoHint: t("details.photoHint"),
      photoChoose: t("details.photoChoose"),
      photoRemove: t("details.photoRemove"),
      photoErrors: {
        tooLarge: t("details.photoErrors.tooLarge"),
        badType: t("details.photoErrors.badType"),
        tooManyRequests: t("details.photoErrors.tooManyRequests"),
        uploadFailed: t("details.photoErrors.uploadFailed"),
        empty: t("details.photoErrors.empty"),
      },
    },
    submit: t("submit"),
    submitting: t("submitting"),
    successTitle: t("successTitle"),
    successDesc: t("successDesc"),
    errorGeneric: t("errorGeneric"),
    errorRateLimit: t("errorRateLimit"),
    errorValidation: t("errorValidation"),
    resetCta: t("resetCta"),
  };

  return (
    <main className="min-h-screen bg-[#F8F9FF] pt-28 pb-20">
      <div className="max-w-5xl mx-auto px-4 lg:px-8">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="block h-px w-8 bg-[#FF5E00]" aria-hidden="true" />
            <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#FF5E00]">
              {t("eyebrow")}
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0A1B3A] tracking-tight leading-[1.1] max-w-3xl">
            {t("title")}
          </h1>
        </div>
        <ProposeForm locale={locale === "ar" ? "ar" : "fr"} isAr={isAr} labels={labels} />
      </div>
    </main>
  );
}
