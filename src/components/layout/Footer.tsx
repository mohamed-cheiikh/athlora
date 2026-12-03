import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { Phone, Mail, MapPin } from "lucide-react";
import { getParametre } from "@/lib/queries/parametres";

type Contact = {
  email?: string;
  telephone?: string;
  whatsapp?: string;
};

type Reseaux = {
  facebook?: string;
  instagram?: string;
  tiktok?: string;
  youtube?: string;
};

const SOCIAL_ICONS: Record<keyof Reseaux, { label: string; svg: React.ReactNode }> = {
  facebook: {
    label: "Facebook",
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  instagram: {
    label: "Instagram",
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  tiktok: {
    label: "TikTok",
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.06A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43V7.56a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.84-.99z" />
      </svg>
    ),
  },
  youtube: {
    label: "YouTube",
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1C24 15.9 24 12 24 12s0-3.9-.5-5.8zM9.6 15.6V8.4L15.8 12l-6.2 3.6z" />
      </svg>
    ),
  },
};

export default async function Footer() {
  const t = await getTranslations();
  const [reseaux, contact] = await Promise.all([
    getParametre<Reseaux>("reseaux"),
    getParametre<Contact>("contact"),
  ]);

  const telephone = contact?.telephone || "+213 XXX XXX XXX";
  const email = contact?.email || "contact@athlora.dz";
  const telHref = `tel:${telephone.replace(/\s/g, "")}`;
  const mailHref = `mailto:${email}`;

  const socials = (Object.keys(SOCIAL_ICONS) as (keyof Reseaux)[])
    .map((key) => ({ key, url: reseaux?.[key]?.trim(), meta: SOCIAL_ICONS[key] }))
    .filter((s): s is { key: keyof Reseaux; url: string; meta: (typeof SOCIAL_ICONS)[keyof Reseaux] } => Boolean(s.url));

  return (
    <footer className="bg-[var(--color-primary)] text-[var(--color-on-primary)] mt-auto">
      <div className="max-w-7xl mx-auto px-[var(--spacing-space-lg)] lg:px-[var(--spacing-margin)] py-[var(--spacing-space-xl)]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[var(--spacing-space-xl)]">

          {/* Col 1 — Marque */}
          <div className="flex flex-col gap-[var(--spacing-space-md)]">
            <div className="inline-flex items-center">
              <Image
                src="/images/logo-horizontal-white.png"
                alt="Athlora"
                width={140}
                height={36}
                className="h-8 w-auto object-contain"
              />
            </div>
            <p className="text-sm text-white/70 leading-relaxed max-w-xs">
              {t("seo.siteDescription")}
            </p>
            {socials.length > 0 && (
              <div className="flex items-center gap-3">
                {socials.map(({ key, url, meta }) => (
                  <a
                    key={key}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={meta.label}
                    className="w-9 h-9 rounded-full bg-white/10 border border-white/20 flex items-center justify-center hover:bg-[var(--color-secondary)] transition-colors"
                  >
                    {meta.svg}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Col 2 — Liens rapides */}
          <div className="flex flex-col gap-[var(--spacing-space-md)]">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-[var(--color-secondary)]">
              {t("footer.quickLinks")}
            </h3>
            <nav className="flex flex-col gap-2">
              {[
                { key: "nav.home", href: "/" },
                { key: "nav.events", href: "/evenements" },
                { key: "nav.activities", href: "/activites" },
                { key: "nav.stays", href: "/hebergements" },
                { key: "nav.contact", href: "/contact" },
              ].map(({ key, href }) => (
                <Link
                  key={key}
                  href={href as "/"}
                  className="text-sm text-white/70 hover:text-[var(--color-secondary)] transition-colors"
                >
                  {t(key as "nav.home")}
                </Link>
              ))}
            </nav>
          </div>

          {/* Col 3 — Contact */}
          <div className="flex flex-col gap-[var(--spacing-space-md)]">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-[var(--color-secondary)]">
              {t("footer.contactUs")}
            </h3>
            <div className="flex flex-col gap-3">
              <a
                href={telHref}
                className="flex items-center gap-2 text-sm text-white/70 hover:text-[var(--color-secondary)] transition-colors"
              >
                <Phone size={15} className="shrink-0 text-[var(--color-secondary)]" />
                <bdi dir="ltr">{telephone}</bdi>
              </a>
              <a
                href={mailHref}
                className="flex items-center gap-2 text-sm text-white/70 hover:text-[var(--color-secondary)] transition-colors"
              >
                <Mail size={15} className="shrink-0 text-[var(--color-secondary)]" />
                <bdi dir="ltr">{email}</bdi>
              </a>
              <div className="flex items-start gap-2 text-sm text-white/70">
                <MapPin size={15} className="shrink-0 text-[var(--color-secondary)] mt-0.5" />
                <span>{t("footer.country")}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Barre de bas */}
        <div className="mt-[var(--spacing-space-xl)] pt-[var(--spacing-space-md)] border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/40">
          <span>© {new Date().getFullYear()} Athlora. {t("footer.rights")}.</span>
          <span>{t("footer.coverage")}</span>
        </div>
      </div>
    </footer>
  );
}
