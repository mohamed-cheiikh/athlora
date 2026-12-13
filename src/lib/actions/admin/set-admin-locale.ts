"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth/require-admin";
import {
  ADMIN_LOCALES,
  ADMIN_LOCALE_COOKIE,
  type AdminLocale,
} from "@/lib/admin/locale";

export async function setAdminLocaleAction(locale: AdminLocale): Promise<void> {
  await requireAdmin();
  if (!(ADMIN_LOCALES as readonly string[]).includes(locale)) {
    throw new Error("Langue invalide");
  }
  const store = await cookies();
  store.set(ADMIN_LOCALE_COOKIE, locale, {
    path: "/admin",
    httpOnly: false,
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 365,
  });
  revalidatePath("/admin", "layout");
}
