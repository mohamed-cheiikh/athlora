import { useTranslations } from "next-intl";
import { Globe } from "lucide-react";

interface Props {
  siteWeb?: string | null;
  instagram?: string | null;
  tiktok?: string | null;
  facebook?: string | null;
}

export function SocialLinks({ siteWeb, instagram, tiktok, facebook }: Props) {
  const t = useTranslations("common");

  const items: Array<{ href: string; label: string; icon: React.ReactNode }> = [];
  if (siteWeb)   items.push({ href: siteWeb,   label: t("visitWebsite"), icon: <Globe size={14} /> });
  if (instagram) items.push({ href: instagram, label: "Instagram",       icon: <InstagramIcon /> });
  if (tiktok)    items.push({ href: tiktok,    label: "TikTok",          icon: <TikTokIcon /> });
  if (facebook)  items.push({ href: facebook,  label: "Facebook",        icon: <FacebookIcon /> });

  if (items.length === 0) return null;

  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-xs font-extrabold uppercase tracking-[0.1em] text-[#64748B]">
        {t("socialLinks")}
      </h3>
      <div className="flex flex-wrap gap-2">
        {items.map(({ href, label, icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer nofollow"
            dir="ltr"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-200 bg-white text-xs font-bold text-[#0A1B3A] hover:border-[#FF5E00] hover:text-[#FF5E00] transition-colors"
            aria-label={label}
          >
            {icon}
            <span>{label}</span>
          </a>
        ))}
      </div>
    </div>
  );
}

function TikTokIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={14} height={14} fill="currentColor" aria-hidden="true">
      <path d="M19.3 6.6a5.7 5.7 0 0 1-4-1.6V15a5.6 5.6 0 1 1-5.6-5.6c.3 0 .6 0 .9.1v2.8a2.9 2.9 0 1 0 2 2.7V2h2.7a5.7 5.7 0 0 0 4 4.6v0Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={14} height={14} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={14} height={14} fill="currentColor" aria-hidden="true">
      <path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.6 1.6-1.6h1.6V4.3a21 21 0 0 0-2.5-.1c-2.4 0-4 1.5-4 4.1v2.5H7.6V14h2.6v8h3.3Z" />
    </svg>
  );
}
