"use client";

import { useState } from "react";
import { Share2, Check, Link as LinkIcon } from "lucide-react";
import { useTranslations } from "next-intl";

interface Props {
  url: string;
  title: string;
}

export function ShareButtons({ url, title }: Props) {
  const t = useTranslations("common");
  const [copied, setCopied] = useState(false);

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const links = [
    {
      label: t("shareWhatsapp"),
      href: `https://api.whatsapp.com/send?text=${encodedTitle}%20${encodedUrl}`,
      bg: "bg-[#25D366] hover:bg-[#1FA855]",
      icon: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden>
          <path d="M.057 24l1.687-6.163A11.867 11.867 0 010 12.05C0 5.495 5.495 0 12.05 0a11.95 11.95 0 018.513 3.52 11.95 11.95 0 013.52 8.513c0 6.555-5.496 12.05-12.033 12.05a11.97 11.97 0 01-5.735-1.46L.057 24zM6.597 20.2c1.676.996 3.276 1.593 5.448 1.594 5.443 0 9.886-4.428 9.888-9.869.002-5.452-4.415-9.872-9.88-9.874-5.449 0-9.886 4.428-9.888 9.869a9.872 9.872 0 001.516 5.26L2.59 21.11l3.71-.98z" />
        </svg>
      ),
    },
    {
      label: t("shareFacebook"),
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      bg: "bg-[#1877F2] hover:bg-[#145CBF]",
      icon: (
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden>
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      ),
    },
    {
      label: t("shareTwitter"),
      href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
      bg: "bg-black hover:bg-slate-800",
      icon: (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden>
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
  ];

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback silencieux
    }
  }

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-500">
        <Share2 size={14} /> {t("share")}
      </span>
      {links.map((l) => (
        <a
          key={l.label}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${t("shareOn")} ${l.label}`}
          className={`inline-flex items-center justify-center w-9 h-9 rounded-full text-white transition-all hover:scale-110 shadow-sm ${l.bg}`}
        >
          {l.icon}
        </a>
      ))}
      <button
        type="button"
        onClick={copyLink}
        aria-label={t("shareCopy")}
        className={`inline-flex items-center gap-1.5 px-3 h-9 rounded-full text-xs font-bold transition-all shadow-sm ${
          copied
            ? "bg-emerald-600 text-white"
            : "bg-white border border-slate-200 text-slate-700 hover:border-slate-300"
        }`}
      >
        {copied ? <Check size={14} /> : <LinkIcon size={14} />}
        {copied ? t("shareCopied") : t("shareCopy")}
      </button>
    </div>
  );
}
