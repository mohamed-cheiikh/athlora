import { db } from "@/db";
import { evenements, activites, hebergements, demandesReservations, messagesContact, type DemandeReservation, type MessageContact } from "@/db/schema";
import { desc, eq, sql } from "drizzle-orm";

export async function getDashboardStats() {
  try {
    const [[events], [acts], [stays], [pending], [confirmed], [totalReqs], [unread], [totalMsgs]] = await Promise.all([
      db.select({ count: sql<number>`cast(count(*) as int)` }).from(evenements),
      db.select({ count: sql<number>`cast(count(*) as int)` }).from(activites),
      db.select({ count: sql<number>`cast(count(*) as int)` }).from(hebergements),
      db.select({ count: sql<number>`cast(count(*) as int)` }).from(demandesReservations).where(eq(demandesReservations.statut, "en_attente")),
      db.select({ count: sql<number>`cast(count(*) as int)` }).from(demandesReservations).where(eq(demandesReservations.statut, "confirme")),
      db.select({ count: sql<number>`cast(count(*) as int)` }).from(demandesReservations),
      db.select({ count: sql<number>`cast(count(*) as int)` }).from(messagesContact).where(eq(messagesContact.lu, false)),
      db.select({ count: sql<number>`cast(count(*) as int)` }).from(messagesContact),
    ]);

    return {
      totalEvents: events?.count ?? 0,
      totalActivities: acts?.count ?? 0,
      totalStays: stays?.count ?? 0,
      pendingRequests: pending?.count ?? 0,
      confirmedRequests: confirmed?.count ?? 0,
      totalRequests: totalReqs?.count ?? 0,
      unreadMessages: unread?.count ?? 0,
      totalMessages: totalMsgs?.count ?? 0,
    };
  } catch (error) {
    console.error("Error fetching dashboard stats:", error);
    return {
      totalEvents: 0,
      totalActivities: 0,
      totalStays: 0,
      pendingRequests: 0,
      confirmedRequests: 0,
      totalRequests: 0,
      unreadMessages: 0,
      totalMessages: 0,
    };
  }
}

export async function getRecentRequests(limit = 6): Promise<DemandeReservation[]> {
  try {
    return await db.select().from(demandesReservations).orderBy(desc(demandesReservations.createdAt)).limit(limit);
  } catch (error) {
    console.error("Error fetching recent requests:", error);
    return [];
  }
}

export async function getRecentMessages(limit = 4): Promise<MessageContact[]> {
  try {
    return await db.select().from(messagesContact).orderBy(desc(messagesContact.createdAt)).limit(limit);
  } catch (error) {
    console.error("Error fetching recent messages:", error);
    return [];
  }
}
