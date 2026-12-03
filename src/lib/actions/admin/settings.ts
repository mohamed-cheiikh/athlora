"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth/require-admin";
import { upsertParametre } from "@/lib/queries/parametres";

export type SettingsState =
  | { ok: true; section: "accueil" | "contact" | "reseaux" }
  | { ok: false; section: "accueil" | "contact" | "reseaux"; errors: Record<string, string> }
  | null;

// ── Schemas ──────────────────────────────────────────────────────────

const trimmedString = (max: number) =>
  z.string().trim().max(max).optional().default("");

const optionalEmail = z
  .string()
  .trim()
  .optional()
  .default("")
  .refine((v) => v === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), {
    message: "Email invalide",
  });

const optionalUrl = z
  .string()
  .trim()
  .optional()
  .default("")
  .refine(
    (v) => {
      if (v === "") return true;
      try {
        const u = new URL(v);
        return u.protocol === "http:" || u.protocol === "https:";
      } catch {
        return false;
      }
    },
    { message: "URL invalide (http/https)" },
  );

const latField = z
  .string()
  .trim()
  .optional()
  .default("")
  .transform((v) => (v === "" ? null : Number(v)))
  .refine((n) => n === null || (!Number.isNaN(n) && n >= -90 && n <= 90), {
    message: "Latitude : nombre entre -90 et 90",
  });

const lngField = z
  .string()
  .trim()
  .optional()
  .default("")
  .transform((v) => (v === "" ? null : Number(v)))
  .refine((n) => n === null || (!Number.isNaN(n) && n >= -180 && n <= 180), {
    message: "Longitude : nombre entre -180 et 180",
  });

const accueilSchema = z.object({
  heroTitreFr: z.string().trim().min(1, "Titre FR obligatoire").max(160),
  heroTitreAr: z.string().trim().min(1, "Titre AR obligatoire").max(160),
  heroSousTitreFr: trimmedString(240),
  heroSousTitreAr: trimmedString(240),
  presentationFr: trimmedString(2000),
  presentationAr: trimmedString(2000),
});

const contactSchema = z.object({
  email: optionalEmail,
  telephone: trimmedString(30),
  whatsapp: z
    .string()
    .trim()
    .optional()
    .default("")
    .refine((v) => v === "" || /^\d{6,20}$/.test(v), {
      message: "WhatsApp : chiffres uniquement (6–20)",
    }),
  adresseFr: trimmedString(240),
  adresseAr: trimmedString(240),
  latitude: latField,
  longitude: lngField,
});

const reseauxSchema = z.object({
  facebook: optionalUrl,
  instagram: optionalUrl,
  tiktok: optionalUrl,
  youtube: optionalUrl,
});

// ── Helper ───────────────────────────────────────────────────────────

function toErrors(issues: z.ZodIssue[]): Record<string, string> {
  return Object.fromEntries(issues.map((i) => [i.path.join("."), i.message]));
}

// ── Actions ──────────────────────────────────────────────────────────

export async function updateAccueilAction(
  _: SettingsState,
  formData: FormData,
): Promise<SettingsState> {
  await requireAdmin();
  const parsed = accueilSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) {
    return { ok: false, section: "accueil", errors: toErrors(parsed.error.issues) };
  }
  await upsertParametre("accueil", parsed.data);
  revalidatePath("/admin/settings");
  revalidatePath("/", "layout");
  return { ok: true, section: "accueil" };
}

export async function updateContactAction(
  _: SettingsState,
  formData: FormData,
): Promise<SettingsState> {
  await requireAdmin();
  const parsed = contactSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) {
    return { ok: false, section: "contact", errors: toErrors(parsed.error.issues) };
  }
  await upsertParametre("contact", parsed.data);
  revalidatePath("/admin/settings");
  revalidatePath("/", "layout");
  return { ok: true, section: "contact" };
}

export async function updateReseauxAction(
  _: SettingsState,
  formData: FormData,
): Promise<SettingsState> {
  await requireAdmin();
  const parsed = reseauxSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) {
    return { ok: false, section: "reseaux", errors: toErrors(parsed.error.issues) };
  }
  await upsertParametre("reseaux", parsed.data);
  revalidatePath("/admin/settings");
  revalidatePath("/", "layout");
  return { ok: true, section: "reseaux" };
}
