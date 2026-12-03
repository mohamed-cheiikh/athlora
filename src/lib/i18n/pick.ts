/**
 * Picks the value for the current locale, falling back to French.
 *
 * Usage: pickLocalized(locale, event.titreFr, event.titreAr, event.titreEn)
 */
export function pickLocalized(
  locale: string,
  fr: string,
  ar?: string | null,
  en?: string | null,
): string {
  if (locale === "ar" && ar) return ar;
  if (locale === "en" && en) return en;
  return fr;
}
