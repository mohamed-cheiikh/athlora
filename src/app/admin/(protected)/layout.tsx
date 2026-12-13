import { requireAdmin } from "@/lib/auth/require-admin";
import { logoutAction } from "@/lib/actions/admin/logout";
import { AdminNav, type AdminNavLabels } from "@/components/admin/AdminNav";
import { getSidebarCounters } from "@/lib/queries/admin/dashboard";
import { getAdminLocale } from "@/lib/admin/locale";

async function loadAdminLabels(locale: "fr" | "ar" | "en"): Promise<AdminNavLabels> {
  const messages = (await import(`../../../../messages/${locale}.json`)).default as {
    admin: Record<string, string>;
    nav?: Record<string, string>;
  };
  const a = messages.admin;
  const openMenu = messages.nav?.openMenu ?? "Menu";
  const closeMenu = messages.nav?.closeMenu ?? "Close";
  return {
    dashboard: a.dashboard,
    events: a.events,
    activities: a.activities,
    stays: a.stays,
    propositions: a.propositions,
    requests: a.requests,
    messages: a.messages,
    settings: a.settings,
    mainNav: a.mainNav,
    publicSite: a.publicSite,
    connected: a.connected,
    logout: a.logout,
    localeLabel: a.localeLabel,
    openMenu,
    closeMenu,
  };
}

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await requireAdmin();
  const [{ pendingPropositions, pendingDemandes, unreadMessages }, locale] = await Promise.all([
    getSidebarCounters(),
    getAdminLocale(),
  ]);
  const labels = await loadAdminLabels(locale);
  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <div lang={locale} dir={dir} className="min-h-screen flex bg-[var(--color-surface-container-low)]">
      <AdminNav
        email={session.email}
        logoutAction={logoutAction}
        pendingPropositions={pendingPropositions}
        pendingDemandes={pendingDemandes}
        unreadMessages={unreadMessages}
        locale={locale}
        labels={labels}
      />

      {/* Décalage sur mobile pour le top bar fixe */}
      <main className="flex-1 overflow-y-auto lg:overflow-y-auto pt-14 lg:pt-0 min-w-0">
        {children}
      </main>
    </div>
  );
}
