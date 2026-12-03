"use server";

import { headers } from "next/headers";
import { db } from "@/db";
import { propositions } from "@/db/schema";
import { propositionSchema } from "@/lib/validation/forms";
import { checkRateLimit } from "@/lib/rate-limit";
import type { PropositionInsert } from "@/db/schema";

export type ProposeState =
  | { success: true; message: string }
  | { success: false; error: string; fieldErrors?: Record<string, string> }
  | null;

export async function proposeAction(prevState: ProposeState, formData: FormData): Promise<ProposeState> {
  const raw = Object.fromEntries(formData.entries());
  const parsed = propositionSchema.safeParse(raw);

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const path = issue.path[0];
      if (typeof path === "string") fieldErrors[path] = issue.message;
    }
    return { success: false, error: "validationFailed", fieldErrors };
  }

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "127.0.0.1";
  const allowed = await checkRateLimit(`propose_${ip}`);
  if (!allowed) return { success: false, error: "tooManyRequests" };

  const { type, proposerNom, proposerEmail, proposerTel, locale, _hp, ...rest } = parsed.data;
  void _hp;

  const insert: PropositionInsert = {
    type,
    proposerNom,
    proposerEmail,
    proposerTel,
    locale,
    data: rest as Record<string, unknown>,
    statut: "en_attente",
  };

  await db.insert(propositions).values(insert);
  return { success: true, message: "successPropose" };
}
