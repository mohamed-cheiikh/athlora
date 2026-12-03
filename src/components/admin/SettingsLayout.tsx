"use client";

import { useState, useActionState, useEffect, type ReactNode } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home as HomeIcon,
  Phone,
  Share2,
  ExternalLink,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  MapPin,
  X,
  Info,
  Globe,
  AtSign,
  MessageCircle,
} from "lucide-react";
import {
  updateAccueilAction,
  updateContactAction,
  updateReseauxAction,
  type SettingsState,
} from "@/lib/actions/admin/settings";

type Tab = "accueil" | "contact" | "reseaux";

type AccueilData = Record<string, string>;
type ContactData = Record<string, string | number | null>;
type ReseauxData = Record<string, string>;

type Toast = { type: "success" | "error"; message: string };

const TABS: {
  id: Tab;
  label: string;
  icon: typeof HomeIcon;
  description: string;
}[] = [
  { id: "accueil", label: "Accueil", icon: HomeIcon, description: "Hero & présentation" },
  { id: "contact", label: "Contact", icon: Phone, description: "Coordonnées & géoloc" },
  { id: "reseaux", label: "Réseaux", icon: Share2, description: "Comptes sociaux" },
];

// ── Main Layout ──────────────────────────────────────────────────────

export function SettingsLayout({
  accueil,
  contact,
  reseaux,
}: {
  accueil: AccueilData;
  contact: ContactData;
  reseaux: ReseauxData;
}) {
  const [activeTab, setActiveTab] = useState<Tab>("accueil");
  const [toast, setToast] = useState<Toast | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  return (
    <div className="p-5 md:p-8 max-w-7xl mx-auto space-y-6">
      {/* Page header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500 mb-1.5">
            <Link href="/admin" className="hover:text-[#FF5E00] transition-colors">
              Tableau de bord
            </Link>
            <span className="text-slate-300">/</span>
            <span className="text-slate-700">Paramètres</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-[#0A1B3A] tracking-tight">
            Paramètres de la plateforme
          </h1>
          <p className="text-sm text-slate-500 mt-1 max-w-2xl">
            Textes du site public, coordonnées de contact et liens vers les réseaux sociaux.
            Toute modification est publiée immédiatement.
          </p>
        </div>

        <Link
          href="/fr"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-slate-200 bg-white hover:border-[#FF5E00] hover:text-[#FF5E00] text-sm font-bold text-slate-700 transition-colors shrink-0"
        >
          <ExternalLink size={15} />
          Voir le site public
        </Link>
      </div>

      {/* Main: sidebar + panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sidebar tabs */}
        <nav className="lg:col-span-3">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-2 shadow-[0_2px_8px_-2px_rgba(10,27,58,0.05)] sticky top-6">
            {TABS.map((t) => {
              const Icon = t.icon;
              const isActive = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id)}
                  className={`w-full flex items-start gap-3 p-3 rounded-xl text-start transition-all ${
                    isActive
                      ? "bg-[#0A1B3A] text-white shadow-[0_4px_12px_-2px_rgba(10,27,58,0.25)]"
                      : "hover:bg-slate-50 text-[#0A1B3A]"
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                      isActive ? "bg-white/15 text-[#FF5E00]" : "bg-slate-100 text-[#0A1B3A]"
                    }`}
                  >
                    <Icon size={17} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-extrabold">{t.label}</div>
                    <div
                      className={`text-[11px] font-medium ${
                        isActive ? "text-slate-300" : "text-slate-500"
                      }`}
                    >
                      {t.description}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </nav>

        {/* Active panel */}
        <div className="lg:col-span-9">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === "accueil" && <AccueilPanel initial={accueil} onToast={setToast} />}
              {activeTab === "contact" && <ContactPanel initial={contact} onToast={setToast} />}
              {activeTab === "reseaux" && <ReseauxPanel initial={reseaux} onToast={setToast} />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 end-6 z-50"
          >
            <div
              className={`flex items-center gap-3 px-4 py-3 rounded-2xl shadow-xl border ${
                toast.type === "success"
                  ? "bg-white border-emerald-200"
                  : "bg-white border-rose-200"
              }`}
            >
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                  toast.type === "success"
                    ? "bg-emerald-50 text-emerald-600"
                    : "bg-rose-50 text-rose-600"
                }`}
              >
                {toast.type === "success" ? (
                  <CheckCircle2 size={18} />
                ) : (
                  <AlertCircle size={18} />
                )}
              </div>
              <span className="text-sm font-bold text-[#0A1B3A]">{toast.message}</span>
              <button
                type="button"
                onClick={() => setToast(null)}
                className="ms-2 text-slate-400 hover:text-slate-700"
                aria-label="Fermer"
              >
                <X size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Shared primitives ────────────────────────────────────────────────

function PanelShell({
  icon: Icon,
  title,
  description,
  children,
}: {
  icon: typeof HomeIcon;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 shadow-[0_2px_8px_-2px_rgba(10,27,58,0.05)] overflow-hidden">
      <div className="p-5 md:p-6 border-b border-slate-100 flex items-start gap-3">
        <div className="w-11 h-11 rounded-xl bg-[#FF5E00]/10 text-[#FF5E00] flex items-center justify-center shrink-0">
          <Icon size={20} />
        </div>
        <div className="min-w-0">
          <h2 className="text-lg font-extrabold text-[#0A1B3A]">{title}</h2>
          <p className="text-xs text-slate-500 mt-0.5">{description}</p>
        </div>
      </div>
      <div className="p-5 md:p-6">{children}</div>
    </div>
  );
}

function SaveBar({
  isPending,
  disabled,
  hint,
}: {
  isPending: boolean;
  disabled?: boolean;
  hint?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4 pt-5 mt-6 border-t border-slate-100">
      <span className="text-xs text-slate-500">
        {hint ?? "Les modifications sont visibles sur le site immédiatement."}
      </span>
      <button
        type="submit"
        disabled={isPending || disabled}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FF5E00] hover:bg-[#E65500] disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-extrabold text-sm shadow-[0_4px_12px_-2px_rgba(255,94,0,0.3)] transition-all"
      >
        {isPending ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            Enregistrement…
          </>
        ) : (
          <>
            <CheckCircle2 size={16} />
            Enregistrer
          </>
        )}
      </button>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  defaultValue = "",
  dir,
  required = false,
  error,
  placeholder,
  icon: Icon,
  hint,
}: {
  label: string;
  name: string;
  type?: string;
  defaultValue?: string;
  dir?: "rtl" | "ltr";
  required?: boolean;
  error?: string;
  placeholder?: string;
  icon?: typeof Globe;
  hint?: string;
}) {
  const invalid = Boolean(error);
  return (
    <div>
      <label className="text-xs font-extrabold uppercase tracking-wider text-slate-600 flex items-center gap-1.5 mb-1.5">
        {label}
        {required && <span className="text-[#FF5E00]">*</span>}
      </label>
      <div className="relative">
        {Icon && (
          <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none text-slate-400">
            <Icon size={15} />
          </div>
        )}
        <input
          type={type}
          name={name}
          defaultValue={defaultValue}
          dir={dir}
          required={required}
          placeholder={placeholder}
          aria-invalid={invalid}
          className={`w-full py-2.5 rounded-xl border bg-white text-sm transition-colors focus:outline-none focus:ring-2 ${
            Icon ? "ps-10 pe-4" : "px-4"
          } ${
            invalid
              ? "border-rose-300 focus:ring-rose-200"
              : "border-slate-200 focus:border-[#FF5E00] focus:ring-[#FF5E00]/20"
          }`}
        />
      </div>
      {error ? (
        <p className="text-[11px] text-rose-600 font-semibold mt-1 flex items-center gap-1">
          <AlertCircle size={11} />
          {error}
        </p>
      ) : hint ? (
        <p className="text-[11px] text-slate-500 mt-1">{hint}</p>
      ) : null}
    </div>
  );
}

function Textarea({
  label,
  name,
  defaultValue = "",
  dir,
  rows = 3,
  error,
  hint,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  dir?: "rtl" | "ltr";
  rows?: number;
  error?: string;
  hint?: string;
}) {
  const invalid = Boolean(error);
  return (
    <div>
      <label className="text-xs font-extrabold uppercase tracking-wider text-slate-600 block mb-1.5">
        {label}
      </label>
      <textarea
        name={name}
        rows={rows}
        defaultValue={defaultValue}
        dir={dir}
        aria-invalid={invalid}
        className={`w-full px-4 py-2.5 rounded-xl border bg-white text-sm resize-y transition-colors focus:outline-none focus:ring-2 ${
          invalid
            ? "border-rose-300 focus:ring-rose-200"
            : "border-slate-200 focus:border-[#FF5E00] focus:ring-[#FF5E00]/20"
        }`}
      />
      {error ? (
        <p className="text-[11px] text-rose-600 font-semibold mt-1 flex items-center gap-1">
          <AlertCircle size={11} />
          {error}
        </p>
      ) : hint ? (
        <p className="text-[11px] text-slate-500 mt-1">{hint}</p>
      ) : null}
    </div>
  );
}

function getError(state: SettingsState, section: Tab, key: string): string | undefined {
  if (state && !state.ok && state.section === section) return state.errors[key];
  return undefined;
}

// ── Accueil Panel ────────────────────────────────────────────────────

function AccueilPanel({
  initial,
  onToast,
}: {
  initial: AccueilData;
  onToast: (t: Toast) => void;
}) {
  const [state, formAction, isPending] = useActionState<SettingsState, FormData>(
    updateAccueilAction,
    null,
  );
  const [titreFr, setTitreFr] = useState(initial.heroTitreFr ?? "");
  const [sousTitreFr, setSousTitreFr] = useState(initial.heroSousTitreFr ?? "");
  const [titreAr, setTitreAr] = useState(initial.heroTitreAr ?? "");
  const [sousTitreAr, setSousTitreAr] = useState(initial.heroSousTitreAr ?? "");

  useEffect(() => {
    if (!state) return;
    if (state.ok) {
      onToast({ type: "success", message: "Page d'accueil enregistrée." });
    } else {
      onToast({ type: "error", message: "Corrige les erreurs puis réessaie." });
    }
  }, [state, onToast]);

  return (
    <PanelShell
      icon={HomeIcon}
      title="Page d'accueil"
      description="Titres principaux du site public et texte de présentation, en français et en arabe."
    >
      <form action={formAction} className="space-y-6">
        {/* Hero section */}
        <section className="space-y-4">
          <SectionLabel>
            <Sparkles size={13} /> Hero principal (visible en haut de la page d&apos;accueil)
          </SectionLabel>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field
              label="Titre FR"
              name="heroTitreFr"
              defaultValue={titreFr}
              required
              placeholder="L'Algérie se vit en mouvement"
              error={getError(state, "accueil", "heroTitreFr")}
            />
            <Field
              label="العنوان بالعربية"
              name="heroTitreAr"
              dir="rtl"
              defaultValue={titreAr}
              required
              placeholder="الجزائر تنبض بالحركة"
              error={getError(state, "accueil", "heroTitreAr")}
            />
            <Field
              label="Sous-titre FR"
              name="heroSousTitreFr"
              defaultValue={sousTitreFr}
              placeholder="Tourisme sportif · Alger · Oran · Mostaganem"
              error={getError(state, "accueil", "heroSousTitreFr")}
            />
            <Field
              label="العنوان الفرعي"
              name="heroSousTitreAr"
              dir="rtl"
              defaultValue={sousTitreAr}
              error={getError(state, "accueil", "heroSousTitreAr")}
            />
          </div>

          {/* Hidden mirrors to keep state preview in sync */}
          <input type="hidden" value={titreFr} readOnly />

          {/* Live preview — track inputs via uncontrolled refs via keyUp pattern */}
          <HeroPreview
            titreFr={titreFr}
            sousTitreFr={sousTitreFr}
            titreAr={titreAr}
            sousTitreAr={sousTitreAr}
            onFrChange={(k, v) => {
              if (k === "titre") setTitreFr(v);
              else setSousTitreFr(v);
            }}
            onArChange={(k, v) => {
              if (k === "titre") setTitreAr(v);
              else setSousTitreAr(v);
            }}
          />
        </section>

        {/* Presentation */}
        <section className="space-y-4">
          <SectionLabel>
            <Info size={13} /> Texte de présentation (section « À propos » de l&apos;accueil)
          </SectionLabel>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Textarea
              label="Présentation FR"
              name="presentationFr"
              defaultValue={initial.presentationFr}
              rows={4}
              error={getError(state, "accueil", "presentationFr")}
            />
            <Textarea
              label="التقديم بالعربية"
              name="presentationAr"
              dir="rtl"
              defaultValue={initial.presentationAr}
              rows={4}
              error={getError(state, "accueil", "presentationAr")}
            />
          </div>
        </section>

        <SaveBar isPending={isPending} />
      </form>
    </PanelShell>
  );
}

function HeroPreview({
  titreFr,
  sousTitreFr,
  titreAr,
  sousTitreAr,
  onFrChange,
  onArChange,
}: {
  titreFr: string;
  sousTitreFr: string;
  titreAr: string;
  sousTitreAr: string;
  onFrChange: (key: "titre" | "soustitre", value: string) => void;
  onArChange: (key: "titre" | "soustitre", value: string) => void;
}) {
  // Sync inputs: listen to focused inputs via document.querySelector on name
  // Simpler approach: rely on onChange via a controlled effect — we attach listeners once
  useEffect(() => {
    const titreFrInput = document.querySelector<HTMLInputElement>('input[name="heroTitreFr"]');
    const sousFrInput = document.querySelector<HTMLInputElement>('input[name="heroSousTitreFr"]');
    const titreArInput = document.querySelector<HTMLInputElement>('input[name="heroTitreAr"]');
    const sousArInput = document.querySelector<HTMLInputElement>('input[name="heroSousTitreAr"]');

    const h1 = () => titreFrInput && onFrChange("titre", titreFrInput.value);
    const h2 = () => sousFrInput && onFrChange("soustitre", sousFrInput.value);
    const h3 = () => titreArInput && onArChange("titre", titreArInput.value);
    const h4 = () => sousArInput && onArChange("soustitre", sousArInput.value);

    titreFrInput?.addEventListener("input", h1);
    sousFrInput?.addEventListener("input", h2);
    titreArInput?.addEventListener("input", h3);
    sousArInput?.addEventListener("input", h4);

    return () => {
      titreFrInput?.removeEventListener("input", h1);
      sousFrInput?.removeEventListener("input", h2);
      titreArInput?.removeEventListener("input", h3);
      sousArInput?.removeEventListener("input", h4);
    };
  }, [onFrChange, onArChange]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      <PreviewCard dir="ltr" label="Aperçu FR">
        <h3 className="text-xl md:text-2xl font-extrabold text-white tracking-tight leading-tight">
          {titreFr || <span className="text-white/40">Titre…</span>}
        </h3>
        {sousTitreFr && (
          <p className="text-xs md:text-sm text-slate-300 mt-2">{sousTitreFr}</p>
        )}
      </PreviewCard>
      <PreviewCard dir="rtl" label="معاينة بالعربية">
        <h3 className="text-xl md:text-2xl font-extrabold text-white tracking-tight leading-tight">
          {titreAr || <span className="text-white/40">العنوان…</span>}
        </h3>
        {sousTitreAr && (
          <p className="text-xs md:text-sm text-slate-300 mt-2">{sousTitreAr}</p>
        )}
      </PreviewCard>
    </div>
  );
}

function PreviewCard({
  dir,
  label,
  children,
}: {
  dir: "ltr" | "rtl";
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0A1B3A] via-[#0E244E] to-[#122C5C] border border-slate-800 p-5 min-h-[120px]">
      <div className="absolute -top-16 -end-16 w-40 h-40 bg-[#FF5E00]/20 rounded-full blur-2xl pointer-events-none" />
      <div
        className="absolute top-2 end-3 text-[9px] font-extrabold uppercase tracking-wider text-white/40"
        dir="ltr"
      >
        {label}
      </div>
      <div dir={dir} className="relative z-10 pt-3">
        {children}
      </div>
    </div>
  );
}

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
      {children}
    </div>
  );
}

// ── Contact Panel ────────────────────────────────────────────────────

function ContactPanel({
  initial,
  onToast,
}: {
  initial: ContactData;
  onToast: (t: Toast) => void;
}) {
  const [state, formAction, isPending] = useActionState<SettingsState, FormData>(
    updateContactAction,
    null,
  );
  const [lat, setLat] = useState<string>(
    initial.latitude != null ? String(initial.latitude) : "",
  );
  const [lng, setLng] = useState<string>(
    initial.longitude != null ? String(initial.longitude) : "",
  );
  const [mapsUrl, setMapsUrl] = useState("");
  const [parseError, setParseError] = useState<string | null>(null);

  useEffect(() => {
    if (!state) return;
    if (state.ok) {
      onToast({ type: "success", message: "Informations de contact enregistrées." });
    } else {
      onToast({ type: "error", message: "Corrige les erreurs puis réessaie." });
    }
  }, [state, onToast]);

  function parseMapsUrl() {
    setParseError(null);
    const raw = mapsUrl.trim();
    if (!raw) return;

    // Patterns courants de Google Maps :
    //  https://www.google.com/maps/@36.75,3.06,12z
    //  https://maps.google.com/?q=36.75,3.06
    //  https://www.google.com/maps/place/.../@36.75,3.06,15z
    //  https://www.google.com/maps/search/?api=1&query=36.75,3.06
    const patterns = [
      /@(-?\d+\.\d+),(-?\d+\.\d+)/,
      /[?&]q=(-?\d+\.\d+),(-?\d+\.\d+)/,
      /[?&]query=(-?\d+\.\d+),(-?\d+\.\d+)/,
      /ll=(-?\d+\.\d+),(-?\d+\.\d+)/,
    ];
    for (const p of patterns) {
      const m = raw.match(p);
      if (m) {
        setLat(m[1]);
        setLng(m[2]);
        setMapsUrl("");
        return;
      }
    }
    setParseError(
      "Impossible d'extraire les coordonnées. Copie l'URL depuis la barre d'adresse de Google Maps après avoir épinglé un lieu.",
    );
  }

  const hasCoords = lat !== "" && lng !== "";
  const previewMapsUrl = hasCoords
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(lat)},${encodeURIComponent(lng)}`
    : null;

  return (
    <PanelShell
      icon={Phone}
      title="Informations de contact"
      description="Coordonnées affichées sur la page Contact et dans le pied de page."
    >
      <form action={formAction} className="space-y-6">
        {/* Coordonnées */}
        <section className="space-y-4">
          <SectionLabel>
            <AtSign size={13} /> Coordonnées principales
          </SectionLabel>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field
              label="Email"
              name="email"
              type="email"
              icon={AtSign}
              defaultValue={String(initial.email ?? "")}
              placeholder="contact@athlora.dz"
              error={getError(state, "contact", "email")}
            />
            <Field
              label="Téléphone"
              name="telephone"
              icon={Phone}
              defaultValue={String(initial.telephone ?? "")}
              placeholder="+213 5 00 00 00 00"
              error={getError(state, "contact", "telephone")}
            />
            <Field
              label="WhatsApp (chiffres uniquement)"
              name="whatsapp"
              icon={MessageCircle}
              defaultValue={String(initial.whatsapp ?? "")}
              placeholder="213500000000"
              hint="Format international, sans « + » ni espaces."
              error={getError(state, "contact", "whatsapp")}
            />
          </div>
        </section>

        {/* Adresse */}
        <section className="space-y-4">
          <SectionLabel>
            <MapPin size={13} /> Adresse postale (bilingue)
          </SectionLabel>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field
              label="Adresse FR"
              name="adresseFr"
              defaultValue={String(initial.adresseFr ?? "")}
              placeholder="Rue, quartier, wilaya"
              error={getError(state, "contact", "adresseFr")}
            />
            <Field
              label="العنوان بالعربية"
              name="adresseAr"
              dir="rtl"
              defaultValue={String(initial.adresseAr ?? "")}
              error={getError(state, "contact", "adresseAr")}
            />
          </div>
        </section>

        {/* Géoloc */}
        <section className="space-y-4">
          <SectionLabel>
            <Globe size={13} /> Géolocalisation (optionnel)
          </SectionLabel>

          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-4">
            <div className="flex items-start gap-2 text-xs text-slate-600 mb-3">
              <Info size={14} className="text-[#FF5E00] mt-0.5 shrink-0" />
              <span>
                Colle l&apos;URL d&apos;un lieu épinglé sur Google Maps ci-dessous :
                les coordonnées seront extraites automatiquement.
              </span>
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={mapsUrl}
                onChange={(e) => {
                  setMapsUrl(e.target.value);
                  setParseError(null);
                }}
                placeholder="https://www.google.com/maps/..."
                dir="ltr"
                className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5E00]/20 focus:border-[#FF5E00]"
              />
              <button
                type="button"
                onClick={parseMapsUrl}
                className="px-4 py-2.5 rounded-xl bg-[#0A1B3A] hover:bg-[#122C5C] text-white text-xs font-extrabold uppercase tracking-wider transition-colors"
              >
                Extraire
              </button>
            </div>
            {parseError && (
              <p className="text-[11px] text-rose-600 font-semibold mt-2 flex items-center gap-1">
                <AlertCircle size={11} />
                {parseError}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field
              label="Latitude"
              name="latitude"
              type="text"
              defaultValue={lat}
              key={`lat-${lat}`}
              placeholder="36.754"
              hint="Entre -90 et 90"
              error={getError(state, "contact", "latitude")}
            />
            <Field
              label="Longitude"
              name="longitude"
              type="text"
              defaultValue={lng}
              key={`lng-${lng}`}
              placeholder="3.058"
              hint="Entre -180 et 180"
              error={getError(state, "contact", "longitude")}
            />
          </div>

          {previewMapsUrl && (
            <a
              href={previewMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#FF5E00] hover:text-[#E65500]"
            >
              <MapPin size={13} />
              Prévisualiser sur Google Maps
              <ExternalLink size={12} />
            </a>
          )}
        </section>

        <SaveBar isPending={isPending} />
      </form>
    </PanelShell>
  );
}

// ── Réseaux Panel ────────────────────────────────────────────────────

type BrandIconProps = { size?: number };

function FacebookIcon({ size = 20 }: BrandIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M22 12a10 10 0 1 0-11.56 9.88V14.9H7.9V12h2.53V9.8c0-2.5 1.49-3.88 3.78-3.88 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.77l-.44 2.9h-2.33v6.98A10 10 0 0 0 22 12z" />
    </svg>
  );
}

function InstagramIcon({ size = 20 }: BrandIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.42.56.22.96.48 1.38.9.42.42.68.82.9 1.38.17.42.37 1.06.42 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.42 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.17-1.06.37-2.23.42-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.42-.56-.22-.96-.48-1.38-.9-.42-.42-.68-.82-.9-1.38-.17-.42-.37-1.06-.42-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.42-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.17 1.06-.37 2.23-.42 1.27-.06 1.65-.07 4.85-.07M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.9 5.9 0 0 0-2.13 1.38A5.9 5.9 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91a5.9 5.9 0 0 0 1.38 2.13c.66.66 1.37 1.07 2.13 1.38.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.9 5.9 0 0 0 2.13-1.38 5.9 5.9 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.9 5.9 0 0 0-1.38-2.13A5.9 5.9 0 0 0 19.86.63C19.1.33 18.22.13 16.95.07 15.67.01 15.26 0 12 0zm0 5.84A6.16 6.16 0 1 0 12 18.16 6.16 6.16 0 0 0 12 5.84zm0 10.16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z" />
    </svg>
  );
}

function TikTokIcon({ size = 20 }: BrandIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.06A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43V7.56a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.84-.99z" />
    </svg>
  );
}

function YoutubeIcon({ size = 20 }: BrandIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1C24 15.9 24 12 24 12s0-3.9-.5-5.8zM9.6 15.6V8.4L15.8 12l-6.2 3.6z" />
    </svg>
  );
}

const RESEAUX_BRANDS: {
  key: string;
  label: string;
  icon: (props: BrandIconProps) => React.JSX.Element;
  color: string;
  bg: string;
  placeholder: string;
}[] = [
  {
    key: "facebook",
    label: "Facebook",
    icon: FacebookIcon,
    color: "text-[#1877F2]",
    bg: "bg-[#1877F2]/10",
    placeholder: "https://facebook.com/athlora",
  },
  {
    key: "instagram",
    label: "Instagram",
    icon: InstagramIcon,
    color: "text-[#E1306C]",
    bg: "bg-[#E1306C]/10",
    placeholder: "https://instagram.com/athlora",
  },
  {
    key: "tiktok",
    label: "TikTok",
    icon: TikTokIcon,
    color: "text-[#0A1B3A]",
    bg: "bg-slate-100",
    placeholder: "https://tiktok.com/@athlora",
  },
  {
    key: "youtube",
    label: "YouTube",
    icon: YoutubeIcon,
    color: "text-[#FF0000]",
    bg: "bg-[#FF0000]/10",
    placeholder: "https://youtube.com/@athlora",
  },
];

function ReseauxPanel({
  initial,
  onToast,
}: {
  initial: ReseauxData;
  onToast: (t: Toast) => void;
}) {
  const [state, formAction, isPending] = useActionState<SettingsState, FormData>(
    updateReseauxAction,
    null,
  );
  const [values, setValues] = useState<Record<string, string>>({
    facebook: initial.facebook ?? "",
    instagram: initial.instagram ?? "",
    tiktok: initial.tiktok ?? "",
    youtube: initial.youtube ?? "",
  });

  useEffect(() => {
    if (!state) return;
    if (state.ok) {
      onToast({ type: "success", message: "Réseaux sociaux enregistrés." });
    } else {
      onToast({ type: "error", message: "Corrige les erreurs puis réessaie." });
    }
  }, [state, onToast]);

  function isValidUrl(v: string) {
    if (!v) return true;
    try {
      const u = new URL(v);
      return u.protocol === "http:" || u.protocol === "https:";
    } catch {
      return false;
    }
  }

  return (
    <PanelShell
      icon={Share2}
      title="Réseaux sociaux"
      description="Liens affichés dans le pied de page et sur la page Contact. URL complète commençant par https://"
    >
      <form action={formAction} className="space-y-5">
        {RESEAUX_BRANDS.map((brand) => {
          const Icon = brand.icon;
          const value = values[brand.key] ?? "";
          const valid = isValidUrl(value);
          const serverError = getError(state, "reseaux", brand.key);
          const hasValue = value.length > 0;

          return (
            <div
              key={brand.key}
              className="flex flex-col md:flex-row md:items-center gap-4 p-4 rounded-2xl border border-slate-200 bg-slate-50/50"
            >
              <div className="flex items-center gap-3 shrink-0 md:w-52">
                <div
                  className={`w-11 h-11 rounded-xl ${brand.bg} ${brand.color} flex items-center justify-center shrink-0`}
                >
                  <Icon size={20} />
                </div>
                <div>
                  <div className="text-sm font-extrabold text-[#0A1B3A]">{brand.label}</div>
                  <div className="text-[11px] text-slate-500 font-medium">URL complète</div>
                </div>
              </div>

              <div className="flex-1 min-w-0">
                <input
                  type="url"
                  name={brand.key}
                  value={value}
                  onChange={(e) =>
                    setValues((v) => ({ ...v, [brand.key]: e.target.value }))
                  }
                  placeholder={brand.placeholder}
                  dir="ltr"
                  aria-invalid={Boolean(serverError) || !valid}
                  className={`w-full px-4 py-2.5 rounded-xl border bg-white text-sm transition-colors focus:outline-none focus:ring-2 ${
                    serverError || !valid
                      ? "border-rose-300 focus:ring-rose-200"
                      : "border-slate-200 focus:border-[#FF5E00] focus:ring-[#FF5E00]/20"
                  }`}
                />
                <div className="flex items-center gap-2 mt-1.5 text-[11px] font-semibold">
                  {serverError ? (
                    <span className="text-rose-600 flex items-center gap-1">
                      <AlertCircle size={11} /> {serverError}
                    </span>
                  ) : !valid ? (
                    <span className="text-rose-600 flex items-center gap-1">
                      <AlertCircle size={11} /> URL invalide
                    </span>
                  ) : hasValue ? (
                    <a
                      href={value}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-600 hover:text-emerald-700 flex items-center gap-1"
                    >
                      <CheckCircle2 size={11} /> Lien valide, tester
                      <ExternalLink size={10} />
                    </a>
                  ) : (
                    <span className="text-slate-400">Non renseigné</span>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        <SaveBar isPending={isPending} />
      </form>
    </PanelShell>
  );
}
