import "server-only";
import { db } from "@/db";
import {
  evenements,
  activites,
  hebergements,
  demandesReservations,
  messagesContact,
  propositions,
} from "@/db/schema";
import { desc, eq, sql } from "drizzle-orm";

export async function getDashboardStats() {
  const [
    [events],
    [acts],
    [stays],
    [pending],
    [confirmed],
    [totalReqs],
    [unread],
    [totalMsgs],
    [pendingProps],
    [totalProps],
  ] = await Promise.all([
    db.select({ count: sql<number>`cast(count(*) as int)` }).from(evenements),
    db.select({ count: sql<number>`cast(count(*) as int)` }).from(activites),
    db.select({ count: sql<number>`cast(count(*) as int)` }).from(hebergements),
    db.select({ count: sql<number>`cast(count(*) as int)` }).from(demandesReservations).where(eq(demandesReservations.statut, "en_attente")),
    db.select({ count: sql<number>`cast(count(*) as int)` }).from(demandesReservations).where(eq(demandesReservations.statut, "confirme")),
    db.select({ count: sql<number>`cast(count(*) as int)` }).from(demandesReservations),
    db.select({ count: sql<number>`cast(count(*) as int)` }).from(messagesContact).where(eq(messagesContact.lu, false)),
    db.select({ count: sql<number>`cast(count(*) as int)` }).from(messagesContact),
    db.select({ count: sql<number>`cast(count(*) as int)` }).from(propositions).where(eq(propositions.statut, "en_attente")),
    db.select({ count: sql<number>`cast(count(*) as int)` }).from(propositions),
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
    pendingPropositions: pendingProps?.count ?? 0,
    totalPropositions: totalProps?.count ?? 0,
  };
}

export async function getRecentRequests(limit = 6) {
  return db.select().from(demandesReservations).orderBy(desc(demandesReservations.createdAt)).limit(limit);
}

export async function getRecentMessages(limit = 4) {
  return db.select().from(messagesContact).orderBy(desc(messagesContact.createdAt)).limit(limit);
}

export async function getRecentPropositions(limit = 4) {
  return db.select().from(propositions).orderBy(desc(propositions.createdAt)).limit(limit);
}
