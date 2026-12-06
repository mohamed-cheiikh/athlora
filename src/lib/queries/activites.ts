import { db } from "@/db";
import { activites } from "@/db/schema";
import { and, asc, eq, ilike, or, sql, type SQL } from "drizzle-orm";
import { attachPlaces, attachPlacesOne } from "@/lib/places";

export type ActivityFilters = {
  zone?: string;
  categorie?: "sport" | "tourisme";
  sousCategorie?: string;
  q?: string;
  tag?: string;
};

export async function getActivitesPubliees(filters: ActivityFilters = {}, page = 1, perPage = 9) {
  const conditions: SQL[] = [eq(activites.publie, true)];

  if (filters.zone) conditions.push(eq(activites.zone, filters.zone));
  if (filters.categorie) {
    conditions.push(
      eq(activites.categoriePrincipale, filters.categorie as typeof activites.categoriePrincipale._.data)
    );
  }
  if (filters.sousCategorie) conditions.push(eq(activites.sousCategorie, filters.sousCategorie));

  const tag = filters.tag?.trim();
  if (tag) {
    conditions.push(sql`${activites.tags} @> ${JSON.stringify([tag])}::jsonb`);
  }

  const q = filters.q?.trim();
  if (q) {
    const needle = `%${q}%`;
    const match = or(
      ilike(activites.titreFr, needle),
      ilike(activites.titreAr, needle),
      ilike(activites.titreEn, needle),
      ilike(activites.descriptionFr, needle),
    );
    if (match) conditions.push(match);
  }

  const where = and(...conditions);
  const offset = (page - 1) * perPage;

  const [rows, [{ count }]] = await Promise.all([
    db.select().from(activites).where(where).orderBy(asc(activites.titreFr)).limit(perPage).offset(offset),
    db.select({ count: sql<number>`cast(count(*) as int)` }).from(activites).where(where),
  ]);

  const items = await attachPlaces(rows, "activite");
  return { items, total: count, page, perPage, totalPages: Math.ceil(count / perPage) };
}

export async function getActiviteBySlug(slug: string) {
  const [row] = await db.select().from(activites).where(
    and(eq(activites.slug, slug), eq(activites.publie, true))
  );
  return attachPlacesOne(row ?? null, "activite");
}

export async function getActivitesSport(limit = 4) {
  const rows = await db.select().from(activites).where(
    and(eq(activites.publie, true), eq(activites.categoriePrincipale, "sport"))
  ).orderBy(asc(activites.titreFr)).limit(limit);
  return attachPlaces(rows, "activite");
}

export async function getActivitesTourisme(limit = 4) {
  const rows = await db.select().from(activites).where(
    and(eq(activites.publie, true), eq(activites.categoriePrincipale, "tourisme"))
  ).orderBy(asc(activites.titreFr)).limit(limit);
  return attachPlaces(rows, "activite");
}
