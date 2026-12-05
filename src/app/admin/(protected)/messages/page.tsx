import { requireAdmin } from "@/lib/auth/require-admin";
import { getMessagesAdmin, getMessagesCounts } from "@/lib/queries/admin/messages";
import { markLuAction, markAllLuAction } from "@/lib/actions/admin/messages";
import {
  MailOpen, Mail, Phone, Inbox, MailCheck, CheckCircle2,
} from "lucide-react";
import { AdminListHeader, type StatCard, type FilterPill } from "@/components/admin/AdminListHeader";
import { AdminEmptyState } from "@/components/admin/AdminEmptyState";
import { StatusBadge } from "@/components/admin/StatusBadge";

const SUJETS: Record<string, string> = {
  question_generale: "Question générale",
  partenariat:       "Partenariat",
  assistance:        "Assistance",
};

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

export default async function AdminMessagesPage({
  searchParams,
}: {
  searchParams: Promise<{ lu?: string; page?: string }>;
}) {
  await requireAdmin();
  const sp = await searchParams;
  const luFilter = sp.lu === "true" ? true : sp.lu === "false" ? false : undefined;
  const [{ items }, counts] = await Promise.all([
    getMessagesAdmin(luFilter, Number(sp.page ?? 1), 20),
    getMessagesCounts(),
  ]);

  const stats: StatCard[] = [
    { label: "Total",     value: counts.total,  tone: "slate",   icon: Inbox },
    { label: "Non lus",   value: counts.nonLus, tone: "orange",  icon: Mail },
    { label: "Lus",       value: counts.lus,    tone: "emerald", icon: MailCheck },
  ];

  const filters: FilterPill[] = [
    { value: "",      label: "Tous",     count: counts.total },
    { value: "false", label: "Non lus",  count: counts.nonLus, tone: "amber"   },
    { value: "true",  label: "Lus",      count: counts.lus,    tone: "emerald" },
  ];

  const exportUrl = sp.lu ? `/admin/api/export/messages?lu=${encodeURIComponent(sp.lu)}` : "/admin/api/export/messages";

  const rightActions = counts.nonLus > 0 ? (
    <form action={markAllLuAction}>
      <button
        type="submit"
        className="inline-flex items-center gap-2 text-xs font-bold px-4 py-2.5 rounded-xl bg-[#0A1B3A] hover:bg-[#1E3A6F] text-white transition-colors shadow-sm"
      >
        <MailCheck size={14} /> Tout marquer lu ({counts.nonLus})
      </button>
    </form>
  ) : null;

  const emptyMessage = sp.lu === "false"
    ? { icon: CheckCircle2, title: "Boîte à jour !", description: "Aucun message non lu. Bon travail.", tone: "emerald" as const }
    : { icon: Inbox, title: "Aucun message pour l'instant", description: "Les messages envoyés via la page Contact apparaîtront ici.", tone: "slate" as const };

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      <AdminListHeader
        title="Messages de contact"
        subtitle="Messages reçus via la page Contact du site public"
        stats={stats}
        filters={filters}
        filterParam="lu"
        activeFilter={sp.lu}
        exportUrl={exportUrl}
        rightActions={rightActions}
      />

      {items.length === 0 ? (
        <AdminEmptyState {...emptyMessage} />
      ) : (
        <div className="flex flex-col gap-3">
          {items.map((m) => {
            const cardBg = m.lu ? "bg-white" : "bg-orange-50/40";
            const cardBorder = m.lu ? "border-slate-200" : "border-orange-200/80";

            return (
              <article
                key={m.id}
                className={`relative rounded-2xl border p-5 shadow-[0_2px_8px_-2px_rgba(10,27,58,0.04)] hover:shadow-[0_8px_20px_-6px_rgba(10,27,58,0.1)] transition-all duration-200 ${cardBg} ${cardBorder}`}
              >
                {!m.lu && (
                  <div className="absolute inset-y-0 start-0 w-1 rounded-s-2xl bg-[#FF5E00]" />
                )}

                <div className="flex items-start gap-4 flex-wrap ps-2">
                  {/* Avatar */}
                  <div className={`w-12 h-12 rounded-xl text-white font-extrabold text-sm flex items-center justify-center shrink-0 shadow-sm ${
                    m.lu ? "bg-gradient-to-br from-slate-500 to-slate-700" : "bg-gradient-to-br from-[#FF5E00] to-[#E65500]"
                  }`}>
                    {initialsOf(m.nom)}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1.5">
                      <span className="font-extrabold text-[#0A1B3A]">{m.nom}</span>
                      {!m.lu && <StatusBadge tone="amber">Nouveau</StatusBadge>}
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 px-2.5 py-1 rounded-full bg-white border border-slate-200">
                        {SUJETS[m.sujet] ?? m.sujet}
                      </span>
                    </div>

                    <div className="flex items-center gap-x-4 gap-y-1 flex-wrap text-xs mb-3">
                      <a href={`mailto:${m.email}`} className="inline-flex items-center gap-1.5 text-[#FF5E00] hover:underline font-semibold">
                        <Mail size={12} /> <bdi dir="ltr">{m.email}</bdi>
                      </a>
                      {m.telephone && (
                        <a href={`tel:${m.telephone}`} className="inline-flex items-center gap-1.5 text-[#FF5E00] hover:underline font-semibold">
                          <Phone size={12} /> <bdi dir="ltr">{m.telephone}</bdi>
                        </a>
                      )}
                    </div>

                    <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line bg-white/70 border border-slate-200 rounded-lg px-4 py-3">
                      {m.message}
                    </p>
                  </div>

                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <span className="text-xs text-slate-500 font-semibold">{relativeDate(m.createdAt)}</span>
                    {!m.lu ? (
                      <form action={markLuAction.bind(null, m.id)}>
                        <button
                          type="submit"
                          className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider px-3 py-1.5 rounded-lg bg-white border-2 border-orange-200 text-orange-700 hover:bg-orange-50 hover:border-orange-300 transition-all"
                        >
                          <MailOpen size={12} /> Marquer lu
                        </button>
                      </form>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-emerald-600">
                        <MailCheck size={12} /> Lu
                      </span>
                    )}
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
