import "server-only";
import { cookies } from "next/headers";

export type AdminLocale = "fr" | "ar" | "en";
export const ADMIN_LOCALES: readonly AdminLocale[] = ["fr", "ar", "en"];
export const ADMIN_LOCALE_COOKIE = "admin_locale";
export const DEFAULT_ADMIN_LOCALE: AdminLocale = "fr";

function isAdminLocale(value: unknown): value is AdminLocale {
  return typeof value === "string" && (ADMIN_LOCALES as readonly string[]).includes(value);
}

export async function getAdminLocale(): Promise<AdminLocale> {
  const store = await cookies();
  const raw = store.get(ADMIN_LOCALE_COOKIE)?.value;
  return isAdminLocale(raw) ? raw : DEFAULT_ADMIN_LOCALE;
}

export function adminContentLocale(locale: AdminLocale): "fr" | "ar" {
  return locale === "ar" ? "ar" : "fr";
}
