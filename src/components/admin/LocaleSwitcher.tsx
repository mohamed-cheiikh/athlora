"use client";

import { useTransition } from "react";
import type { AdminLocale } from "@/lib/admin/locale";
import { setAdminLocaleAction } from "@/lib/actions/admin/set-admin-locale";

const LOCALES: { key: AdminLocale; label: string }[] = [
  { key: "fr", label: "FR" },
  { key: "ar", label: "AR" },
  { key: "en", label: "EN" },
];

interface Props {
  current: AdminLocale;
  ariaLabel: string;
}

export function LocaleSwitcher({ current, ariaLabel }: Props) {
  const [isPending, startTransition] = useTransition();

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="flex gap-1 p-1 rounded-full bg-white/5 border border-white/10"
    >
      {LOCALES.map(({ key, label }) => {
        const isActive = current === key;
        return (
          <button
            key={key}
            type="button"
            disabled={isPending || isActive}
            onClick={() => startTransition(() => setAdminLocaleAction(key))}
            className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider transition-colors ${
              isActive
                ? "bg-[#FF5E00] text-white shadow-sm"
                : "text-slate-300 hover:text-white hover:bg-white/10"
            } disabled:cursor-not-allowed`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
