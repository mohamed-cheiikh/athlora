/**
 * Picks the value for the current locale, with bidirectional fallback.
 *
 * Usage: pickLocalized(locale, event.titreFr, event.titreAr, event.titreEn)
 */
export function pickLocalized(
  locale: string,
  fr?: string | null,
  ar?: string | null,
  en?: string | null,
): string {
  if (locale === "ar" && ar) return ar;
  if (locale === "en" && en) return en;
  if (locale === "fr" && fr) return fr;
  return fr || ar || en || "";
}

/**
 * Returns the actual language of the text that pickLocalized will render,
 * so the caller can set lang/dir on the displayed block when the content
 * language differs from the page locale.
 */
export function resolveTextLocale(
  locale: string,
  fr?: string | null,
  ar?: string | null,
  en?: string | null,
): "fr" | "ar" | "en" {
  if (locale === "ar" && ar) return "ar";
  if (locale === "en" && en) return "en";
  if (locale === "fr" && fr) return "fr";
  if (fr) return "fr";
  if (ar) return "ar";
  if (en) return "en";
  return (locale === "ar" || locale === "en" ? locale : "fr") as "fr" | "ar" | "en";
}
