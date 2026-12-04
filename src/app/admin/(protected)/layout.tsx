import { requireAdmin } from "@/lib/auth/require-admin";
import { logoutAction } from "@/lib/actions/admin/logout";
import { AdminNav } from "@/components/admin/AdminNav";
import { getSidebarCounters } from "@/lib/queries/admin/dashboard";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await requireAdmin();
  const { pendingPropositions, pendingDemandes, unreadMessages } = await getSidebarCounters();

  return (
    <div className="min-h-screen flex bg-[var(--color-surface-container-low)]">
      <AdminNav
        email={session.email}
        logoutAction={logoutAction}
        pendingPropositions={pendingPropositions}
        pendingDemandes={pendingDemandes}
        unreadMessages={unreadMessages}
      />

      {/* Décalage sur mobile pour le top bar fixe */}
      <main className="flex-1 overflow-y-auto lg:overflow-y-auto pt-14 lg:pt-0 min-w-0">
        {children}
      </main>
    </div>
  );
}
