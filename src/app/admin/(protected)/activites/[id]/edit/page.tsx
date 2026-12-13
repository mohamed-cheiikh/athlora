import { requireAdmin } from "@/lib/auth/require-admin";
import { getActiviteAdminById } from "@/lib/queries/admin/activites";
import { ActiviteForm } from "@/components/admin/ActiviteForm";
import { updateActiviteAction } from "@/lib/actions/admin/activites";
import { getAdminLocale, adminContentLocale } from "@/lib/admin/locale";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { notFound } from "next/navigation";

export default async function EditActivitePage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const activite = await getActiviteAdminById(Number(id));
  if (!activite) notFound();
  const defaultContentLocale = adminContentLocale(await getAdminLocale());

  const boundAction = updateActiviteAction.bind(null, activite.id);
  const titleLabel = activite.titreFr || activite.titreAr || activite.titreEn || `#${activite.id}`;

  return (
    <div className="p-6 md:p-8 max-w-3xl">
      <Link href={"/admin/activites"} className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--color-on-surface-variant)] hover:text-[var(--color-secondary)] mb-6">
        <ChevronLeft size={16} /> Activités
      </Link>
      <h1 className="text-2xl font-extrabold text-[var(--color-on-surface)] mb-8">
        Modifier : {titleLabel}
      </h1>
      <ActiviteForm
        activite={activite}
        action={boundAction}
        submitLabel="Enregistrer les modifications"
        defaultContentLocale={defaultContentLocale}
      />
    </div>
  );
}
