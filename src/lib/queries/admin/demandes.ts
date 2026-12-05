import { db } from "@/db";
import { demandesReservations } from "@/db/schema";
import { desc, eq, sql } from "drizzle-orm";

export async function getDemandesAdmin(statut?: string, page = 1, perPage = 20) {
  const where = statut
    ? eq(demandesReservations.statut, statut as typeof demandesReservations.statut._.data)
    : undefined;

  const offset = (page - 1) * perPage;
  const [rows, [{ count }]] = await Promise.all([
    db.select().from(demandesReservations).where(where).orderBy(desc(demandesReservations.createdAt)).limit(perPage).offset(offset),
    db.select({ count: sql<number>`cast(count(*) as int)` }).from(demandesReservations).where(where),
  ]);

  return { items: rows, total: count };
}

export async function getDemandesCounts() {
  try {
    const rows = await db
      .select({ statut: demandesReservations.statut, count: sql<number>`cast(count(*) as int)` })
      .from(demandesReservations)
      .groupBy(demandesReservations.statut);
    const by: Record<string, number> = { en_attente: 0, confirme: 0, annule: 0 };
    let total = 0;
    for (const r of rows) {
      by[r.statut] = r.count;
      total += r.count;
    }
    return { total, enAttente: by.en_attente, confirme: by.confirme, annule: by.annule };
  } catch (err) {
    console.error("getDemandesCounts failed:", err);
    return { total: 0, enAttente: 0, confirme: 0, annule: 0 };
  }
}

export async function getDemandesForExport(statut?: string) {
  const where = statut
    ? eq(demandesReservations.statut, statut as typeof demandesReservations.statut._.data)
    : undefined;
  return db
    .select()
    .from(demandesReservations)
    .where(where)
    .orderBy(desc(demandesReservations.createdAt));
}

export async function getDemandeById(id: number) {
  const [row] = await db.select().from(demandesReservations).where(eq(demandesReservations.id, id));
  return row ?? null;
}

export async function updateStatutDemande(
  id: number,
  statut: "en_attente" | "confirme" | "annule",
  noteAdmin?: string
) {
  const [row] = await db
    .update(demandesReservations)
    .set({ statut, ...(noteAdmin !== undefined && { noteAdmin }) })
    .where(eq(demandesReservations.id, id))
    .returning();
  return row ?? null;
}
