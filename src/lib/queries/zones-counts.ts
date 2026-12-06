import { db } from "@/db";
import { evenements, activites, hebergements } from "@/db/schema";
import { and, eq, gte, sql } from "drizzle-orm";

export type ZoneCounts = {
  zone: string;
  evenements: number;
  activites: number;
  hebergements: number;
};

const ZONES = ["Alger", "Oran", "Mostaganem"] as const;

export async function getCountsByZone(): Promise<ZoneCounts[]> {
  const now = new Date();
  try {
    const [evRows, acRows, heRows] = await Promise.all([
      db
        .select({ zone: evenements.zone, count: sql<number>`cast(count(*) as int)` })
        .from(evenements)
        .where(and(eq(evenements.publie, true), gte(evenements.dateDebut, now)))
        .groupBy(evenements.zone),
      db
        .select({ zone: activites.zone, count: sql<number>`cast(count(*) as int)` })
        .from(activites)
        .where(eq(activites.publie, true))
        .groupBy(activites.zone),
      db
        .select({ zone: hebergements.zone, count: sql<number>`cast(count(*) as int)` })
        .from(hebergements)
        .where(eq(hebergements.publie, true))
        .groupBy(hebergements.zone),
    ]);

    const map = new Map<string, { evenements: number; activites: number; hebergements: number }>();
    for (const z of ZONES) {
      map.set(z, { evenements: 0, activites: 0, hebergements: 0 });
    }
    for (const r of evRows) {
      const curr = map.get(r.zone) ?? { evenements: 0, activites: 0, hebergements: 0 };
      curr.evenements = r.count;
      map.set(r.zone, curr);
    }
    for (const r of acRows) {
      const curr = map.get(r.zone) ?? { evenements: 0, activites: 0, hebergements: 0 };
      curr.activites = r.count;
      map.set(r.zone, curr);
    }
    for (const r of heRows) {
      const curr = map.get(r.zone) ?? { evenements: 0, activites: 0, hebergements: 0 };
      curr.hebergements = r.count;
      map.set(r.zone, curr);
    }

    return ZONES.map((z) => ({ zone: z, ...map.get(z)! }));
  } catch (err) {
    console.error("getCountsByZone failed:", err);
    return ZONES.map((z) => ({ zone: z, evenements: 0, activites: 0, hebergements: 0 }));
  }
}
