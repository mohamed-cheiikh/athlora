import { requireAdmin } from "@/lib/auth/require-admin";
import { getEvenementsAdmin, getEvenementsCounts } from "@/lib/queries/admin/evenements";
import Link from "next/link";
import { deleteEvenementAction, togglePublishEvenementAction } from "@/lib/actions/admin/evenements";
import {
  Plus, Pencil, Eye, EyeOff, Search, Calendar, MapPin,
  Trophy, Inbox, CheckCircle2, EyeOff as HiddenIcon,
} from "lucide-react";
import { DeleteForm } from "@/components/admin/DeleteForm";
import { AdminListHeader, type StatCard } from "@/components/admin/AdminListHeader";
import { AdminEmptyState } from "@/components/admin/AdminEmptyState";
import { StatusBadge } from "@/components/admin/StatusBadge";

function relativeDate(d: Date | string): string {
  const now = Date.now();
  const then = new Date(d).getTime();
  const diffDays = Math.floor((then - now) / 86400000);
  if (diffDays === 0) return "Aujourd'hui";
  if (diffDays === 1) return "Demain";
  if (diffDays === -1) return "Hier";
  if (diffDays > 0 && diffDays < 30) return `Dans ${diffDays} jours`;
  if (diffDays < 0 && diffDays > -30) return `Il y a ${Math.abs(diffDays)} jours`;
  return new Date(d).toLocaleDateString("fr-DZ", { day: "numeric", month: "short", year: "numeric" });
}

export default async function AdminEvenementsPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; page?: string }>;
}) {
  await requireAdmin();
  const sp = await searchParams;
  const search = sp.search ?? "";
  const page = Number(sp.page ?? 1);
  const [{ items, total: _total }, counts] = await Promise.all([
    getEvenementsAdmin(search, page, 20),
    getEvenementsCounts(),
  ]);

  const stats: StatCard[] = [
    { label: "Total",   value: counts.total,   tone: "slate",   icon: Inbox },
    { label: "Publiés", value: counts.publies, tone: "emerald", icon: CheckCircle2 },
    { label: "Masqués", value: counts.masques, tone: "slate",   icon: HiddenIcon },
  ];

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      <AdminListHeader
        title="Évènements"
        subtitle="Compétitions, trails, courses et rassemblements sportifs"
        stats={stats}
        filters={[]}
        filterParam="search"
        activeFilter={undefined}
        rightActions={
          <Link
            href={"/admin/evenements/new"}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-br from-[#FF5E00] to-[#E65500] text-white font-bold text-sm hover:opacity-90 transition-opacity shadow-[0_4px_12px_-2px_rgba(255,94,0,0.4)]"
          >
            <Plus size={16} strokeWidth={3} /> Nouveau
          </Link>
        }
      />

      {/* Search bar */}
      <form method="GET" className="mb-6 -mt-2">
        <div className="relative max-w-md">
          <Search size={16} className="absolute top-1/2 -translate-y-1/2 start-3 text-slate-400 pointer-events-none" />
          <input
            type="text"
            name="search"
            defaultValue={search}
            placeholder="Rechercher par titre ou ville…"
            className="w-full ps-10 pe-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-[#FF5E00]/40 focus:border-[#FF5E00]"
          />
        </div>
      </form>

      {items.length === 0 ? (
        <AdminEmptyState
          icon={Trophy}
          title={search ? "Aucun résultat" : "Aucun évènement pour l'instant"}
          description={search ? `Rien trouvé pour "${search}"` : "Clique sur Nouveau pour créer ton premier évènement sportif."}
          tone="slate"
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((ev) => (
            <article
              key={ev.id}
              className={`group relative rounded-2xl border overflow-hidden shadow-[0_2px_8px_-2px_rgba(10,27,58,0.04)] hover:shadow-[0_8px_20px_-6px_rgba(10,27,58,0.12)] transition-all duration-200 bg-white ${
                ev.publie ? "border-slate-200" : "border-slate-200 opacity-80"
              }`}
            >
              {/* Image */}
              <div className="relative aspect-video bg-gradient-to-br from-[#0A1B3A] to-[#1E3A6F] overflow-hidden">
                {ev.image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={ev.image} alt={ev.titreFr ?? ""} className="w-full h-full object-cover" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute top-3 start-3 flex flex-wrap gap-1.5">
                  <span className="inline-flex items-center text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/95 text-[#0A1B3A]">
                    {ev.sportType}
                  </span>
                  {ev.aLaUne && (
                    <span className="inline-flex items-center text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#FF5E00] text-white">
                      À la une
                    </span>
                  )}
                </div>
                <div className="absolute top-3 end-3">
                  <StatusBadge tone={ev.publie ? "emerald" : "slate"}>
                    {ev.publie ? "Publié" : "Masqué"}
                  </StatusBadge>
                </div>
              </div>

              {/* Body */}
              <div className="p-4 space-y-2">
                {(() => {
                  const isAr = !ev.titreFr && !!ev.titreAr;
                  const titre = ev.titreFr || ev.titreAr || ev.titreEn || "—";
                  return (
                    <h3
                      lang={isAr ? "ar" : "fr"}
                      dir={isAr ? "rtl" : "ltr"}
                      className="text-base font-extrabold text-[#0A1B3A] leading-tight line-clamp-2"
                    >
                      {titre}
                    </h3>
                  );
                })()}

                <div className="flex flex-wrap gap-1.5">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                    {ev.titreFr ? "FR" : ev.titreAr ? "AR" : "—"}
                  </span>
                </div>

                <div className="flex items-center gap-3 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1 font-semibold">
                    <MapPin size={12} className="text-[#FF5E00]" /> {ev.zone}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold">
                    <Calendar size={12} className="text-[#2563EB]" />
                    <bdi dir="ltr">{relativeDate(ev.dateDebut)}</bdi>
                  </span>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1.5 pt-3 border-t border-slate-100">
                  <Link
                    href={`/admin/evenements/${ev.id}/edit`}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#0A1B3A] text-white text-xs font-bold hover:bg-[#1E3A6F] transition-colors"
                  >
                    <Pencil size={13} /> Modifier
                  </Link>
                  <form action={togglePublishEvenementAction.bind(null, ev.id, !ev.publie)}>
                    <button
                      type="submit"
                      title={ev.publie ? "Masquer" : "Publier"}
                      className="p-2 rounded-lg border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-[#FF5E00] transition-colors"
                    >
                      {ev.publie ? <EyeOff size={13} /> : <Eye size={13} />}
                    </button>
                  </form>
                  <DeleteForm action={deleteEvenementAction.bind(null, ev.id)} />
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
