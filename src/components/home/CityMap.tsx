"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { MapPin, Trophy, Compass, Building2 } from "lucide-react";
import { useTranslations } from "next-intl";

interface CityData {
  zone: string;
  labelFr: string;
  labelAr: string;
  labelEn: string;
  x: number;
  y: number;
  evenements: number;
  activites: number;
  hebergements: number;
}

interface Props {
  isAr: boolean;
  locale: string;
  cities: Array<{
    zone: string;
    evenements: number;
    activites: number;
    hebergements: number;
  }>;
}

const CITY_META: Record<string, { labelFr: string; labelAr: string; labelEn: string; x: number; y: number }> = {
  Alger:      { labelFr: "Alger",      labelAr: "الجزائر",  labelEn: "Algiers",    x: 460, y: 95  },
  Oran:       { labelFr: "Oran",       labelAr: "وهران",    labelEn: "Oran",       x: 210, y: 130 },
  Mostaganem: { labelFr: "Mostaganem", labelAr: "مستغانم",  labelEn: "Mostaganem", x: 290, y: 115 },
};

export function CityMap({ isAr, locale, cities }: Props) {
  const t = useTranslations("home");
  const [active, setActive] = useState<string | null>(null);

  const data: CityData[] = cities.map((c) => ({
    ...c,
    ...CITY_META[c.zone],
  }));

  const activeCity = data.find((c) => c.zone === active);

  function pickLabel(c: CityData) {
    return locale === "ar" ? c.labelAr : locale === "en" ? c.labelEn : c.labelFr;
  }

  return (
    <section className="relative py-16 md:py-24 bg-gradient-to-br from-[#F8F9FF] via-white to-[#EFF4FF] overflow-hidden" dir={isAr ? "rtl" : "ltr"}>
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#FF5E00]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#2563EB]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-8">
        <div className="text-center mb-10">
          <span className="inline-block text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#FF5E00] mb-3">
            Algérie · V1
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#0A1B3A] tracking-tight mb-3">
            {t("mapTitle")}
          </h2>
          <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto">
            {t("mapSubtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center">
          {/* Map SVG */}
          <div className="lg:col-span-3">
            <div className="relative aspect-[4/3] bg-gradient-to-br from-[#0A1B3A] via-[#122C5C] to-[#1E3A6F] rounded-3xl shadow-[0_20px_60px_-20px_rgba(10,27,58,0.4)] overflow-hidden border border-slate-800">
              {/* Decorative grid */}
              <svg
                viewBox="0 0 600 450"
                className="absolute inset-0 w-full h-full"
                preserveAspectRatio="xMidYMid meet"
              >
                <defs>
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                  </pattern>
                  <radialGradient id="pinGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#FF5E00" stopOpacity="0.5" />
                    <stop offset="100%" stopColor="#FF5E00" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <rect width="600" height="450" fill="url(#grid)" />

                {/* Algeria outline — simplified north coast */}
                <path
                  d="M 50 80 Q 130 60 220 85 Q 290 95 360 100 Q 440 90 500 110 Q 560 125 580 170 L 580 340 Q 500 400 400 395 Q 300 385 200 400 Q 100 410 40 360 Z"
                  fill="rgba(255,255,255,0.08)"
                  stroke="rgba(255,94,0,0.4)"
                  strokeWidth="2"
                  strokeDasharray="4 6"
                />

                {/* Mediterranean sea label */}
                <text x="300" y="45" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="11" fontWeight="700" letterSpacing="2">
                  MER MÉDITERRANÉE
                </text>

                {/* Country label */}
                <text x="300" y="250" textAnchor="middle" fill="rgba(255,255,255,0.08)" fontSize="80" fontWeight="900" letterSpacing="8">
                  ALGÉRIE
                </text>

                {/* City pins */}
                {data.map((city) => {
                  const total = city.evenements + city.activites + city.hebergements;
                  const isActive = active === city.zone;
                  return (
                    <g
                      key={city.zone}
                      onMouseEnter={() => setActive(city.zone)}
                      onMouseLeave={() => setActive(null)}
                      className="cursor-pointer"
                    >
                      {/* Glow ring */}
                      {isActive && (
                        <circle cx={city.x} cy={city.y} r="40" fill="url(#pinGlow)" />
                      )}
                      {/* Pulse rings */}
                      <circle cx={city.x} cy={city.y} r="12" fill="#FF5E00" opacity="0.35">
                        <animate attributeName="r" from="12" to="24" dur="2s" repeatCount="indefinite" />
                        <animate attributeName="opacity" from="0.35" to="0" dur="2s" repeatCount="indefinite" />
                      </circle>
                      {/* Main pin */}
                      <circle
                        cx={city.x}
                        cy={city.y}
                        r={isActive ? 10 : 8}
                        fill="#FF5E00"
                        stroke="white"
                        strokeWidth="2.5"
                        style={{ transition: "r 0.2s" }}
                      />
                      {/* Label */}
                      <text
                        x={city.x}
                        y={city.y - 18}
                        textAnchor="middle"
                        fill="white"
                        fontSize={isActive ? "14" : "12"}
                        fontWeight="800"
                        style={{ transition: "font-size 0.2s" }}
                      >
                        {pickLabel(city)}
                      </text>
                      {/* Count badge */}
                      <g transform={`translate(${city.x + 12}, ${city.y - 4})`}>
                        <rect x="0" y="0" width="28" height="18" rx="9" fill="#FF5E00" />
                        <text x="14" y="13" textAnchor="middle" fill="white" fontSize="11" fontWeight="800">
                          {total}
                        </text>
                      </g>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Right panel with city details */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            {data.map((city) => {
              const total = city.evenements + city.activites + city.hebergements;
              const isActive = active === city.zone;
              return (
                <motion.div
                  key={city.zone}
                  onMouseEnter={() => setActive(city.zone)}
                  onMouseLeave={() => setActive(null)}
                  animate={{
                    scale: isActive ? 1.02 : 1,
                    borderColor: isActive ? "#FF5E00" : "rgba(226, 232, 240, 0.8)",
                  }}
                  className="relative rounded-2xl bg-white border-2 p-5 shadow-sm overflow-hidden"
                >
                  {isActive && (
                    <div className="absolute inset-0 bg-gradient-to-br from-[#FF5E00]/5 to-transparent pointer-events-none" />
                  )}
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-10 h-10 rounded-xl bg-[#FF5E00]/10 flex items-center justify-center">
                          <MapPin size={18} className="text-[#FF5E00]" />
                        </div>
                        <div>
                          <h3 className="text-lg font-extrabold text-[#0A1B3A] leading-tight">{pickLabel(city)}</h3>
                          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                            {total} opportunités
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <Link
                        href={`/evenements?zone=${encodeURIComponent(city.zone)}`}
                        className="flex flex-col items-center gap-1 p-2 rounded-xl bg-orange-50 hover:bg-orange-100 border border-orange-200 transition-colors"
                      >
                        <Trophy size={14} className="text-orange-600" />
                        <span className="text-lg font-extrabold text-[#0A1B3A] leading-none">{city.evenements}</span>
                        <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500">
                          {t("mapEventsCount", { n: 0 }).replace(/^0\s*/, "")}
                        </span>
                      </Link>
                      <Link
                        href={`/activites?zone=${encodeURIComponent(city.zone)}`}
                        className="flex flex-col items-center gap-1 p-2 rounded-xl bg-blue-50 hover:bg-blue-100 border border-blue-200 transition-colors"
                      >
                        <Compass size={14} className="text-blue-600" />
                        <span className="text-lg font-extrabold text-[#0A1B3A] leading-none">{city.activites}</span>
                        <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500">
                          {t("mapActivitiesCount", { n: 0 }).replace(/^0\s*/, "")}
                        </span>
                      </Link>
                      <Link
                        href={`/hebergements?zone=${encodeURIComponent(city.zone)}`}
                        className="flex flex-col items-center gap-1 p-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-colors"
                      >
                        <Building2 size={14} className="text-emerald-600" />
                        <span className="text-lg font-extrabold text-[#0A1B3A] leading-none">{city.hebergements}</span>
                        <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500">
                          {t("mapStaysCount", { n: 0 }).replace(/^0\s*/, "")}
                        </span>
                      </Link>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Active city floating label */}
      <AnimatePresence>
        {activeCity && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="fixed bottom-6 start-1/2 -translate-x-1/2 bg-[#0A1B3A] text-white px-5 py-3 rounded-full shadow-xl text-sm font-bold pointer-events-none z-50"
          >
            📍 {pickLabel(activeCity)} — cliquez pour explorer
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
