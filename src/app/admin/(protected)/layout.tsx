import { requireAdmin } from "@/lib/auth/require-admin";
import { logoutAction } from "@/lib/actions/admin/logout";
import { AdminNav } from "@/components/admin/AdminNav";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await requireAdmin();

  return (
    <div className="min-h-screen flex bg-[var(--color-surface-container-low)]">
      <AdminNav email={session.email} logoutAction={logoutAction} />

      {/* Décalage sur mobile pour le top bar fixe */}
      <main className="flex-1 overflow-y-auto lg:overflow-y-auto pt-14 lg:pt-0 min-w-0">
        {children}
      </main>
    </div>
  );
}
