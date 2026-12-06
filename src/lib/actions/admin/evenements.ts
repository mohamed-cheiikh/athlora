"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth/require-admin";
import {
  createEvenement, updateEvenement, deleteEvenement, togglePublishEvenement,
} from "@/lib/queries/admin/evenements";
import { uploadImageAction } from "./upload-image";
import { safeHttpUrl } from "@/lib/safe-url";
import type { EvenementInsert } from "@/db/schema";

function slugify(str: string) {
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 150);
}

function parseGalerie(raw: string | undefined): string[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((u): u is string => typeof u === "string").slice(0, 4) : [];
  } catch {
    return [];
  }
}

function parseTags(raw: string | undefined): string[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((t): t is string => typeof t === "string")
      .map((t) => t.trim().toLowerCase().slice(0, 40))
      .filter((t) => t.length > 0 && /^[a-z0-9_-]+$/.test(t))
      .slice(0, 10);
  } catch {
    return [];
  }
}

function formToInsert(fd: FormData, imageUrl?: string | null): EvenementInsert {
  return {
    slug:          fd.get("slug")?.toString().trim() || slugify(fd.get("titreFr")?.toString() ?? "event") + "-" + Date.now(),
    titreFr:       fd.get("titreFr")?.toString().trim() ?? "",
    titreAr:       fd.get("titreAr")?.toString().trim() || null,
    titreEn:       fd.get("titreEn")?.toString().trim() || null,
    descriptionFr: fd.get("descriptionFr")?.toString().trim() ?? "",
    descriptionAr: fd.get("descriptionAr")?.toString().trim() || null,
    programmeFr:   fd.get("programmeFr")?.toString().trim() || null,
    programmeAr:   fd.get("programmeAr")?.toString().trim() || null,
    conditionsFr:  fd.get("conditionsFr")?.toString().trim() || null,
    conditionsAr:  fd.get("conditionsAr")?.toString().trim() || null,
    sportType:     fd.get("sportType") as EvenementInsert["sportType"] ?? "autre",
    niveau:        (fd.get("niveau")?.toString() || null) as EvenementInsert["niveau"],
    dateDebut:             new Date(fd.get("dateDebut")?.toString() ?? ""),
    dateFin:               fd.get("dateFin")?.toString() ? new Date(fd.get("dateFin")!.toString()) : null,
    dateInscriptionDebut:  fd.get("dateInscriptionDebut")?.toString() ? new Date(fd.get("dateInscriptionDebut")!.toString()) : null,
    dateInscriptionFin:    fd.get("dateInscriptionFin")?.toString() ? new Date(fd.get("dateInscriptionFin")!.toString()) : null,
    prix:                  fd.get("prix")?.toString() ? Number(fd.get("prix")) : null,
    placesMax:             fd.get("placesMax")?.toString() ? Number(fd.get("placesMax")) : null,
    aLaUne:                fd.get("aLaUne") === "on",
    publie:                fd.get("publie") === "on",
    siteWeb:               safeHttpUrl(fd.get("siteWeb")?.toString()),
    instagram:             safeHttpUrl(fd.get("instagram")?.toString()),
    tiktok:                safeHttpUrl(fd.get("tiktok")?.toString()),
    facebook:              safeHttpUrl(fd.get("facebook")?.toString()),
    zone:          fd.get("zone")?.toString().trim() ?? "",
    lieuFr:        fd.get("lieuFr")?.toString().trim() ?? "",
    lieuAr:        fd.get("lieuAr")?.toString().trim() || null,
    latitude:      fd.get("latitude")?.toString() ? Number(fd.get("latitude")) : null,
    longitude:     fd.get("longitude")?.toString() ? Number(fd.get("longitude")) : null,
    mapsUrl:       safeHttpUrl(fd.get("mapsUrl")?.toString()),
    image:         imageUrl ?? (fd.get("imageExistante")?.toString() || null),
    galerie:       parseGalerie(fd.get("galerie")?.toString()),
    tags:          parseTags(fd.get("tags")?.toString()),
  };
}

export async function createEvenementAction(_: unknown, formData: FormData) {
  await requireAdmin();

  let imageUrl: string | null = null;
  const imageFile = formData.get("image") as File | null;
  if (imageFile && imageFile.size > 0) {
    const imgFd = new FormData();
    imgFd.append("image", imageFile);
    imageUrl = await uploadImageAction(imgFd);
  }

  await createEvenement(formToInsert(formData, imageUrl));
  revalidatePath("/admin/evenements");
  redirect("/admin/evenements");
}

export async function updateEvenementAction(id: number, _: unknown, formData: FormData) {
  await requireAdmin();

  let imageUrl: string | undefined = undefined;
  const imageFile = formData.get("image") as File | null;
  if (imageFile && imageFile.size > 0) {
    const imgFd = new FormData();
    imgFd.append("image", imageFile);
    imageUrl = (await uploadImageAction(imgFd)) ?? undefined;
  }

  const data = formToInsert(formData, imageUrl);
  await updateEvenement(id, data);
  revalidatePath("/admin/evenements");
  redirect("/admin/evenements");
}

export async function deleteEvenementAction(id: number) {
  await requireAdmin();
  await deleteEvenement(id);
  revalidatePath("/admin/evenements");
}

export async function togglePublishEvenementAction(id: number, publie: boolean) {
  await requireAdmin();
  await togglePublishEvenement(id, publie);
  revalidatePath("/admin/evenements");
}
