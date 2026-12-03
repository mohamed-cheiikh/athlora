"use server";

import { headers } from "next/headers";
import { put } from "@vercel/blob";
import { checkRateLimit } from "@/lib/rate-limit";

const MAX_BYTES = 5 * 1024 * 1024;
const ALLOWED_MIME = ["image/jpeg", "image/png", "image/webp"] as const;

export type UploadResult =
  | { ok: true; url: string }
  | { ok: false; error: "tooLarge" | "badType" | "tooManyRequests" | "uploadFailed" | "empty" };

export async function uploadProposeImage(formData: FormData): Promise<UploadResult> {
  const file = formData.get("image") as File | null;
  if (!file || file.size === 0) return { ok: false, error: "empty" };

  if (file.size > MAX_BYTES) return { ok: false, error: "tooLarge" };
  if (!ALLOWED_MIME.includes(file.type as (typeof ALLOWED_MIME)[number])) {
    return { ok: false, error: "badType" };
  }

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "127.0.0.1";
  const allowed = await checkRateLimit(`upload_propose_${ip}`);
  if (!allowed) return { ok: false, error: "tooManyRequests" };

  const ext = (file.name.split(".").pop() ?? "jpg").toLowerCase();
  const safeExt = ["jpg", "jpeg", "png", "webp"].includes(ext) ? ext : "jpg";
  const filename = `athlora/propositions/${Date.now()}-${Math.random().toString(36).slice(2)}.${safeExt}`;

  try {
    const blob = await put(filename, file, { access: "public" });
    return { ok: true, url: blob.url };
  } catch (err) {
    console.error("Public image upload failed:", err);
    return { ok: false, error: "uploadFailed" };
  }
}
