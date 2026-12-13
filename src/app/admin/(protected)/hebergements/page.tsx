import { requireAdmin } from "@/lib/auth/require-admin";
import { getHebergementsAdmin, getHebergementsCounts } from "@/lib/queries/admin/hebergements";
import Link from "next/link";
import { deleteHebergementAction, togglePublishHebergementAction } from "@/lib/actions/admin/hebergements";
import {
  Plus, Pencil, Eye, EyeOff, Search, MapPin, Tag,
  Building2, Inbox, CheckCircle2, EyeOff as HiddenIcon,
} from "lucide-react";
import { DeleteForm } from "@/components/admin/DeleteForm";
import { AdminListHeader, type StatCard } from "@/components/admin/AdminListHeader";
import { AdminEmptyState } from "@/components/admin/AdminEmptyState";
import { StatusBadge } from "@/components/admin/StatusBadge";

export default async function AdminHebergementsPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; page?: string }>;
}) {
  await requireAdmin();
  const sp = await searchParams;
  const search = sp.search ?? "";
  const [{ items, total: _total }, counts] = await Promise.all([
    getHebergementsAdmin(search, Number(sp.page ?? 1), 20),
    getHebergementsCounts(),
  ]);

  const stats: StatCard[] = [
    { label: "Total",    value: counts.total,   tone: "slate",   icon: Inbox },
    { label: "Publiés",  value: counts.publies, tone: "emerald", icon: CheckCircle2 },
    { label: "Masqués",  value: counts.masques, tone: "slate",   icon: HiddenIcon },
  ];

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      <AdminListHeader
        title="Hébergements"
        subtitle="Hôtels, auberges et motels partenaires pour les sportifs"
        stats={stats}
        filters={[]}
        filterParam="search"
        activeFilter={undefined}
        rightActions={
          <Link
            href={"/admin/hebergements/new"}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-br from-[#0A1B3A] to-[#1E3A6F] text-white font-bold text-sm hover:opacity-90 transition-opacity shadow-[0_4px_12px_-2px_rgba(10,27,58,0.4)]"
          >
            <Plus size={16} strokeWidth={3} /> Nouveau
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
            placeholder="Rechercher par nom ou ville…"
            className="w-full ps-10 pe-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-[#0A1B3A]/40 focus:border-[#0A1B3A]"
          />
        </div>
      </form>

      {items.length === 0 ? (
        <AdminEmptyState
          icon={Building2}
          title={search ? "Aucun résultat" : "Aucun hébergement pour l'instant"}
          description={search ? `Rien trouvé pour "${search}"` : "Clique sur Nouveau pour ajouter ton premier hébergement partenaire."}
          tone="slate"
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((h) => (
            <article
              key={h.id}
              className={`group relative rounded-2xl border overflow-hidden shadow-[0_2px_8px_-2px_rgba(10,27,58,0.04)] hover:shadow-[0_8px_20px_-6px_rgba(10,27,58,0.12)] transition-all duration-200 bg-white ${
                h.publie ? "border-slate-200" : "border-slate-200 opacity-80"
              }`}
            >
              <div className="relative aspect-video bg-gradient-to-br from-amber-500 to-orange-700 overflow-hidden">
                {h.image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={h.image} alt={h.nomFr ?? ""} className="w-full h-full object-cover" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute top-3 start-3 flex flex-wrap gap-1.5">
                  <span className="inline-flex items-center text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/95 text-[#0A1B3A]">
                    {h.type}
                  </span>
                </div>
                <div className="absolute top-3 end-3">
                  <StatusBadge tone={h.publie ? "emerald" : "slate"}>
                    {h.publie ? "Publié" : "Masqué"}
                  </StatusBadge>
                </div>
              </div>

              <div className="p-4 space-y-2">
                {(() => {
                  const isAr = !h.nomFr && !!h.nomAr;
                  const nom = h.nomFr || h.nomAr || h.nomEn || "—";
                  return (
                    <h3
                      lang={isAr ? "ar" : "fr"}
                      dir={isAr ? "rtl" : "ltr"}
                      className="text-base font-extrabold text-[#0A1B3A] leading-tight line-clamp-2"
                    >
                      {nom}
                    </h3>
                  );
                })()}

                <div className="flex flex-wrap gap-1.5">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                    {h.nomFr ? "FR" : h.nomAr ? "AR" : "—"}
                  </span>
                </div>

                <div className="flex items-center gap-3 text-xs text-slate-600 flex-wrap">
                  <span className="inline-flex items-center gap-1 font-semibold">
                    <MapPin size={12} className="text-[#FF5E00]" /> {h.zone}
                  </span>
                  {h.tarifIndicatif && (
                    <span className="inline-flex items-center gap-1 font-semibold">
                      <Tag size={12} className="text-emerald-600" />
                      <bdi dir="ltr">{h.tarifIndicatif} DA/nuit</bdi>
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1.5 pt-3 border-t border-slate-100">
                  <Link
                    href={`/admin/hebergements/${h.id}/edit`}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#0A1B3A] text-white text-xs font-bold hover:bg-[#1E3A6F] transition-colors"
                  >
                    <Pencil size={13} /> Modifier
                  </Link>
                  <form action={togglePublishHebergementAction.bind(null, h.id, !h.publie)}>
                    <button
                      type="submit"
                      title={h.publie ? "Masquer" : "Publier"}
                      className="p-2 rounded-lg border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-[#0A1B3A] transition-colors"
                    >
                      {h.publie ? <EyeOff size={13} /> : <Eye size={13} />}
                    </button>
                  </form>
                  <DeleteForm action={deleteHebergementAction.bind(null, h.id)} />
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
