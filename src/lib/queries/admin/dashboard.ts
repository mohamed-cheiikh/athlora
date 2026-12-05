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
import { and, desc, eq, sql } from "drizzle-orm";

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

export async function getEvenementsBientotComplets(limit = 5) {
  try {
    const rows = await db
      .select({
        id: evenements.id,
        slug: evenements.slug,
        titreFr: evenements.titreFr,
        dateDebut: evenements.dateDebut,
        placesMax: evenements.placesMax,
        placesPrises: sql<number>`cast(coalesce(sum(case when ${demandesReservations.statut} = 'confirme' and ${demandesReservations.typeCible} = 'evenement' and ${demandesReservations.cibleId} = ${evenements.id} then ${demandesReservations.nbPersonnes} else 0 end), 0) as int)`,
      })
      .from(evenements)
      .leftJoin(demandesReservations, eq(demandesReservations.cibleId, evenements.id))
      .where(
        and(
          eq(evenements.publie, true),
          sql`${evenements.placesMax} is not null`,
          sql`${evenements.dateDebut} > now()`,
        ),
      )
      .groupBy(evenements.id)
      .orderBy(desc(evenements.dateDebut));

    const withRatio = rows
      .filter((r) => r.placesMax != null)
      .map((r) => ({
        ...r,
        placesRestantes: Math.max(0, (r.placesMax ?? 0) - r.placesPrises),
        ratio: r.placesPrises / (r.placesMax ?? 1),
      }))
      .filter((r) => r.ratio >= 0.8)
      .sort((a, b) => b.ratio - a.ratio)
      .slice(0, limit);

    return withRatio;
  } catch (err) {
    console.error("getEvenementsBientotComplets failed:", err);
    return [];
  }
}

export async function getSidebarCounters() {
  try {
    const [[props], [demandes], [msgs]] = await Promise.all([
      db
        .select({ count: sql<number>`cast(count(*) as int)` })
        .from(propositions)
        .where(eq(propositions.statut, "en_attente")),
      db
        .select({ count: sql<number>`cast(count(*) as int)` })
        .from(demandesReservations)
        .where(eq(demandesReservations.statut, "en_attente")),
      db
        .select({ count: sql<number>`cast(count(*) as int)` })
        .from(messagesContact)
        .where(eq(messagesContact.lu, false)),
    ]);
    return {
      pendingPropositions: props?.count ?? 0,
      pendingDemandes: demandes?.count ?? 0,
      unreadMessages: msgs?.count ?? 0,
    };
  } catch (err) {
    console.error("getSidebarCounters failed:", err);
    return { pendingPropositions: 0, pendingDemandes: 0, unreadMessages: 0 };
  }
}
