"use server";

import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { requireAdmin } from "@/lib/auth/require-admin";
import { db } from "@/db";
import {
  propositions,
  evenements,
  activites,
  hebergements,
} from "@/db/schema";
import type {
  EvenementInsert,
  ActiviteInsert,
  HebergementInsert,
} from "@/db/schema";

function slugify(str: string) {
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 150);
}

type AnyRecord = Record<string, unknown>;

function s(data: AnyRecord, key: string): string | undefined {
  const v = data[key];
  return typeof v === "string" && v.trim() ? v.trim() : undefined;
}

function n(data: AnyRecord, key: string): number | undefined {
  const v = data[key];
  if (typeof v === "number") return v;
  if (typeof v === "string" && v.trim()) {
    const parsed = Number(v);
    return Number.isFinite(parsed) ? parsed : undefined;
  }
  return undefined;
}

export async function approvePropositionAction(id: number): Promise<void> {
  const session = await requireAdmin();

  const [proposition] = await db
    .select()
    .from(propositions)
    .where(eq(propositions.id, id));

  if (!proposition) throw new Error("Proposition introuvable");
  if (proposition.statut !== "en_attente") {
    throw new Error("Cette proposition a déjà été traitée");
  }

  const data = proposition.data as AnyRecord;
  const now = new Date();
  const adminId = Number(session.sub);
  const locale = proposition.locale;
  const isFr = locale === "fr";
  const isAr = locale === "ar";

  const image = s(data, "imageUrl");

  if (proposition.type === "evenement") {
    const titre = s(data, "titre") ?? "evenement";
    const description = s(data, "description") ?? "";
    const lieu = s(data, "lieu") ?? "";
    const insert: EvenementInsert = {
      slug: `${slugify(titre)}-${Date.now()}`,
      titreFr: isFr ? titre : null,
      titreAr: isAr ? titre : null,
      descriptionFr: isFr ? description : null,
      descriptionAr: isAr ? description : null,
      sportType: (s(data, "sportType") ?? "autre") as EvenementInsert["sportType"],
      niveau: (s(data, "niveau") ?? null) as EvenementInsert["niveau"],
      dateDebut: new Date(s(data, "dateDebut") ?? now.toISOString()),
      lieuFr: isFr ? lieu : null,
      lieuAr: isAr ? lieu : null,
      zone: s(data, "zone") ?? "",
      prix: n(data, "prix"),
      image,
      publie: false,
    };
    await db.insert(evenements).values(insert);
  } else if (proposition.type === "activite") {
    const titre = s(data, "titre") ?? "activite";
    const description = s(data, "description") ?? "";
    const duree = s(data, "dureeTxt");
    const lieu = s(data, "lieu") ?? "";
    const insert: ActiviteInsert = {
      slug: `${slugify(titre)}-${Date.now()}`,
      titreFr: isFr ? titre : null,
      titreAr: isAr ? titre : null,
      descriptionFr: isFr ? description : null,
      descriptionAr: isAr ? description : null,
      categoriePrincipale: (s(data, "categoriePrincipale") ?? "sport") as ActiviteInsert["categoriePrincipale"],
      sousCategorie: s(data, "sousCategorie") ?? "autre",
      dureeFr: isFr ? duree : null,
      dureeAr: isAr ? duree : null,
      lieuFr: isFr ? lieu : null,
      lieuAr: isAr ? lieu : null,
      zone: s(data, "zone") ?? "",
      prix: n(data, "prix"),
      image,
      publie: false,
    };
    await db.insert(activites).values(insert);
  } else if (proposition.type === "hebergement") {
    const nom = s(data, "nom") ?? "hebergement";
    const description = s(data, "description") ?? "";
    const adresse = s(data, "adresse") ?? "";
    const insert: HebergementInsert = {
      slug: `${slugify(nom)}-${Date.now()}`,
      type: (s(data, "typeHebergement") ?? "hotel") as HebergementInsert["type"],
      nomFr: isFr ? nom : null,
      nomAr: isAr ? nom : null,
      descriptionFr: isFr ? description : null,
      descriptionAr: isAr ? description : null,
      adresse,
      zone: s(data, "zone") ?? "",
      lieuFr: isFr ? adresse : null,
      lieuAr: isAr ? adresse : null,
      tarifIndicatif: n(data, "tarifIndicatif"),
      image,
      publie: false,
    };
    await db.insert(hebergements).values(insert);
  }

  await db
    .update(propositions)
    .set({ statut: "approuve", reviewedAt: now, reviewedBy: adminId })
    .where(eq(propositions.id, id));

  revalidatePath("/admin/propositions");
  revalidatePath("/admin");
}

export async function rejectPropositionAction(id: number, motif?: string): Promise<void> {
  const session = await requireAdmin();

  const [proposition] = await db
    .select()
    .from(propositions)
    .where(eq(propositions.id, id));

  if (!proposition) throw new Error("Proposition introuvable");
  if (proposition.statut !== "en_attente") {
    throw new Error("Cette proposition a déjà été traitée");
  }

  await db
    .update(propositions)
    .set({
      statut: "refuse",
      motifRefus: motif?.trim() || null,
      reviewedAt: new Date(),
      reviewedBy: Number(session.sub),
    })
    .where(eq(propositions.id, id));

  revalidatePath("/admin/propositions");
  revalidatePath("/admin");
}
