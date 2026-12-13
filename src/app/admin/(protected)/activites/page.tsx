import { requireAdmin } from "@/lib/auth/require-admin";
import { getActivitesAdmin, getActivitesCounts } from "@/lib/queries/admin/activites";
import Link from "next/link";
import { deleteActiviteAction, togglePublishActiviteAction } from "@/lib/actions/admin/activites";
import {
  Plus, Pencil, Eye, EyeOff, Search, MapPin, Clock,
  Compass, Inbox, CheckCircle2, EyeOff as HiddenIcon,
} from "lucide-react";
import { DeleteForm } from "@/components/admin/DeleteForm";
import { AdminListHeader, type StatCard } from "@/components/admin/AdminListHeader";
import { AdminEmptyState } from "@/components/admin/AdminEmptyState";
import { StatusBadge } from "@/components/admin/StatusBadge";

export default async function AdminActivitesPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; page?: string }>;
}) {
  await requireAdmin();
  const sp = await searchParams;
  const search = sp.search ?? "";
  const [{ items, total: _total }, counts] = await Promise.all([
    getActivitesAdmin(search, Number(sp.page ?? 1), 20),
    getActivitesCounts(),
  ]);

  const stats: StatCard[] = [
    { label: "Total",   value: counts.total,   tone: "slate",   icon: Inbox },
    { label: "Publiées", value: counts.publies, tone: "emerald", icon: CheckCircle2 },
    { label: "Masquées", value: counts.masques, tone: "slate",   icon: HiddenIcon },
  ];

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      <AdminListHeader
        title="Activités"
        subtitle="Expériences sportives et touristiques proposées aux visiteurs"
        stats={stats}
        filters={[]}
        filterParam="search"
        activeFilter={undefined}
        rightActions={
          <Link
            href={"/admin/activites/new"}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] text-white font-bold text-sm hover:opacity-90 transition-opacity shadow-[0_4px_12px_-2px_rgba(37,99,235,0.4)]"
          >
            <Plus size={16} strokeWidth={3} /> Nouvelle
          </Link>
        }
      />

      <form method="GET" className="mb-6 -mt-2">
        <div className="relative max-w-md">
          <Search size={16} className="absolute top-1/2 -translate-y-1/2 start-3 text-slate-400 pointer-events-none" />
          <input
            type="text"
            name="search"
            defaultValue={search}
            placeholder="Rechercher par titre ou ville…"
            className="w-full ps-10 pe-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]/40 focus:border-[#2563EB]"
          />
        </div>
      </form>

      {items.length === 0 ? (
        <AdminEmptyState
          icon={Compass}
          title={search ? "Aucun résultat" : "Aucune activité pour l'instant"}
          description={search ? `Rien trouvé pour "${search}"` : "Clique sur Nouvelle pour créer ta première activité."}
          tone="slate"
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((act) => (
            <article
              key={act.id}
              className={`group relative rounded-2xl border overflow-hidden shadow-[0_2px_8px_-2px_rgba(10,27,58,0.04)] hover:shadow-[0_8px_20px_-6px_rgba(10,27,58,0.12)] transition-all duration-200 bg-white ${
                act.publie ? "border-slate-200" : "border-slate-200 opacity-80"
              }`}
            >
              <div className="relative aspect-video bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] overflow-hidden">
                {act.image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={act.image} alt={act.titreFr ?? ""} className="w-full h-full object-cover" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute top-3 start-3 flex flex-wrap gap-1.5">
                  <span className="inline-flex items-center text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/95 text-[#0A1B3A]">
                    {act.categoriePrincipale}
                  </span>
                  <span className="inline-flex items-center text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/80 text-[#0A1B3A]">
                    {act.sousCategorie}
                  </span>
                </div>
                <div className="absolute top-3 end-3">
                  <StatusBadge tone={act.publie ? "emerald" : "slate"}>
                    {act.publie ? "Publiée" : "Masquée"}
                  </StatusBadge>
                </div>
              </div>

              <div className="p-4 space-y-2">
                {(() => {
                  const isAr = !act.titreFr && !!act.titreAr;
                  const titre = act.titreFr || act.titreAr || act.titreEn || "—";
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
                    {act.titreFr ? "FR" : act.titreAr ? "AR" : "—"}
                  </span>
                </div>

                <div className="flex items-center gap-3 text-xs text-slate-600 flex-wrap">
                  <span className="inline-flex items-center gap-1 font-semibold">
                    <MapPin size={12} className="text-[#FF5E00]" /> {act.zone}
                  </span>
                  {(act.dureeFr || act.dureeAr) && (
                    <span className="inline-flex items-center gap-1 font-semibold">
                      <Clock size={12} className="text-[#2563EB]" /> {act.dureeFr || act.dureeAr}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1.5 pt-3 border-t border-slate-100">
                  <Link
                    href={`/admin/activites/${act.id}/edit`}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#0A1B3A] text-white text-xs font-bold hover:bg-[#1E3A6F] transition-colors"
                  >
                    <Pencil size={13} /> Modifier
                  </Link>
                  <form action={togglePublishActiviteAction.bind(null, act.id, !act.publie)}>
                    <button
                      type="submit"
                      title={act.publie ? "Masquer" : "Publier"}
                      className="p-2 rounded-lg border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-[#2563EB] transition-colors"
                    >
                      {act.publie ? <EyeOff size={13} /> : <Eye size={13} />}
                    </button>
                  </form>
                  <DeleteForm action={deleteActiviteAction.bind(null, act.id)} />
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
