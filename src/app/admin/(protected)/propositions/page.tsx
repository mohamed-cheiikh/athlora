import { requireAdmin } from "@/lib/auth/require-admin";
import { getPropositionsAdmin } from "@/lib/queries/admin/propositions";
import {
  approvePropositionAction,
  rejectPropositionAction,
} from "@/lib/actions/admin/propositions";
import { Mail, Phone, Calendar, Trophy, Compass, Home, Check, X, Download } from "lucide-react";

const STATUTS = [
  { value: "en_attente", label: "En attente", color: "bg-amber-100 text-amber-700 border-amber-200" },
  { value: "approuve", label: "Approuvées", color: "bg-green-100 text-green-700 border-green-200" },
  { value: "refuse", label: "Refusées", color: "bg-red-100 text-red-700 border-red-200" },
] as const;

const TYPE_META = {
  evenement: { label: "Évènement", color: "#FF5E00", Icon: Trophy },
  activite: { label: "Activité", color: "#2563EB", Icon: Compass },
  hebergement: { label: "Hébergement", color: "#0A1B3A", Icon: Home },
} as const;

type Statut = typeof STATUTS[number]["value"];

export default async function AdminPropositionsPage({
  searchParams,
}: {
  searchParams: Promise<{ statut?: Statut; page?: string }>;
}) {
  await requireAdmin();
  const sp = await searchParams;
  const { items, total } = await getPropositionsAdmin(sp.statut, Number(sp.page ?? 1), 20);

  return (
    <div className="p-6 md:p-8">
      <div className="flex items-start justify-between gap-4 mb-6 flex-wrap">
        <div>
          <h1 className="text-2xl font-extrabold text-[var(--color-on-surface)]">Propositions publiques</h1>
          <p className="text-sm text-[var(--color-on-surface-variant)]">{total} au total</p>
        </div>
        <a
          href={sp.statut ? `/admin/api/export/propositions?statut=${encodeURIComponent(sp.statut)}` : "/admin/api/export/propositions"}
          download
          className="inline-flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-xl border border-[var(--color-outline-variant)] text-[var(--color-on-surface-variant)] hover:bg-[var(--color-surface-container-low)] transition-colors"
        >
          <Download size={14} /> Exporter CSV
        </a>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-6">
        {[{ value: "", label: "Toutes" }, ...STATUTS].map(({ value, label }) => {
          const isOn = sp.statut === value || (!sp.statut && !value);
          return (
            <a
              key={value}
              href={value ? `?statut=${value}` : "?"}
              className={`text-xs font-extrabold uppercase tracking-wider px-3 py-1.5 rounded-full border transition-colors ${
                isOn
                  ? "bg-[var(--color-primary)] text-white border-[var(--color-primary)]"
                  : "border-[var(--color-outline-variant)] text-[var(--color-on-surface-variant)] hover:bg-[var(--color-surface-container-low)]"
              }`}
            >
              {label}
            </a>
          );
        })}
      </div>

      {items.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[var(--color-outline-variant)] p-10 text-center text-[var(--color-on-surface-variant)]">
          Aucune proposition
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {items.map((p) => {
            const meta = TYPE_META[p.type];
            const statutMeta = STATUTS.find((s) => s.value === p.statut);
            const data = p.data as Record<string, unknown>;
            const title =
              (typeof data.titre === "string" && data.titre) ||
              (typeof data.nom === "string" && data.nom) ||
              "(sans titre)";
            const descr = typeof data.description === "string" ? data.description : "";
            const zone = typeof data.zone === "string" ? data.zone : "";
            const lieu = typeof data.lieu === "string" ? data.lieu : typeof data.adresse === "string" ? data.adresse : "";
            const canAct = p.statut === "en_attente";

            return (
              <article
                key={p.id}
                className="bg-white rounded-2xl border border-[var(--color-outline-variant)] p-5 md:p-6"
                style={{ borderTopColor: meta.color, borderTopWidth: 4 }}
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-4 flex-wrap mb-3">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span
                      className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.15em] px-2.5 py-1 rounded-full text-white"
                      style={{ backgroundColor: meta.color }}
                    >
                      <meta.Icon size={11} />
                      {meta.label}
                    </span>
                    <span
                      className={`inline-flex items-center text-[10px] font-extrabold uppercase tracking-[0.15em] px-2.5 py-1 rounded-full border ${statutMeta?.color ?? ""}`}
                    >
                      {statutMeta?.label}
                    </span>
                    {zone && (
                      <span className="inline-flex items-center text-[10px] font-bold uppercase text-[var(--color-on-surface-variant)] px-2.5 py-1 rounded-full bg-[var(--color-surface-container-low)]">
                        {zone}
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-[var(--color-on-surface-variant)] flex items-center gap-1">
                    <Calendar size={12} />
                    {new Date(p.createdAt).toLocaleDateString("fr-DZ", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                </div>

                {/* Titre + description */}
                <h2 className="text-lg md:text-xl font-extrabold text-[var(--color-on-surface)] mb-1">
                  {title}
                </h2>
                {lieu && (
                  <p className="text-sm text-[var(--color-on-surface-variant)] mb-2">{lieu}</p>
                )}
                {descr && (
                  <p className="text-sm text-[var(--color-on-surface-variant)] mb-4 whitespace-pre-line line-clamp-4">
                    {descr}
                  </p>
                )}

                {/* Proposer */}
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs mb-4 border-t border-[var(--color-outline-variant)] pt-3">
                  <span className="font-extrabold text-[var(--color-on-surface)]">
                    {p.proposerNom}
                  </span>
                  <a
                    href={`mailto:${p.proposerEmail}`}
                    className="flex items-center gap-1.5 text-[var(--color-secondary)] hover:underline font-semibold"
                  >
                    <Mail size={12} />
                    <bdi dir="ltr">{p.proposerEmail}</bdi>
                  </a>
                  <a
                    href={`tel:${p.proposerTel}`}
                    className="flex items-center gap-1.5 text-[var(--color-secondary)] hover:underline font-semibold"
                  >
                    <Phone size={12} />
                    <bdi dir="ltr">{p.proposerTel}</bdi>
                  </a>
                </div>

                {/* Motif de refus si refusé */}
                {p.statut === "refuse" && p.motifRefus && (
                  <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2 mb-4">
                    <strong>Motif :</strong> {p.motifRefus}
                  </p>
                )}

                {/* Actions */}
                {canAct && (
                  <div className="flex items-center gap-2 pt-3 border-t border-[var(--color-outline-variant)]">
                    <form action={approvePropositionAction.bind(null, p.id)}>
                      <button
                        type="submit"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-green-600 hover:bg-green-700 text-white text-xs font-extrabold uppercase tracking-wider transition-colors"
                      >
                        <Check size={13} /> Approuver
                      </button>
                    </form>
                    <form action={rejectPropositionAction.bind(null, p.id, undefined)}>
                      <button
                        type="submit"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-red-300 text-red-700 hover:bg-red-50 text-xs font-extrabold uppercase tracking-wider transition-colors"
                      >
                        <X size={13} /> Refuser
                      </button>
                    </form>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
