import "server-only";

/**
 * Accepte uniquement les URLs http(s) et renvoie null pour toute autre valeur
 * (javascript:, data:, mailto:, chaîne vide, URL invalide…). Utilisé pour
 * nettoyer les champs saisis en admin qui sont réinjectés dans un href.
 */
export function safeHttpUrl(raw: string | undefined | null): string | null {
  if (!raw) return null;
  const v = raw.trim();
  if (!v) return null;
  try {
    const u = new URL(v);
    return u.protocol === "https:" || u.protocol === "http:" ? v : null;
  } catch {
    return null;
  }
}
