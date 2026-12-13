"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import type { Evenement } from "@/db/schema";
import { Loader2 } from "lucide-react";
import { GalerieInput } from "./GalerieInput";
import { TagsInput } from "./TagsInput";
import { ContentLocalePicker } from "./ContentLocalePicker";

type Action = (prevState: unknown, formData: FormData) => Promise<unknown>;
type ContentLocale = "fr" | "ar";

const SPORT_TYPES = ["course", "randonnee", "cyclisme", "natation", "trail", "autre"] as const;
const NIVEAUX = ["debutant", "intermediaire", "confirme", "expert"] as const;
const ZONES = ["Alger", "Oran", "Mostaganem"] as const;

interface Props {
  event?: Evenement;
  action: Action;
  submitLabel: string;
  defaultContentLocale: ContentLocale;
}

function resolveInitialLocale(event: Evenement | undefined, fallback: ContentLocale): ContentLocale {
  if (!event) return fallback;
  if (event.titreAr && !event.titreFr) return "ar";
  if (event.titreFr) return "fr";
  return fallback;
}

export function EvenementForm({ event, action, submitLabel, defaultContentLocale }: Props) {
  const [, formAction, isPending] = useActionState(action, null);
  const initial = resolveInitialLocale(event, defaultContentLocale);
  const [contentLocale, setContentLocale] = useState<ContentLocale>(initial);

  const isAr = contentLocale === "ar";
  const dir = isAr ? "rtl" : "ltr";

  const titre = isAr ? (event?.titreAr ?? "") : (event?.titreFr ?? "");
  const description = isAr ? (event?.descriptionAr ?? "") : (event?.descriptionFr ?? "");
  const programme = isAr ? (event?.programmeAr ?? "") : (event?.programmeFr ?? "");
  const conditions = isAr ? (event?.conditionsAr ?? "") : (event?.conditionsFr ?? "");
  const lieu = isAr ? (event?.lieuAr ?? "") : (event?.lieuFr ?? "");

  const dateDebut = event?.dateDebut ? new Date(event.dateDebut).toISOString().slice(0, 16) : "";
  const dateFin = event?.dateFin ? new Date(event.dateFin).toISOString().slice(0, 16) : "";
  const dateInscriptionDebut = event?.dateInscriptionDebut
    ? new Date(event.dateInscriptionDebut).toISOString().slice(0, 16)
    : "";
  const dateInscriptionFin = event?.dateInscriptionFin
    ? new Date(event.dateInscriptionFin).toISOString().slice(0, 16)
    : "";

  return (
    <form action={formAction} encType="multipart/form-data" className="flex flex-col gap-6">
      {event?.image && <input type="hidden" name="imageExistante" value={event.image} />}

      {/* Identification */}
      <Section title="Identification">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Slug URL (auto si vide)" name="slug" defaultValue={event?.slug} />
          <div>
            <label className="text-xs font-extrabold uppercase tracking-wider text-[var(--color-on-surface-variant)] block mb-1">
              Type de sport *
            </label>
            <select name="sportType" defaultValue={event?.sportType ?? "autre"}
              className="w-full px-4 py-2.5 rounded-xl border border-[var(--color-outline-variant)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-secondary)]">
              {SPORT_TYPES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-extrabold uppercase tracking-wider text-[var(--color-on-surface-variant)] block mb-1">
              Niveau
            </label>
            <select name="niveau" defaultValue={event?.niveau ?? ""}
              className="w-full px-4 py-2.5 rounded-xl border border-[var(--color-outline-variant)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-secondary)]">
              <option value="">—</option>
              {NIVEAUX.map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
          </div>
        </div>
        <div className="flex flex-wrap gap-4 mt-2">
          <Checkbox label="À la une" name="aLaUne" defaultChecked={event?.aLaUne ?? false} />
          <Checkbox label="Publié" name="publie" defaultChecked={event?.publie ?? false} />
        </div>
      </Section>

      {/* Contenu monolingue */}
      <Section title="Contenu">
        <ContentLocalePicker
          defaultValue={contentLocale}
          label="Langue du contenu"
          onChange={setContentLocale}
        />
        <Field
          key={`titre-${contentLocale}`}
          label="Titre *"
          name="titre"
          required
          defaultValue={titre}
          dir={dir}
          contentField
        />
        <Textarea
          key={`description-${contentLocale}`}
          label="Description *"
          name="description"
          rows={4}
          required
          defaultValue={description}
          dir={dir}
          contentField
        />
        <Textarea
          key={`programme-${contentLocale}`}
          label="Programme"
          name="programme"
          rows={3}
          defaultValue={programme}
          dir={dir}
          contentField
        />
        <Textarea
          key={`conditions-${contentLocale}`}
          label="Conditions de participation"
          name="conditions"
          rows={3}
          defaultValue={conditions}
          dir={dir}
          contentField
        />
      </Section>

      {/* Dates & Places */}
      <Section title="Dates & Places">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Date de début *" name="dateDebut" type="datetime-local" required defaultValue={dateDebut} />
          <Field label="Date de fin" name="dateFin" type="datetime-local" defaultValue={dateFin} />
          <Field label="Ouverture des inscriptions" name="dateInscriptionDebut" type="datetime-local" defaultValue={dateInscriptionDebut} />
          <Field label="Clôture des inscriptions" name="dateInscriptionFin" type="datetime-local" defaultValue={dateInscriptionFin} />
          <Field label="Prix (DA)" name="prix" type="number" defaultValue={event?.prix?.toString() ?? ""} />
          <Field label="Places max" name="placesMax" type="number" defaultValue={event?.placesMax?.toString() ?? ""} />
        </div>
      </Section>

      {/* Liens */}
      <Section title="Liens (facultatif)">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Site web" name="siteWeb" type="url" defaultValue={event?.siteWeb ?? ""} />
          <Field label="Instagram" name="instagram" type="url" defaultValue={event?.instagram ?? ""} />
          <Field label="TikTok" name="tiktok" type="url" defaultValue={event?.tiktok ?? ""} />
          <Field label="Facebook" name="facebook" type="url" defaultValue={event?.facebook ?? ""} />
        </div>
      </Section>

      {/* Localisation */}
      <Section title="Localisation">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-extrabold uppercase tracking-wider text-[var(--color-on-surface-variant)] block mb-1">
              Ville *
            </label>
            <select name="zone" defaultValue={event?.zone ?? ""}
              className="w-full px-4 py-2.5 rounded-xl border border-[var(--color-outline-variant)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-secondary)]">
              {ZONES.map((z) => <option key={z} value={z}>{z}</option>)}
            </select>
          </div>
          <Field
            key={`lieu-${contentLocale}`}
            label="Lieu *"
            name="lieu"
            required
            defaultValue={lieu}
            dir={dir}
            contentField
          />
          <Field label="Lien Google Maps" name="mapsUrl" defaultValue={event?.mapsUrl ?? ""} />
          <Field label="Latitude" name="latitude" type="number" defaultValue={event?.latitude?.toString() ?? ""} />
          <Field label="Longitude" name="longitude" type="number" defaultValue={event?.longitude?.toString() ?? ""} />
        </div>
      </Section>

      {/* Image */}
      <Section title="Image principale">
        {event?.image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={event.image} alt="Image actuelle" className="h-32 object-cover rounded-xl mb-3" />
        )}
        <input
          type="file"
          name="image"
          accept="image/jpeg,image/png,image/webp"
          className="text-sm text-[var(--color-on-surface-variant)] file:me-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-[var(--color-secondary)] file:text-white file:font-bold file:text-xs hover:file:opacity-90"
        />
      </Section>

      {/* Galerie */}
      <Section title="Galerie (facultatif, max 4)">
        <GalerieInput defaultValue={event?.galerie ?? []} />
      </Section>

      {/* Tags */}
      <Section title="Tags (facultatif, max 10)">
        <TagsInput defaultValue={event?.tags ?? []} />
      </Section>

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={isPending}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[var(--color-secondary)] text-white font-bold text-sm hover:opacity-90 transition-opacity disabled:opacity-60"
        >
          {isPending && <Loader2 size={16} className="animate-spin" />}
          {isPending ? "Enregistrement…" : submitLabel}
        </button>
        <Link href="/admin/evenements" className="px-6 py-3 rounded-xl border border-[var(--color-outline-variant)] text-sm font-bold text-[var(--color-on-surface)] hover:bg-[var(--color-surface-container-low)]">
          Annuler
        </Link>
      </div>
    </form>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-2xl border border-[var(--color-outline-variant)] p-5 flex flex-col gap-4">
      <h2 className="text-xs font-extrabold uppercase tracking-wider text-[var(--color-on-surface-variant)] border-b border-[var(--color-outline-variant)] pb-3">
        {title}
      </h2>
      {children}
    </div>
  );
}

function Field({ label, name, type = "text", required = false, defaultValue = "", dir, contentField }: {
  label: string; name: string; type?: string; required?: boolean; defaultValue?: string; dir?: string; contentField?: boolean;
}) {
  return (
    <div>
      <label className="text-xs font-extrabold uppercase tracking-wider text-[var(--color-on-surface-variant)] block mb-1">
        {label}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        defaultValue={defaultValue}
        dir={dir}
        data-content-field={contentField ? "1" : undefined}
        className="w-full px-4 py-2.5 rounded-xl border border-[var(--color-outline-variant)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-secondary)]"
      />
    </div>
  );
}

function Textarea({ label, name, rows = 3, required = false, defaultValue = "", dir, contentField }: {
  label: string; name: string; rows?: number; required?: boolean; defaultValue?: string; dir?: string; contentField?: boolean;
}) {
  return (
    <div>
      <label className="text-xs font-extrabold uppercase tracking-wider text-[var(--color-on-surface-variant)] block mb-1">
        {label}
      </label>
      <textarea
        name={name}
        rows={rows}
        required={required}
        defaultValue={defaultValue}
        dir={dir}
        data-content-field={contentField ? "1" : undefined}
        className="w-full px-4 py-2.5 rounded-xl border border-[var(--color-outline-variant)] bg-white text-sm resize-y focus:outline-none focus:ring-2 focus:ring-[var(--color-secondary)]"
      />
    </div>
  );
}

function Checkbox({ label, name, defaultChecked }: { label: string; name: string; defaultChecked?: boolean }) {
  return (
    <label className="flex items-center gap-2 cursor-pointer">
      <input
        type="checkbox"
        name={name}
        defaultChecked={defaultChecked}
        className="w-4 h-4 rounded accent-[var(--color-secondary)]"
      />
      <span className="text-sm font-semibold text-[var(--color-on-surface)]">{label}</span>
    </label>
  );
}
