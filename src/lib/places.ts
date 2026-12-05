import "server-only";
import { db } from "@/db";
import { demandesReservations } from "@/db/schema";
import { and, eq, inArray, sql } from "drizzle-orm";

export type WithPlaces<T> = T & {
  placesPrises: number;
  placesRestantes: number | null;
  complet: boolean;
  dernieresPlaces: boolean;
};

const DERNIERES_PLACES_SEUIL = 5;

async function countConfirmed(
  typeCible: "evenement" | "activite",
  ids: readonly number[],
): Promise<Map<number, number>> {
  if (ids.length === 0) return new Map();
  const rows = await db
    .select({
      cibleId: demandesReservations.cibleId,
      count: sql<number>`cast(count(*) as int)`,
      sumPersonnes: sql<number>`cast(coalesce(sum(${demandesReservations.nbPersonnes}), 0) as int)`,
    })
    .from(demandesReservations)
    .where(
      and(
        eq(demandesReservations.typeCible, typeCible),
        eq(demandesReservations.statut, "confirme"),
        inArray(demandesReservations.cibleId, ids as number[]),
      ),
    )
    .groupBy(demandesReservations.cibleId);
  return new Map(rows.map((r) => [r.cibleId, r.sumPersonnes]));
}

export async function attachPlaces<
  T extends { id: number; placesMax: number | null },
>(items: readonly T[], typeCible: "evenement" | "activite"): Promise<WithPlaces<T>[]> {
  const ids = items.map((i) => i.id);
  const map = await countConfirmed(typeCible, ids);
  return items.map((item) => {
    const placesPrises = map.get(item.id) ?? 0;
    if (item.placesMax == null) {
      return {
        ...item,
        placesPrises,
        placesRestantes: null,
        complet: false,
        dernieresPlaces: false,
      };
    }
    const restantes = Math.max(0, item.placesMax - placesPrises);
    return {
      ...item,
      placesPrises,
      placesRestantes: restantes,
      complet: restantes === 0,
      dernieresPlaces: restantes > 0 && restantes <= DERNIERES_PLACES_SEUIL,
    };
  });
}

export async function attachPlacesOne<
  T extends { id: number; placesMax: number | null },
>(item: T | null, typeCible: "evenement" | "activite"): Promise<WithPlaces<T> | null> {
  if (!item) return null;
  const [withPlaces] = await attachPlaces([item], typeCible);
  return withPlaces;
}
