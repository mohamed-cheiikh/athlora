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
