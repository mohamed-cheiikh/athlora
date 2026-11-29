"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";
import NextLink from "next/link";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { Menu, X, Lock, Compass } from "lucide-react";

const NAV_LINKS = [
  { key: "home", href: "/" },
  { key: "events", href: "/evenements" },
  { key: "activities", href: "/activites" },
  { key: "stays", href: "/hebergements" },
  { key: "contact", href: "/contact" },
] as const;

export default function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  function switchLocale(next: "fr" | "ar") {
    router.replace(pathname, { locale: next });
  }

  return (
    <header className="fixed top-0 start-0 end-0 w-full z-50 bg-[var(--color-surface)]/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(10,27,58,0.06)] border-b border-[var(--color-surface-container-high)]/60">
      <div className="h-20 w-full px-[var(--spacing-space-lg)] lg:px-[var(--spacing-margin)] flex items-center justify-between gap-[var(--spacing-space-md)]">

        {/* Logo + badge destinations */}
        <div className="flex items-center gap-[var(--spacing-space-sm)]">
          <Link href="/" className="flex items-center gap-2.5 group">
            <Image
              src="/images/logo-horizontal.png"
              alt="Athlora"
              width={140}
              height={36}
              className="h-9 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
              priority
            />
          </Link>
          <span className="hidden xl:inline-flex items-center px-2.5 py-1 rounded-full bg-[var(--color-surface-container-low)] text-[var(--color-primary)] border border-[var(--color-surface-container-high)] text-[10px] font-extrabold uppercase tracking-wider ms-[var(--spacing-space-xs)]">
            Alger • Oran • Mosta
          </span>
        </div>

        {/* Nav desktop (Capsule v2 Pro) */}
        <nav className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-[var(--color-surface-container-low)] border border-[var(--color-surface-container-high)]">
          {NAV_LINKS.map(({ key, href }) => {
            const isActive =
              href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={key}
                href={href}
                className={`px-4 py-2 text-[13px] font-bold tracking-wide rounded-full transition-all ${isActive
                  ? "bg-white text-[var(--color-primary)] shadow-sm"
                  : "text-[var(--color-on-surface-variant)] hover:text-[var(--color-secondary)]"
                  }`}
              >
                {t(key)}
              </Link>
            );
          })}
        </nav>

        {/* Actions droite */}
        <div className="flex items-center gap-2.5">
          {/* Sélecteur FR/AR */}
          <div className="flex items-center p-1 rounded-full bg-[var(--color-surface-container-low)] border border-[var(--color-surface-container-high)]">
            {(["fr", "ar"] as const).map((loc) => (
              <button
                key={loc}
                onClick={() => switchLocale(loc)}
                className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wide transition-all ${locale === loc
                  ? "bg-[var(--color-primary)] text-white shadow-sm"
                  : "text-[var(--color-on-surface-variant)] hover:text-[var(--color-secondary)]"
                  }`}
              >
                {loc === "fr" ? "FR" : "عربي"}
              </button>
            ))}
          </div>

          {/* CTA Visiteur Principal */}
          <Link
            href="/activites"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--color-secondary)] text-white text-[13px] font-extrabold tracking-wide shadow-[0_4px_14px_rgba(255,94,0,0.3)] hover:bg-[#e65500] transition-all hover:scale-[1.03]"
          >
            <Compass size={15} />
            <span>{t("activities")}</span>
          </Link>

          {/* Accès Admin discret */}
          <NextLink
            href="/admin"
            title={t("admin")}
            aria-label={t("admin")}
            className="hidden sm:inline-flex w-9 h-9 rounded-full bg-[var(--color-surface-container-low)] text-[var(--color-primary)] border border-[var(--color-surface-container-high)] items-center justify-center hover:bg-[var(--color-primary)] hover:text-white transition-colors"
          >
            <Lock size={15} />
          </NextLink>

          {/* Burger mobile */}
          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? t("closeMenu") : t("openMenu")}
            className="lg:hidden w-9 h-9 rounded-full bg-[var(--color-surface-container)] flex items-center justify-center border border-[var(--color-surface-container-high)]"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Menu mobile drawer */}
      {menuOpen && (
        <div className="lg:hidden border-t border-[var(--color-surface-container-high)] bg-[var(--color-surface)] px-[var(--spacing-space-lg)] py-[var(--spacing-space-md)] flex flex-col gap-1">
          {NAV_LINKS.map(({ key, href }) => {
            const isActive =
              href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={key}
                href={href}
                onClick={() => setMenuOpen(false)}
                className={`px-[var(--spacing-space-md)] py-[var(--spacing-space-sm)] rounded-xl text-[14px] font-bold transition-colors ${isActive
                  ? "bg-[var(--color-primary-container)] text-[var(--color-on-primary)]"
                  : "text-[var(--color-on-surface)] hover:text-[var(--color-secondary)] hover:bg-[var(--color-surface-container-low)]"
                  }`}
              >
                {t(key)}
              </Link>
            );
          })}
          <NextLink
            href="/admin"
            onClick={() => setMenuOpen(false)}
            className="mt-2 inline-flex items-center gap-2 px-[var(--spacing-space-md)] py-[var(--spacing-space-sm)] rounded-xl bg-[var(--color-primary)] text-[var(--color-on-primary)] text-[14px] font-bold"
          >
            <Lock size={16} className="text-[var(--color-secondary)]" />
            {t("admin")}
          </NextLink>
        </div>
      )}
    </header>
  );
}
