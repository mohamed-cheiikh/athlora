import { requireAdmin } from "@/lib/auth/require-admin";
import { getPropositionsAdmin, getPropositionsCounts } from "@/lib/queries/admin/propositions";
import {
  approvePropositionAction,
  rejectPropositionAction,
} from "@/lib/actions/admin/propositions";
import {
  Mail, Phone, Trophy, Compass, Home, Check, X,
  Clock, CheckCircle2, XCircle, Inbox, Sparkles,
} from "lucide-react";
import { AdminListHeader, type StatCard, type FilterPill } from "@/components/admin/AdminListHeader";
import { AdminEmptyState } from "@/components/admin/AdminEmptyState";
import { StatusBadge } from "@/components/admin/StatusBadge";

const STATUT_META = {
  en_attente: { label: "En attente",   tone: "amber"   as const, cardBg: "bg-amber-50/40",   cardBorder: "border-amber-200/80" },
  approuve:   { label: "Approuvée",    tone: "emerald" as const, cardBg: "bg-emerald-50/30", cardBorder: "border-emerald-200/70" },
  refuse:     { label: "Refusée",      tone: "rose"    as const, cardBg: "bg-rose-50/30",    cardBorder: "border-rose-200/70" },
};

const TYPE_META = {
  evenement:   { label: "Évènement",   color: "#FF5E00", Icon: Trophy },
  activite:    { label: "Activité",    color: "#2563EB", Icon: Compass },
  hebergement: { label: "Hébergement", color: "#0A1B3A", Icon: Home },
} as const;

type Statut = keyof typeof STATUT_META;

function initialsOf(name: string): string {
  return name.trim().split(/\s+/).map((w) => w[0]?.toUpperCase() ?? "").join("").slice(0, 2) || "?";
}

function relativeDate(d: Date | string): string {
  const now = Date.now();
  const then = new Date(d).getTime();
  const diffDays = Math.floor((now - then) / 86400000);
  if (diffDays === 0) return "Aujourd'hui";
  if (diffDays === 1) return "Hier";
  if (diffDays < 7) return `Il y a ${diffDays} jours`;
  return new Date(d).toLocaleDateString("fr-DZ", { day: "numeric", month: "short", year: "numeric" });
}

export default async function AdminPropositionsPage({
  searchParams,
}: {
  searchParams: Promise<{ statut?: Statut; page?: string }>;
}) {
  await requireAdmin();
  const sp = await searchParams;
  const [{ items }, counts] = await Promise.all([
    getPropositionsAdmin(sp.statut, Number(sp.page ?? 1), 20),
    getPropositionsCounts(),
  ]);

  const stats: StatCard[] = [
    { label: "Total",      value: counts.total,     tone: "slate",   icon: Inbox },
    { label: "En attente", value: counts.enAttente, tone: "amber",   icon: Clock },
    { label: "Approuvées", value: counts.approuve,  tone: "emerald", icon: CheckCircle2 },
    { label: "Refusées",   value: counts.refuse,    tone: "rose",    icon: XCircle },
  ];

  const filters: FilterPill[] = [
    { value: "",           label: "Toutes",     count: counts.total },
    { value: "en_attente", label: "En attente", count: counts.enAttente, tone: "amber"   },
    { value: "approuve",   label: "Approuvées", count: counts.approuve,  tone: "emerald" },
    { value: "refuse",     label: "Refusées",   count: counts.refuse,    tone: "rose"    },
  ];

  const exportUrl = sp.statut
    ? `/admin/api/export/propositions?statut=${encodeURIComponent(sp.statut)}`
    : "/admin/api/export/propositions";

  const emptyMessage = sp.statut === "en_attente"
    ? { icon: Sparkles, title: "Tu es à jour !", description: "Aucune proposition en attente de validation.", tone: "emerald" as const }
    : sp.statut === "approuve"
    ? { icon: CheckCircle2, title: "Aucune proposition approuvée", description: "Approuve une proposition pour la voir apparaître ici.", tone: "slate" as const }
    : sp.statut === "refuse"
    ? { icon: XCircle, title: "Aucune proposition refusée", description: "Bonne nouvelle, rien n'a été refusé pour le moment.", tone: "slate" as const }
    : { icon: Sparkles, title: "Aucune proposition pour l'instant", description: "Les propositions soumises via /proposer apparaîtront ici.", tone: "slate" as const };

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      <AdminListHeader
        title="Propositions publiques"
        subtitle="Contenus soumis par les utilisateurs via /proposer"
        stats={stats}
        filters={filters}
        filterParam="statut"
        activeFilter={sp.statut}
        exportUrl={exportUrl}
      />

      {items.length === 0 ? (
        <AdminEmptyState
          icon={emptyMessage.icon}
          title={emptyMessage.title}
          description={emptyMessage.description}
          tone={emptyMessage.tone}
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {items.map((p) => {
            const meta = TYPE_META[p.type];
            const statutMeta = STATUT_META[p.statut];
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
                className={`relative rounded-2xl border p-5 md:p-6 shadow-[0_2px_8px_-2px_rgba(10,27,58,0.04)] hover:shadow-[0_8px_20px_-6px_rgba(10,27,58,0.1)] transition-all duration-200 ${statutMeta.cardBg} ${statutMeta.cardBorder}`}
              >
                <div className="absolute inset-y-0 start-0 w-1 rounded-s-2xl" style={{ backgroundColor: meta.color }} />

                {/* Header */}
                <div className="flex items-start justify-between gap-3 flex-wrap mb-3 ps-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.15em] px-2.5 py-1 rounded-full text-white"
                      style={{ backgroundColor: meta.color }}
                    >
                      <meta.Icon size={11} /> {meta.label}
                    </span>
                    <StatusBadge tone={statutMeta.tone}>{statutMeta.label}</StatusBadge>
                    {zone && (
                      <span className="inline-flex items-center text-[10px] font-bold uppercase text-slate-500 px-2.5 py-1 rounded-full bg-white border border-slate-200">
                        {zone}
                      </span>
                    )}
                  </div>
                  <span className="text-xs font-semibold text-slate-500">{relativeDate(p.createdAt)}</span>
                </div>

                <div className="ps-2">
                  <h2 className="text-lg md:text-xl font-extrabold text-[#0A1B3A] leading-tight mb-1">
                    {title}
                  </h2>
                  {lieu && <p className="text-sm text-slate-600 mb-3">📍 {lieu}</p>}
                  {descr && (
                    <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line line-clamp-3 mb-4">
                      {descr}
                    </p>
                  )}

                  {/* Proposer card */}
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-white/70 border border-slate-200/80 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0A1B3A] to-[#1E3A6F] text-white font-extrabold text-sm flex items-center justify-center shrink-0">
                      {initialsOf(p.proposerNom)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-extrabold text-slate-900 truncate">{p.proposerNom}</p>
                      <div className="flex flex-wrap gap-x-3 gap-y-0.5 text-xs">
                        <a href={`mailto:${p.proposerEmail}`} className="text-[#FF5E00] hover:underline font-semibold inline-flex items-center gap-1">
                          <Mail size={10} /> <bdi dir="ltr">{p.proposerEmail}</bdi>
                        </a>
                        <a href={`tel:${p.proposerTel}`} className="text-[#FF5E00] hover:underline font-semibold inline-flex items-center gap-1">
                          <Phone size={10} /> <bdi dir="ltr">{p.proposerTel}</bdi>
                        </a>
                      </div>
                    </div>
                  </div>

                  {p.statut === "refuse" && p.motifRefus && (
                    <p className="text-xs text-rose-700 bg-white border border-rose-200 rounded-lg px-3 py-2 mb-4">
                      <strong>Motif du refus :</strong> {p.motifRefus}
                    </p>
                  )}

                  {canAct && (
                    <div className="flex items-center gap-2 pt-3 border-t border-white/80">
                      <form action={approvePropositionAction.bind(null, p.id)} className="flex-1">
                        <button
                          type="submit"
                          className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-gradient-to-br from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white text-xs font-extrabold uppercase tracking-wider shadow-[0_4px_12px_-2px_rgba(16,185,129,0.4)] transition-all"
                        >
                          <Check size={13} strokeWidth={3} /> Approuver
                        </button>
                      </form>
                      <form action={rejectPropositionAction.bind(null, p.id, undefined)} className="flex-1">
                        <button
                          type="submit"
                          className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full border-2 border-rose-200 bg-white hover:bg-rose-50 hover:border-rose-300 text-rose-700 text-xs font-extrabold uppercase tracking-wider transition-all"
                        >
                          <X size={13} strokeWidth={3} /> Refuser
                        </button>
                      </form>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
