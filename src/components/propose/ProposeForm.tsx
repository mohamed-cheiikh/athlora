"use client";

import { useState, useActionState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Trophy, Compass, Home, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { proposeAction, type ProposeState } from "@/lib/actions/public/propose";
import ImageUpload from "./ImageUpload";

type Type = "evenement" | "activite" | "hebergement";

type TypeConfig = {
  key: Type;
  color: string;
  Icon: typeof Trophy;
};

const TYPES: TypeConfig[] = [
  { key: "evenement", color: "#FF5E00", Icon: Trophy },
  { key: "activite", color: "#2563EB", Icon: Compass },
  { key: "hebergement", color: "#0A1B3A", Icon: Home },
];

export type ProposeFormLabels = {
  intro: string;
  types: Record<Type, string>;
  proposer: {
    section: string;
    nom: string;
    email: string;
    tel: string;
    nomPlaceholder: string;
    emailPlaceholder: string;
    telPlaceholder: string;
    linksSection: string;
    siteWeb: string;
    siteWebPlaceholder: string;
    instagram: string;
    instagramPlaceholder: string;
    tiktok: string;
    tiktokPlaceholder: string;
    facebook: string;
    facebookPlaceholder: string;
  };
  details: {
    section: string;
    titre: string;
    titrePlaceholder: string;
    nom: string;
    nomPlaceholder: string;
    description: string;
    descriptionPlaceholder: string;
    sportType: string;
    sportTypes: Record<string, string>;
    niveau: string;
    niveaux: Record<string, string>;
    dateDebut: string;
    dateInscriptionDebut: string;
    dateInscriptionFin: string;
    lieu: string;
    lieuPlaceholder: string;
    zone: string;
    zonePlaceholder: string;
    prix: string;
    prixOptional: string;
    placesMax: string;
    placesMaxPlaceholder: string;
    categorie: string;
    categories: Record<string, string>;
    sousCategorie: string;
    sousCategoriePlaceholder: string;
    duree: string;
    dureePlaceholder: string;
    typeHebergement: string;
    typesHebergement: Record<string, string>;
    adresse: string;
    adressePlaceholder: string;
    tarif: string;
    chooseOption: string;
    photo: string;
    photoHint: string;
    photoChoose: string;
    photoRemove: string;
    photoErrors: {
      tooLarge: string;
      badType: string;
      tooManyRequests: string;
      uploadFailed: string;
      empty: string;
    };
  };
  submit: string;
  submitting: string;
  successTitle: string;
  successDesc: string;
  errorGeneric: string;
  errorRateLimit: string;
  errorValidation: string;
  resetCta: string;
};

type Props = {
  locale: "fr" | "ar";
  isAr: boolean;
  labels: ProposeFormLabels;
};

const SPORT_TYPES = ["course", "randonnee", "cyclisme", "natation", "trail", "autre"] as const;
const NIVEAUX = ["debutant", "intermediaire", "confirme", "expert"] as const;
const ACT_CATEGORIES = ["sport", "tourisme"] as const;
const HEB_TYPES = ["hotel", "auberge", "motel"] as const;

export default function ProposeForm({ locale, isAr, labels }: Props) {
  const [active, setActive] = useState<Type>("evenement");
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [state, formAction, isPending] = useActionState<ProposeState, FormData>(proposeAction, null);

  const activeConfig = TYPES.find((t) => t.key === active)!;
  const accent = activeConfig.color;

  if (state?.success) {
    return (
      <div
        className="rounded-2xl border bg-white p-10 text-center shadow-sm"
        style={{ borderColor: accent }}
      >
        <div
          className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full"
          style={{ backgroundColor: `${accent}1A` }}
        >
          <CheckCircle2 size={32} style={{ color: accent }} />
        </div>
        <h2 className="text-2xl font-extrabold text-[#0A1B3A] mb-2">{labels.successTitle}</h2>
        <p className="text-[#475569] leading-relaxed mb-6 max-w-md mx-auto">{labels.successDesc}</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-extrabold uppercase tracking-wider text-white transition-transform hover:-translate-y-0.5"
          style={{ backgroundColor: accent }}
        >
          {labels.resetCta}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Intro */}
      <p className="text-base md:text-lg text-[#475569] leading-relaxed max-w-3xl">
        {labels.intro}
      </p>

      {/* 3 boutons type */}
      <div className="flex gap-1.5 p-1.5 rounded-full bg-[#F1F5F9] border border-[#E2E8F0] w-fit max-w-full overflow-x-auto">
        {TYPES.map(({ key, color, Icon }) => {
          const isOn = active === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setActive(key)}
              className={`relative flex items-center gap-2 px-4 md:px-6 py-2.5 md:py-3 rounded-full text-[11px] md:text-xs font-extrabold uppercase tracking-[0.1em] whitespace-nowrap transition-colors ${
                isOn ? "text-white" : "text-[#64748B] hover:text-[#0A1B3A]"
              }`}
            >
              {isOn && (
                <motion.span
                  layoutId="propose-active-pill"
                  className="absolute inset-0 rounded-full"
                  style={{ backgroundColor: color }}
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                />
              )}
              <span className="relative flex items-center gap-2">
                <Icon size={14} />
                {labels.types[key]}
              </span>
            </button>
          );
        })}
      </div>

      <form action={formAction} className="space-y-8">
        <input type="hidden" name="type" value={active} />
        <input type="hidden" name="locale" value={locale} />
        <input type="hidden" name="imageUrl" value={imageUrl ?? ""} />
        <input type="text" name="_hp" tabIndex={-1} autoComplete="off" className="hidden" />

        {/* Erreur globale */}
        {state && !state.success && (
          <div className="flex items-start gap-3 p-4 rounded-xl bg-red-50 border border-red-200">
            <AlertCircle size={18} className="text-red-600 shrink-0 mt-0.5" />
            <p className="text-sm text-red-700">
              {state.error === "tooManyRequests"
                ? labels.errorRateLimit
                : state.error === "validationFailed"
                ? labels.errorValidation
                : labels.errorGeneric}
            </p>
          </div>
        )}

        {/* Section proposer */}
        <section
          className="rounded-2xl bg-white border border-[#E2E8F0] p-6 md:p-7 transition-colors"
          style={{ borderTopColor: accent, borderTopWidth: 4 }}
        >
          <SectionLabel color={accent}>{labels.proposer.section}</SectionLabel>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5">
            <Field label={labels.proposer.nom} required>
              <input
                type="text"
                name="proposerNom"
                required
                autoComplete="name"
                placeholder={labels.proposer.nomPlaceholder}
                className="w-full px-4 py-2.5 rounded-xl border border-[#E2E8F0] bg-white text-sm focus:outline-none focus:ring-2"
                style={{ ["--tw-ring-color" as string]: accent }}
              />
            </Field>
            <Field label={labels.proposer.email} required>
              <input
                type="email"
                name="proposerEmail"
                required
                autoComplete="email"
                placeholder={labels.proposer.emailPlaceholder}
                className="w-full px-4 py-2.5 rounded-xl border border-[#E2E8F0] bg-white text-sm focus:outline-none focus:ring-2"
                style={{ ["--tw-ring-color" as string]: accent }}
                dir="ltr"
              />
            </Field>
            <Field label={labels.proposer.tel} required>
              <input
                type="tel"
                name="proposerTel"
                required
                autoComplete="tel"
                placeholder={labels.proposer.telPlaceholder}
                className="w-full px-4 py-2.5 rounded-xl border border-[#E2E8F0] bg-white text-sm focus:outline-none focus:ring-2"
                style={{ ["--tw-ring-color" as string]: accent }}
                dir="ltr"
              />
            </Field>
          </div>

          {/* Liens (optionnel) */}
          <div className="mt-6">
            <SectionLabel color={accent}>{labels.proposer.linksSection}</SectionLabel>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
              <Field label={labels.proposer.siteWeb}>
                <input
                  type="url"
                  name="siteWeb"
                  placeholder={labels.proposer.siteWebPlaceholder}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#E2E8F0] bg-white text-sm focus:outline-none focus:ring-2"
                  style={{ ["--tw-ring-color" as string]: accent }}
                  dir="ltr"
                />
              </Field>
              <Field label={labels.proposer.instagram}>
                <input
                  type="url"
                  name="instagram"
                  placeholder={labels.proposer.instagramPlaceholder}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#E2E8F0] bg-white text-sm focus:outline-none focus:ring-2"
                  style={{ ["--tw-ring-color" as string]: accent }}
                  dir="ltr"
                />
              </Field>
              <Field label={labels.proposer.tiktok}>
                <input
                  type="url"
                  name="tiktok"
                  placeholder={labels.proposer.tiktokPlaceholder}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#E2E8F0] bg-white text-sm focus:outline-none focus:ring-2"
                  style={{ ["--tw-ring-color" as string]: accent }}
                  dir="ltr"
                />
              </Field>
              <Field label={labels.proposer.facebook}>
                <input
                  type="url"
                  name="facebook"
                  placeholder={labels.proposer.facebookPlaceholder}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#E2E8F0] bg-white text-sm focus:outline-none focus:ring-2"
                  style={{ ["--tw-ring-color" as string]: accent }}
                  dir="ltr"
                />
              </Field>
            </div>
          </div>
        </section>

        {/* Section détails */}
        <section
          className="rounded-2xl bg-white border border-[#E2E8F0] p-6 md:p-7 transition-colors"
          style={{ borderTopColor: accent, borderTopWidth: 4 }}
        >
          <SectionLabel color={accent}>{labels.details.section}</SectionLabel>

          <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
            <ImageUpload
              accent={accent}
              label={labels.details.photo}
              hint={labels.details.photoHint}
              chooseCta={labels.details.photoChoose}
              removeCta={labels.details.photoRemove}
              isAr={isAr}
              errorLabels={labels.details.photoErrors}
              onChange={setImageUrl}
            />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              {active === "evenement" && (
                <EventFields labels={labels.details} accent={accent} />
              )}
              {active === "activite" && (
                <ActivityFields labels={labels.details} accent={accent} />
              )}
              {active === "hebergement" && (
                <StayFields labels={labels.details} accent={accent} />
              )}
            </motion.div>
          </AnimatePresence>
        </section>

        {/* Submit */}
        <div className={`flex ${isAr ? "justify-start" : "justify-end"}`}>
          <button
            type="submit"
            disabled={isPending}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-extrabold uppercase tracking-[0.1em] text-white transition-all hover:-translate-y-0.5 disabled:opacity-60 disabled:translate-y-0 shadow-lg"
            style={{ backgroundColor: accent, boxShadow: `0 10px 24px -8px ${accent}66` }}
          >
            {isPending ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                {labels.submitting}
              </>
            ) : (
              labels.submit
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

function SectionLabel({ color, children }: { color: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span className="block h-px w-6" style={{ backgroundColor: color }} />
      <span className="text-[10px] font-extrabold uppercase tracking-[0.2em]" style={{ color }}>
        {children}
      </span>
    </div>
  );
}

function Field({
  label,
  required,
  full,
  children,
}: {
  label: string;
  required?: boolean;
  full?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className={`block ${full ? "md:col-span-2" : ""}`}>
      <span className="text-xs font-extrabold uppercase tracking-wider text-[#64748B] block mb-1.5">
        {label}
        {required && <span className="text-[#FF5E00] ms-1">*</span>}
      </span>
      {children}
    </label>
  );
}

function inputCls() {
  return "w-full px-4 py-2.5 rounded-xl border border-[#E2E8F0] bg-white text-sm focus:outline-none focus:ring-2" as const;
}
function ringStyle(accent: string) {
  return { ["--tw-ring-color" as string]: accent };
}

function EventFields({
  labels,
  accent,
}: {
  labels: ProposeFormLabels["details"];
  accent: string;
}) {
  return (
    <>
      <Field label={labels.titre} required full>
        <input
          type="text"
          name="titre"
          required
          placeholder={labels.titrePlaceholder}
          className={inputCls()}
          style={ringStyle(accent)}
        />
      </Field>
      <Field label={labels.description} required full>
        <textarea
          name="description"
          required
          rows={4}
          placeholder={labels.descriptionPlaceholder}
          className={`${inputCls()} resize-y`}
          style={ringStyle(accent)}
        />
      </Field>
      <Field label={labels.sportType} required>
        <select name="sportType" required className={inputCls()} style={ringStyle(accent)}>
          <option value="">{labels.chooseOption}</option>
          {SPORT_TYPES.map((s) => (
            <option key={s} value={s}>
              {labels.sportTypes[s]}
            </option>
          ))}
        </select>
      </Field>
      <Field label={labels.niveau}>
        <select name="niveau" className={inputCls()} style={ringStyle(accent)}>
          <option value="">{labels.chooseOption}</option>
          {NIVEAUX.map((n) => (
            <option key={n} value={n}>
              {labels.niveaux[n]}
            </option>
          ))}
        </select>
      </Field>
      <Field label={labels.dateDebut} required>
        <input
          type="date"
          name="dateDebut"
          required
          className={inputCls()}
          style={ringStyle(accent)}
        />
      </Field>
      <Field label={labels.dateInscriptionDebut}>
        <input
          type="date"
          name="dateInscriptionDebut"
          className={inputCls()}
          style={ringStyle(accent)}
        />
      </Field>
      <Field label={labels.dateInscriptionFin}>
        <input
          type="date"
          name="dateInscriptionFin"
          className={inputCls()}
          style={ringStyle(accent)}
        />
      </Field>
      <Field label={`${labels.prix} ${labels.prixOptional}`}>
        <input
          type="number"
          name="prix"
          min={0}
          placeholder="DA"
          className={inputCls()}
          style={ringStyle(accent)}
        />
      </Field>
      <Field label={`${labels.placesMax} ${labels.prixOptional}`}>
        <input
          type="number"
          name="placesMax"
          min={1}
          placeholder={labels.placesMaxPlaceholder}
          className={inputCls()}
          style={ringStyle(accent)}
        />
      </Field>
      <Field label={labels.lieu} required full>
        <input
          type="text"
          name="lieu"
          required
          placeholder={labels.lieuPlaceholder}
          className={inputCls()}
          style={ringStyle(accent)}
        />
      </Field>
      <Field label={labels.zone} required full>
        <input
          type="text"
          name="zone"
          required
          placeholder={labels.zonePlaceholder}
          className={inputCls()}
          style={ringStyle(accent)}
        />
      </Field>
    </>
  );
}

function ActivityFields({
  labels,
  accent,
}: {
  labels: ProposeFormLabels["details"];
  accent: string;
}) {
  return (
    <>
      <Field label={labels.titre} required full>
        <input
          type="text"
          name="titre"
          required
          placeholder={labels.titrePlaceholder}
          className={inputCls()}
          style={ringStyle(accent)}
        />
      </Field>
      <Field label={labels.description} required full>
        <textarea
          name="description"
          required
          rows={4}
          placeholder={labels.descriptionPlaceholder}
          className={`${inputCls()} resize-y`}
          style={ringStyle(accent)}
        />
      </Field>
      <Field label={labels.categorie} required>
        <select
          name="categoriePrincipale"
          required
          className={inputCls()}
          style={ringStyle(accent)}
        >
          <option value="">{labels.chooseOption}</option>
          {ACT_CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {labels.categories[c]}
            </option>
          ))}
        </select>
      </Field>
      <Field label={labels.sousCategorie} required>
        <input
          type="text"
          name="sousCategorie"
          required
          placeholder={labels.sousCategoriePlaceholder}
          className={inputCls()}
          style={ringStyle(accent)}
        />
      </Field>
      <Field label={labels.duree}>
        <input
          type="text"
          name="dureeTxt"
          placeholder={labels.dureePlaceholder}
          className={inputCls()}
          style={ringStyle(accent)}
        />
      </Field>
      <Field label={labels.dateInscriptionDebut}>
        <input
          type="date"
          name="dateInscriptionDebut"
          className={inputCls()}
          style={ringStyle(accent)}
        />
      </Field>
      <Field label={labels.dateInscriptionFin}>
        <input
          type="date"
          name="dateInscriptionFin"
          className={inputCls()}
          style={ringStyle(accent)}
        />
      </Field>
      <Field label={`${labels.prix} ${labels.prixOptional}`}>
        <input
          type="number"
          name="prix"
          min={0}
          placeholder="DA"
          className={inputCls()}
          style={ringStyle(accent)}
        />
      </Field>
      <Field label={`${labels.placesMax} ${labels.prixOptional}`}>
        <input
          type="number"
          name="placesMax"
          min={1}
          placeholder={labels.placesMaxPlaceholder}
          className={inputCls()}
          style={ringStyle(accent)}
        />
      </Field>
      <Field label={labels.lieu} required full>
        <input
          type="text"
          name="lieu"
          required
          placeholder={labels.lieuPlaceholder}
          className={inputCls()}
          style={ringStyle(accent)}
        />
      </Field>
      <Field label={labels.zone} required full>
        <input
          type="text"
          name="zone"
          required
          placeholder={labels.zonePlaceholder}
          className={inputCls()}
          style={ringStyle(accent)}
        />
      </Field>
    </>
  );
}

function StayFields({
  labels,
  accent,
}: {
  labels: ProposeFormLabels["details"];
  accent: string;
}) {
  return (
    <>
      <Field label={labels.nom} required full>
        <input
          type="text"
          name="nom"
          required
          placeholder={labels.nomPlaceholder}
          className={inputCls()}
          style={ringStyle(accent)}
        />
      </Field>
      <Field label={labels.description} required full>
        <textarea
          name="description"
          required
          rows={4}
          placeholder={labels.descriptionPlaceholder}
          className={`${inputCls()} resize-y`}
          style={ringStyle(accent)}
        />
      </Field>
      <Field label={labels.typeHebergement} required>
        <select
          name="typeHebergement"
          required
          className={inputCls()}
          style={ringStyle(accent)}
        >
          <option value="">{labels.chooseOption}</option>
          {HEB_TYPES.map((h) => (
            <option key={h} value={h}>
              {labels.typesHebergement[h]}
            </option>
          ))}
        </select>
      </Field>
      <Field label={`${labels.tarif} ${labels.prixOptional}`}>
        <input
          type="number"
          name="tarifIndicatif"
          min={0}
          placeholder="DA / nuit"
          className={inputCls()}
          style={ringStyle(accent)}
        />
      </Field>
      <Field label={labels.adresse} required full>
        <input
          type="text"
          name="adresse"
          required
          placeholder={labels.adressePlaceholder}
          className={inputCls()}
          style={ringStyle(accent)}
        />
      </Field>
      <Field label={labels.zone} required full>
        <input
          type="text"
          name="zone"
          required
          placeholder={labels.zonePlaceholder}
          className={inputCls()}
          style={ringStyle(accent)}
        />
      </Field>
    </>
  );
}
