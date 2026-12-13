"use client";

import { useEffect, useRef, useState } from "react";

type ContentLocale = "fr" | "ar";

interface Props {
  name?: string;
  defaultValue: ContentLocale;
  label: string;
  onChange?: (locale: ContentLocale) => void;
}

const OPTIONS: { key: ContentLocale; label: string }[] = [
  { key: "fr", label: "Français" },
  { key: "ar", label: "العربية" },
];

export function ContentLocalePicker({ name = "contentLocale", defaultValue, label, onChange }: Props) {
  const [locale, setLocale] = useState<ContentLocale>(defaultValue);
  const formDirtyRef = useRef(false);

  useEffect(() => {
    const el = document.getElementById(`clp-${name}-root`);
    const form = el?.closest("form");
    if (!form) return;
    const handler = () => {
      formDirtyRef.current = true;
    };
    form.addEventListener("input", handler);
    return () => form.removeEventListener("input", handler);
  }, [name]);

  function pick(next: ContentLocale) {
    if (next === locale) return;
    if (formDirtyRef.current) {
      const ok = window.confirm(
        "Changer la langue du contenu va effacer les champs du contenu déjà saisis. Continuer ?",
      );
      if (!ok) return;
      const form = document.getElementById(`clp-${name}-root`)?.closest("form");
      if (form) {
        form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
          "[data-content-field='1']",
        ).forEach((node) => {
          node.value = "";
        });
      }
      formDirtyRef.current = false;
    }
    setLocale(next);
    onChange?.(next);
  }

  return (
    <div id={`clp-${name}-root`} className="flex items-center gap-3 flex-wrap">
      <span className="text-xs font-extrabold uppercase tracking-wider text-[var(--color-on-surface-variant)]">
        {label}
      </span>
      <div className="flex gap-1 p-1 rounded-full bg-[var(--color-surface-container-low)] border border-[var(--color-outline-variant)]">
        {OPTIONS.map(({ key, label }) => {
          const active = locale === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => pick(key)}
              className={`px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider transition-colors ${
                active
                  ? "bg-[#FF5E00] text-white shadow-sm"
                  : "text-[var(--color-on-surface-variant)] hover:bg-white hover:text-[var(--color-on-surface)]"
              }`}
              aria-pressed={active}
            >
              {label}
            </button>
          );
        })}
      </div>
      <input type="hidden" name={name} value={locale} />
    </div>
  );
}
