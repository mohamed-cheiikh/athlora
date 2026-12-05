import { db } from "@/db";
import { messagesContact } from "@/db/schema";
import { desc, eq, sql } from "drizzle-orm";

export async function getMessagesAdmin(lu?: boolean, page = 1, perPage = 20) {
  const where = lu !== undefined ? eq(messagesContact.lu, lu) : undefined;

  const offset = (page - 1) * perPage;
  const [rows, [{ count }]] = await Promise.all([
    db.select().from(messagesContact).where(where).orderBy(desc(messagesContact.createdAt)).limit(perPage).offset(offset),
    db.select({ count: sql<number>`cast(count(*) as int)` }).from(messagesContact).where(where),
  ]);

  return { items: rows, total: count };
}

export async function getMessagesCounts() {
  try {
    const rows = await db
      .select({ lu: messagesContact.lu, count: sql<number>`cast(count(*) as int)` })
      .from(messagesContact)
      .groupBy(messagesContact.lu);
    let total = 0, nonLus = 0, lus = 0;
    for (const r of rows) {
      total += r.count;
      if (r.lu) lus += r.count;
      else nonLus += r.count;
    }
    return { total, nonLus, lus };
  } catch (err) {
    console.error("getMessagesCounts failed:", err);
    return { total: 0, nonLus: 0, lus: 0 };
  }
}

export async function getMessagesForExport(lu?: boolean) {
  const where = lu !== undefined ? eq(messagesContact.lu, lu) : undefined;
  return db
    .select()
    .from(messagesContact)
    .where(where)
    .orderBy(desc(messagesContact.createdAt));
}

export async function markMessageLu(id: number) {
  const [row] = await db
    .update(messagesContact)
    .set({ lu: true })
    .where(eq(messagesContact.id, id))
    .returning();
  return row ?? null;
}

export async function markAllMessagesLu() {
  await db.update(messagesContact).set({ lu: true }).where(eq(messagesContact.lu, false));
}
