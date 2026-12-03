import { requireAdmin } from "@/lib/auth/require-admin";
import {
  getDashboardStats,
  getRecentRequests,
  getRecentMessages,
  getRecentPropositions,
} from "@/lib/queries/admin/dashboard";
import { DashboardOverview } from "@/components/admin/DashboardOverview";

export default async function AdminDashboardPage() {
  await requireAdmin();
  const [stats, recentRequests, recentMessages, recentPropositions] = await Promise.all([
    getDashboardStats(),
    getRecentRequests(6),
    getRecentMessages(4),
    getRecentPropositions(4),
  ]);

  return (
    <DashboardOverview
      stats={stats}
      recentRequests={recentRequests}
      recentMessages={recentMessages}
      recentPropositions={recentPropositions}
    />
  );
}
