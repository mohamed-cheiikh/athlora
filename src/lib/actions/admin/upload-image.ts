"use server";

import { put } from "@vercel/blob";
import { requireAdmin } from "@/lib/auth/require-admin";

const MAX_BYTES = 5 * 1024 * 1024;
const ALLOWED_MIME = new Set(["image/jpeg", "image/png", "image/webp"]);
const ALLOWED_EXT = new Set(["jpg", "jpeg", "png", "webp"]);

export async function uploadImageAction(formData: FormData): Promise<string | null> {
  await requireAdmin();

  const file = formData.get("image") as File | null;
  if (!file || file.size === 0) return null;
  if (file.size > MAX_BYTES) return null;
  if (!ALLOWED_MIME.has(file.type)) return null;

  const rawExt = (file.name.split(".").pop() ?? "jpg").toLowerCase();
  const ext = ALLOWED_EXT.has(rawExt) ? rawExt : "jpg";
  const filename = `athlora/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

  try {
    // @vercel/blob auto-détecte BLOB_READ_WRITE_TOKEN ou VERCEL_OIDC_TOKEN+BLOB_STORE_ID
    const blob = await put(filename, file, { access: "public" });
    return blob.url;
  } catch (err) {
    console.error("Image upload failed:", err);
    return null;
  }
}
