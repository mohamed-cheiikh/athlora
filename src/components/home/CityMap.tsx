"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { MapPin, Trophy, Compass, Building2 } from "lucide-react";
import { useTranslations } from "next-intl";

interface CityData {
  zone: string;
  labelFr: string;
  labelAr: string;
  labelEn: string;
  lat: number;
  lng: number;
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

const CITY_META: Record<string, { labelFr: string; labelAr: string; labelEn: string; lat: number; lng: number }> = {
  Alger:      { labelFr: "Alger",      labelAr: "الجزائر",  labelEn: "Algiers",    lat: 36.7538, lng: 3.0588 },
  Oran:       { labelFr: "Oran",       labelAr: "وهران",    labelEn: "Oran",       lat: 35.6971, lng: -0.6337 },
  Mostaganem: { labelFr: "Mostaganem", labelAr: "مستغانم",  labelEn: "Mostaganem", lat: 35.9315, lng: 0.0892 },
};

export function CityMap({ isAr, locale, cities }: Props) {
  const t = useTranslations("home");
  const mapRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<unknown>(null);
  const [active, setActive] = useState<string | null>(null);
  const [mapReady, setMapReady] = useState(false);

  const data: CityData[] = cities.map((c) => ({
    ...c,
    ...CITY_META[c.zone],
  }));

  function pickLabel(c: CityData) {
    return locale === "ar" ? c.labelAr : locale === "en" ? c.labelEn : c.labelFr;
  }

  // Build an orange pin as inline SVG
  function pinHtml(count: number, pulse = true) {
    return `
      <div class="relative flex items-center justify-center" style="width:44px;height:52px;">
        ${pulse ? '<div class="absolute inset-0 rounded-full bg-[#FF5E00] opacity-30 animate-ping" style="width:44px;height:44px;"></div>' : ''}
        <svg viewBox="0 0 24 32" width="44" height="52" style="filter:drop-shadow(0 4px 10px rgba(255,94,0,0.4));position:relative;">
          <path d="M12 0C5.4 0 0 5.4 0 12c0 9 12 20 12 20s12-11 12-20c0-6.6-5.4-12-12-12z" fill="#FF5E00" stroke="white" stroke-width="2"/>
          <circle cx="12" cy="12" r="5" fill="white"/>
          <text x="12" y="15" text-anchor="middle" font-size="8" font-weight="900" fill="#0A1B3A">${count}</text>
        </svg>
      </div>
    `;
  }

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    let cancelled = false;
    (async () => {
      const L = (await import("leaflet")).default;
      await import("leaflet/dist/leaflet.css");
      if (cancelled || !mapRef.current) return;

      // Center the map to show all 3 cities (approximate center + zoom)
      const center: [number, number] = [36.25, 1.2];
      const map = L.map(mapRef.current, {
        center,
        zoom: 7,
        scrollWheelZoom: false,
        zoomControl: true,
        attributionControl: true,
      });

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 18,
      }).addTo(map);

      data.forEach((city) => {
        const total = city.evenements + city.activites + city.hebergements;
        const icon = L.divIcon({
          html: pinHtml(total),
          className: "athlora-pin",
          iconSize: [44, 52],
          iconAnchor: [22, 52],
          popupAnchor: [0, -50],
        });
        const marker = L.marker([city.lat, city.lng], { icon }).addTo(map);

        const popupHtml = `
          <div style="min-width:220px;font-family:'Plus Jakarta Sans',sans-serif;">
            <h3 style="font-size:16px;font-weight:800;color:#0A1B3A;margin:0 0 8px;display:flex;align-items:center;gap:6px;">
              📍 ${pickLabel(city)}
            </h3>
            <p style="font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#64748b;margin:0 0 10px;">
              ${total} opportunités
            </p>
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;">
              <a href="/${locale === 'fr' ? '' : locale + '/'}evenements?zone=${encodeURIComponent(city.zone)}" style="display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 4px;border-radius:10px;background:#fff7ed;border:1px solid #fed7aa;text-decoration:none;">
                <span style="font-size:18px;font-weight:900;color:#0A1B3A;line-height:1;">${city.evenements}</span>
                <span style="font-size:9px;font-weight:700;letter-spacing:0.05em;text-transform:uppercase;color:#64748b;">Évé.</span>
              </a>
              <a href="/${locale === 'fr' ? '' : locale + '/'}activites?zone=${encodeURIComponent(city.zone)}" style="display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 4px;border-radius:10px;background:#eff6ff;border:1px solid #bfdbfe;text-decoration:none;">
                <span style="font-size:18px;font-weight:900;color:#0A1B3A;line-height:1;">${city.activites}</span>
                <span style="font-size:9px;font-weight:700;letter-spacing:0.05em;text-transform:uppercase;color:#64748b;">Act.</span>
              </a>
              <a href="/${locale === 'fr' ? '' : locale + '/'}hebergements?zone=${encodeURIComponent(city.zone)}" style="display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 4px;border-radius:10px;background:#ecfdf5;border:1px solid #a7f3d0;text-decoration:none;">
                <span style="font-size:18px;font-weight:900;color:#0A1B3A;line-height:1;">${city.hebergements}</span>
                <span style="font-size:9px;font-weight:700;letter-spacing:0.05em;text-transform:uppercase;color:#64748b;">Héb.</span>
              </a>
            </div>
          </div>
        `;
        marker.bindPopup(popupHtml);
        marker.on("mouseover", () => setActive(city.zone));
        marker.on("mouseout", () => setActive(null));
        marker.on("click", () => marker.openPopup());
      });

      mapInstanceRef.current = map;
      setMapReady(true);
    })();

    return () => {
      cancelled = true;
      if (mapInstanceRef.current) {
        try {
          (mapInstanceRef.current as { remove: () => void }).remove();
        } catch { /* noop */ }
        mapInstanceRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-stretch">
          {/* Real Leaflet map */}
          <div className="lg:col-span-3">
            <div
              className="relative aspect-[4/3] rounded-3xl shadow-[0_20px_60px_-20px_rgba(10,27,58,0.4)] overflow-hidden border-4 border-white"
              style={{ background: "#e5e7eb" }}
            >
              <div ref={mapRef} className="absolute inset-0 w-full h-full" dir="ltr" />
              {!mapReady && (
                <div className="absolute inset-0 flex items-center justify-center bg-slate-100 text-slate-500 text-sm font-semibold">
                  Chargement de la carte…
                </div>
              )}
            </div>
            <p className="text-[11px] text-slate-500 mt-2 text-center">
              Carte © OpenStreetMap — données publiques
            </p>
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
    </section>
  );
}
