import { requireAdmin } from "@/lib/auth/require-admin";
import { getDemandesAdmin, getDemandesCounts } from "@/lib/queries/admin/demandes";
import { updateStatutAction } from "@/lib/actions/admin/demandes";
import {
  Phone, Calendar, Users, Mail,
  Inbox, Clock, CheckCircle2, XCircle,
} from "lucide-react";
import { AdminListHeader, type StatCard, type FilterPill } from "@/components/admin/AdminListHeader";
import { AdminEmptyState } from "@/components/admin/AdminEmptyState";
import { StatusBadge } from "@/components/admin/StatusBadge";

const STATUT_META = {
  en_attente: { label: "En attente", tone: "amber"   as const, cardBg: "bg-amber-50/40",   cardBorder: "border-amber-200/80" },
  confirme:   { label: "Confirmé",   tone: "emerald" as const, cardBg: "bg-emerald-50/30", cardBorder: "border-emerald-200/70" },
  annule:     { label: "Annulé",     tone: "rose"    as const, cardBg: "bg-rose-50/30",    cardBorder: "border-rose-200/70" },
};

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

export default async function AdminDemandesPage({
  searchParams,
}: {
  searchParams: Promise<{ statut?: Statut; page?: string }>;
}) {
  await requireAdmin();
  const sp = await searchParams;
  const [{ items }, counts] = await Promise.all([
    getDemandesAdmin(sp.statut, Number(sp.page ?? 1), 20),
    getDemandesCounts(),
  ]);

  const stats: StatCard[] = [
    { label: "Total",      value: counts.total,     tone: "slate",   icon: Inbox },
    { label: "En attente", value: counts.enAttente, tone: "amber",   icon: Clock },
    { label: "Confirmées", value: counts.confirme,  tone: "emerald", icon: CheckCircle2 },
    { label: "Annulées",   value: counts.annule,    tone: "rose",    icon: XCircle },
  ];

  const filters: FilterPill[] = [
    { value: "",           label: "Toutes",     count: counts.total },
    { value: "en_attente", label: "En attente", count: counts.enAttente, tone: "amber"   },
    { value: "confirme",   label: "Confirmées", count: counts.confirme,  tone: "emerald" },
    { value: "annule",     label: "Annulées",   count: counts.annule,    tone: "rose"    },
  ];

  const exportUrl = sp.statut
    ? `/admin/api/export/demandes?statut=${encodeURIComponent(sp.statut)}`
    : "/admin/api/export/demandes";

  const emptyMessage = sp.statut === "en_attente"
    ? { icon: CheckCircle2, title: "Tu es à jour !", description: "Aucune demande en attente de traitement.", tone: "emerald" as const }
    : { icon: Inbox, title: "Aucune demande pour l'instant", description: "Les réservations apparaîtront ici dès qu'un visiteur soumet un formulaire.", tone: "slate" as const };

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      <AdminListHeader
        title="Demandes de réservation"
        subtitle="Évènements, activités et hébergements réservés par les visiteurs"
        stats={stats}
        filters={filters}
        filterParam="statut"
        activeFilter={sp.statut}
        exportUrl={exportUrl}
      />

      {items.length === 0 ? (
        <AdminEmptyState {...emptyMessage} />
      ) : (
        <div className="flex flex-col gap-3">
          {items.map((d) => {
            const statutMeta = STATUT_META[d.statut];
            const typeLabel = d.typeCible === "evenement" ? "Évènement" : d.typeCible === "activite" ? "Activité" : "Hébergement";

            return (
              <article
                key={d.id}
                className={`rounded-2xl border p-5 shadow-[0_2px_8px_-2px_rgba(10,27,58,0.04)] hover:shadow-[0_8px_20px_-6px_rgba(10,27,58,0.1)] transition-all duration-200 ${statutMeta.cardBg} ${statutMeta.cardBorder}`}
              >
                <div className="flex items-start gap-4 flex-wrap">
                  {/* Avatar */}
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#0A1B3A] to-[#1E3A6F] text-white font-extrabold text-sm flex items-center justify-center shrink-0 shadow-sm">
                    {initialsOf(d.nomClient)}
                  </div>

                  <div className="flex-1 min-w-0">
                    {/* Header */}
                    <div className="flex items-center gap-2 flex-wrap mb-1.5">
                      <span className="font-extrabold text-[#0A1B3A]">{d.nomClient}</span>
                      <StatusBadge tone={statutMeta.tone}>{statutMeta.label}</StatusBadge>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 px-2.5 py-1 rounded-full bg-white border border-slate-200">
                        {typeLabel}
                      </span>
                    </div>

                    <p className="text-sm font-semibold text-slate-700 mb-2 line-clamp-1">{d.cibleTitre}</p>

                    <div className="flex items-center gap-x-4 gap-y-1.5 flex-wrap text-xs text-slate-600">
                      <a href={`tel:${d.telephone}`} className="inline-flex items-center gap-1.5 text-[#FF5E00] hover:underline font-semibold">
                        <Phone size={12} /> <bdi dir="ltr">{d.telephone}</bdi>
                      </a>
                      {d.email && (
                        <a href={`mailto:${d.email}`} className="inline-flex items-center gap-1.5 text-[#FF5E00] hover:underline font-semibold">
                          <Mail size={12} /> <bdi dir="ltr">{d.email}</bdi>
                        </a>
                      )}
                      {d.dateSouhaitee && (
                        <span className="inline-flex items-center gap-1 font-semibold">
                          <Calendar size={12} />
                          <bdi dir="ltr">{new Date(d.dateSouhaitee).toLocaleDateString("fr-DZ")}</bdi>
                          {d.dateFin && <> → <bdi dir="ltr">{new Date(d.dateFin).toLocaleDateString("fr-DZ")}</bdi></>}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 font-semibold">
                        <Users size={12} /> {d.nbPersonnes} pers.
                      </span>
                    </div>

                    {d.remarques && (
                      <p className="text-xs text-slate-600 mt-2 italic bg-white/70 border border-slate-200 rounded-lg px-3 py-2">
                        « {d.remarques} »
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <span className="text-xs text-slate-500 font-semibold">{relativeDate(d.createdAt)}</span>
                    <div className="flex items-center gap-1.5 flex-wrap justify-end">
                      {(["en_attente", "confirme", "annule"] as const).map((s) => {
                        const m = STATUT_META[s];
                        const isActive = d.statut === s;
                        const activeCls = s === "en_attente"
                          ? "bg-amber-100 text-amber-800 border-amber-300"
                          : s === "confirme"
                          ? "bg-emerald-100 text-emerald-800 border-emerald-300"
                          : "bg-rose-100 text-rose-800 border-rose-300";
                        return (
                          <form key={s} action={updateStatutAction.bind(null, d.id, s, undefined)}>
                            <button
                              type="submit"
                              disabled={isActive}
                              className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold uppercase tracking-wider border transition-all ${
                                isActive
                                  ? `${activeCls} cursor-default opacity-90`
                                  : "bg-white border-slate-200 text-slate-500 hover:border-slate-300 hover:text-slate-900"
                              }`}
                            >
                              {m.label}
                            </button>
                          </form>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
