import "server-only";
import { db } from "@/db";
import { propositions } from "@/db/schema";
import { desc, eq, sql } from "drizzle-orm";

type Statut = "en_attente" | "approuve" | "refuse";

export async function getPropositionsAdmin(statut?: Statut, page = 1, perPage = 20) {
  const where = statut ? eq(propositions.statut, statut) : undefined;
  const offset = (page - 1) * perPage;

  const [rows, [{ count }]] = await Promise.all([
    db
      .select()
      .from(propositions)
      .where(where)
      .orderBy(desc(propositions.createdAt))
      .limit(perPage)
      .offset(offset),
    db
      .select({ count: sql<number>`cast(count(*) as int)` })
      .from(propositions)
      .where(where),
  ]);

  return { items: rows, total: count };
}

export async function getPropositionsForExport(statut?: Statut) {
  const where = statut ? eq(propositions.statut, statut) : undefined;
  return db
    .select()
    .from(propositions)
    .where(where)
    .orderBy(desc(propositions.createdAt));
}

export async function getPropositionById(id: number) {
  const [row] = await db.select().from(propositions).where(eq(propositions.id, id));
  return row ?? null;
}

export async function countPendingPropositions(): Promise<number> {
  try {
    const [{ count }] = await db
      .select({ count: sql<number>`cast(count(*) as int)` })
      .from(propositions)
      .where(eq(propositions.statut, "en_attente"));
    return count;
  } catch (err) {
    console.error("countPendingPropositions failed:", err);
    return 0;
  }
}

export async function getPropositionsCounts() {
  try {
    const rows = await db
      .select({ statut: propositions.statut, count: sql<number>`cast(count(*) as int)` })
      .from(propositions)
      .groupBy(propositions.statut);
    const by: Record<string, number> = { en_attente: 0, approuve: 0, refuse: 0 };
    let total = 0;
    for (const r of rows) {
      by[r.statut] = r.count;
      total += r.count;
    }
    return { total, enAttente: by.en_attente, approuve: by.approuve, refuse: by.refuse };
  } catch (err) {
    console.error("getPropositionsCounts failed:", err);
    return { total: 0, enAttente: 0, approuve: 0, refuse: 0 };
  }
}
