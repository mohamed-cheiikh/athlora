"use client";

import { useState } from "react";
import { useRouter } from "@/i18n/navigation";
import { MapPin, Compass, ArrowRight } from "lucide-react";

interface Props {
  locale: string;
}

export function QuickSearchBar({ locale }: Props) {
  const router = useRouter();
  const [zone, setZone] = useState<string>("");
  const [target, setTarget] = useState<"/evenements" | "/activites" | "/hebergements">("/evenements");

  const isAr = locale === "ar";

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const query = zone ? `${target}?zone=${encodeURIComponent(zone)}` : target;
    router.push(query as "/evenements");
  }

  return (
    <form
      onSubmit={handleSearch}
      className="w-full max-w-2xl bg-white rounded-3xl sm:rounded-full p-2 sm:ps-5 sm:pe-2 shadow-[0_12px_32px_-4px_rgba(0,0,0,0.28)] border border-white/20 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3"
    >
      {/* Zone */}
      <div className="flex-1 flex items-center gap-2.5 px-3 py-1.5 sm:py-0 border-b sm:border-b-0 sm:border-e border-slate-200">
        <MapPin size={18} className="text-[var(--color-secondary)] shrink-0" />
        <div className="flex flex-col min-w-0 flex-1">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
            {isAr ? "الوجهة" : "Destination"}
          </span>
          <select
            value={zone}
            onChange={(e) => setZone(e.target.value)}
            className="text-sm font-bold text-[var(--color-primary)] bg-transparent focus:outline-none cursor-pointer truncate"
            aria-label={isAr ? "الوجهة" : "Destination"}
          >
            <option value="">{isAr ? "كل الولايات" : "Toutes les villes"}</option>
            <option value="Mostaganem">Mostaganem (Sablettes)</option>
            <option value="Oran">Oran</option>
            <option value="Alger">Alger</option>
          </select>
        </div>
      </div>

      {/* Discipline / Catégorie */}
      <div className="flex-1 flex items-center gap-2.5 px-3 py-1.5 sm:py-0">
        <Compass size={18} className="text-[var(--color-tertiary)] shrink-0" />
        <div className="flex flex-col min-w-0 flex-1">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
            {isAr ? "النوع" : "Expérience"}
          </span>
          <select
            value={target}
            onChange={(e) => setTarget(e.target.value as "/evenements" | "/activites" | "/hebergements")}
            className="text-sm font-bold text-[var(--color-primary)] bg-transparent focus:outline-none cursor-pointer truncate"
            aria-label={isAr ? "النوع" : "Expérience"}
          >
            <option value="/evenements">{isAr ? "الفعاليات والمسابقات" : "Événements & Trails"}</option>
            <option value="/activites">{isAr ? "الأنشطة الخارجية" : "Activités Outdoor"}</option>
            <option value="/hebergements">{isAr ? "أماكن الإقامة" : "Hébergements Sportifs"}</option>
          </select>
        </div>
      </div>

      {/* CTA Pill Button */}
      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[var(--color-secondary)] hover:bg-[#e65500] text-white text-sm font-extrabold shadow-[0_6px_16px_-2px_rgba(255,94,0,0.4)] transition-all hover:scale-[1.02] shrink-0 cursor-pointer"
      >
        <span>{isAr ? "استكشف" : "Explorer"}</span>
        <ArrowRight size={16} className={isAr ? "rotate-180" : ""} />
      </button>
    </form>
  );
}
