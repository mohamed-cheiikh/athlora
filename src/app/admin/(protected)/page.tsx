import { requireAdmin } from "@/lib/auth/require-admin";
import {
  getDashboardStats,
  getRecentRequests,
  getRecentMessages,
} from "@/lib/queries/admin/dashboard";
import { DashboardOverview } from "@/components/admin/DashboardOverview";

export default async function AdminDashboardPage() {
  await requireAdmin();
  const [stats, recentRequests, recentMessages] = await Promise.all([
    getDashboardStats(),
    getRecentRequests(6),
    getRecentMessages(4),
  ]);

  return (
    <DashboardOverview
      stats={stats}
      recentRequests={recentRequests}
      recentMessages={recentMessages}
    />
  );
}
