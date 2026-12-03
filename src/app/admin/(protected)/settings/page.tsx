import { requireAdmin } from "@/lib/auth/require-admin";
import { getAllParametres } from "@/lib/queries/parametres";
import { SettingsLayout } from "@/components/admin/SettingsLayout";

export default async function AdminSettingsPage() {
  await requireAdmin();
  const params = (await getAllParametres()) as Record<string, Record<string, unknown>>;

  const accueil = (params.accueil ?? {}) as Record<string, string>;
  const contact = (params.contact ?? {}) as Record<string, string | number | null>;
  const reseaux = (params.reseaux ?? {}) as Record<string, string>;

  return <SettingsLayout accueil={accueil} contact={contact} reseaux={reseaux} />;
}
