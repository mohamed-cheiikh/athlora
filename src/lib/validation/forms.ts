import { z } from "zod";

const phone = z.string().min(9, "invalidPhone").max(20, "invalidPhone");
const name  = z.string().min(2, "required").max(120, "required");
const email = z.string().email("invalidEmail");
const emailOpt = z.string().email("invalidEmail").or(z.literal("")).optional();
const dateOpt = z.preprocess(
  (v) => (v === "" || v == null ? undefined : v),
  z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "invalidDate").optional(),
);
const strOpt = (max: number) => z.preprocess(
  (v) => (v === "" || v == null ? undefined : v),
  z.string().trim().max(max).optional(),
);
const nbPersonnesOpt = z.preprocess(
  (v) => (v === "" || v == null ? undefined : v),
  z.coerce.number().int().min(1, "minPeople").max(20, "maxPeople").optional(),
);

export const registerEventSchema = z.object({
  cibleId:        z.coerce.number().int().positive(),
  cibleTitre:     z.string().max(200),
  locale:         z.enum(["fr", "ar"]).default("fr"),
  nomClient:      name,
  telephone:      phone,
  email:          emailOpt,
  dateNaissance:  dateOpt,
  lieuNaissance:  strOpt(120),
  nbPersonnes:    nbPersonnesOpt,
  remarques:      z.string().max(500).optional(),
  _hp:            z.literal(""),
});

export const bookActivitySchema = z.object({
  cibleId:        z.coerce.number().int().positive(),
  cibleTitre:     z.string().max(200),
  locale:         z.enum(["fr", "ar"]).default("fr"),
  nomClient:      name,
  telephone:      phone,
  email:          emailOpt,
  dateSouhaitee:  z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "dateFuture"),
  dateNaissance:  dateOpt,
  lieuNaissance:  strOpt(120),
  nbPersonnes:    nbPersonnesOpt,
  remarques:      z.string().max(500).optional(),
  _hp:            z.literal(""),
});

export const bookStaySchema = z.object({
  cibleId:         z.coerce.number().int().positive(),
  cibleTitre:      z.string().max(200),
  locale:          z.enum(["fr", "ar"]).default("fr"),
  nomClient:       name,
  telephone:       phone,
  email:           emailOpt,
  dateSouhaitee:   z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "dateFuture"),
  dateFin:         z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "dateFuture"),
  dateNaissance:   dateOpt,
  lieuNaissance:   strOpt(120),
  nbPersonnes:     nbPersonnesOpt,
  remarques:       z.string().max(500).optional(),
  _hp:             z.literal(""),
}).refine((d) => d.dateSouhaitee < d.dateFin, { message: "dateOrder", path: ["dateFin"] });

export const contactSchema = z.object({
  locale:    z.enum(["fr", "ar"]).default("fr"),
  nom:       name,
  email:     email,
  telephone: phone.optional().or(z.literal("")).optional(),
  sujet:     z.enum(["question_generale", "partenariat", "assistance"]),
  message:   z.string().min(10, "required").max(2000, "required"),
  _hp:       z.literal(""),
});

export type RegisterEventInput = z.infer<typeof registerEventSchema>;
export type BookActivityInput  = z.infer<typeof bookActivitySchema>;
export type BookStayInput      = z.infer<typeof bookStaySchema>;
export type ContactInput       = z.infer<typeof contactSchema>;

// ── Propositions publiques (soumission d'un évènement, activité ou hébergement) ──

const sportTypes          = ["course", "randonnee", "cyclisme", "natation", "trail", "autre"] as const;
const niveaux             = ["debutant", "intermediaire", "confirme", "expert"] as const;
const activiteCategories  = ["sport", "tourisme"] as const;
const hebergementTypes    = ["hotel", "auberge", "motel"] as const;

const urlOpt = z.preprocess(
  (v) => (v === "" || v == null ? undefined : v),
  z.string().trim().url("invalidUrl").max(255).optional(),
);

const propositionBase = {
  proposerNom:   name,
  proposerEmail: email,
  proposerTel:   phone,
  locale:        z.enum(["fr", "ar"]).default("fr"),
  siteWeb:       urlOpt,
  instagram:     urlOpt,
  tiktok:        urlOpt,
  facebook:      urlOpt,
  _hp:           z.literal(""),
};

const titre    = z.string().trim().min(3, "required").max(200);
const descrip  = z.string().trim().min(20, "required").max(5000);
const lieu     = z.string().trim().min(2, "required").max(200);
const zone     = z.string().trim().min(2, "required").max(80);
const priceOpt = z.preprocess(
  (v) => (v === "" || v == null ? undefined : v),
  z.coerce.number().int().nonnegative().optional(),
);
const isTrustedBlobUrl = (v: string) => {
  try {
    const u = new URL(v);
    if (u.protocol !== "https:") return false;
    const h = u.hostname;
    return h.endsWith(".public.blob.vercel-storage.com") || h === "public.blob.vercel-storage.com";
  } catch {
    return false;
  }
};

const imageUrlOpt = z
  .string()
  .url()
  .refine(isTrustedBlobUrl, "imageUrl must be a Vercel Blob URL")
  .optional()
  .or(z.literal(""))
  .transform((v) => v || undefined);

const placesMaxOpt = z.preprocess(
  (v) => (v === "" || v == null ? undefined : v),
  z.coerce.number().int().positive().max(100000).optional(),
);

export const proposeEventSchema = z.object({
  type:                 z.literal("evenement"),
  ...propositionBase,
  titre,
  description:          descrip,
  sportType:            z.enum(sportTypes),
  niveau:               z.enum(niveaux).optional().or(z.literal("")),
  dateDebut:            z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "dateFuture"),
  dateInscriptionDebut: dateOpt,
  dateInscriptionFin:   dateOpt,
  lieu,
  zone,
  prix:                 priceOpt,
  placesMax:            placesMaxOpt,
  imageUrl:             imageUrlOpt,
});

export const proposeActivitySchema = z.object({
  type:                 z.literal("activite"),
  ...propositionBase,
  titre,
  description:          descrip,
  categoriePrincipale:  z.enum(activiteCategories),
  sousCategorie:        z.string().trim().min(2, "required").max(40),
  dureeTxt:             z.string().trim().max(80).optional().or(z.literal("")),
  dateInscriptionDebut: dateOpt,
  dateInscriptionFin:   dateOpt,
  lieu,
  zone,
  prix:                 priceOpt,
  placesMax:            placesMaxOpt,
  imageUrl:             imageUrlOpt,
});

export const proposeStaySchema = z.object({
  type:                z.literal("hebergement"),
  ...propositionBase,
  nom:                 z.string().trim().min(3, "required").max(200),
  description:         descrip,
  typeHebergement:     z.enum(hebergementTypes),
  adresse:             z.string().trim().min(5, "required").max(255),
  zone,
  tarifIndicatif:      priceOpt,
  imageUrl:            imageUrlOpt,
});

export const propositionSchema = z.discriminatedUnion("type", [
  proposeEventSchema,
  proposeActivitySchema,
  proposeStaySchema,
]);

export type ProposeEventInput    = z.infer<typeof proposeEventSchema>;
export type ProposeActivityInput = z.infer<typeof proposeActivitySchema>;
export type ProposeStayInput     = z.infer<typeof proposeStaySchema>;
export type PropositionInput     = z.infer<typeof propositionSchema>;
