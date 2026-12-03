"use client";

import { useEffect, useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "@/i18n/navigation";
import { Trophy, Compass, Home, ArrowRight } from "lucide-react";

type ServiceKey = "evenement" | "activite" | "hebergement";

type Service = {
  key: ServiceKey;
  href: "/evenements" | "/activites" | "/hebergements";
  photo: string;
  accent: string;
  Icon: typeof Trophy;
  title: string;
  desc: string;
};

export type HeroFullscreenProps = {
  isAr: boolean;
  heroTitle: string;
  heroSubtitle: string;
  servicesLabel: string;
  discover: string;
  services: {
    evenement: { title: string; desc: string };
    activite: { title: string; desc: string };
    hebergement: { title: string; desc: string };
  };
};

const ROTATION_MS = 6000;

export default function HeroFullscreen({
  isAr,
  heroTitle,
  heroSubtitle,
  servicesLabel,
  discover,
  services,
}: HeroFullscreenProps) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const list: Service[] = [
    {
      key: "evenement",
      href: "/evenements",
      photo: "/hero/evenement.svg",
      accent: "#FF5E00",
      Icon: Trophy,
      title: services.evenement.title,
      desc: services.evenement.desc,
    },
    {
      key: "activite",
      href: "/activites",
      photo: "/hero/activite.svg",
      accent: "#2563EB",
      Icon: Compass,
      title: services.activite.title,
      desc: services.activite.desc,
    },
    {
      key: "hebergement",
      href: "/hebergements",
      photo: "/hero/hebergement.svg",
      accent: "#0A1B3A",
      Icon: Home,
      title: services.hebergement.title,
      desc: services.hebergement.desc,
    },
  ];

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      setActive((i) => (i + 1) % list.length);
    }, ROTATION_MS);
    return () => clearInterval(t);
  }, [paused, list.length]);

  const focusPanel = useCallback((i: number) => {
    setActive(i);
    setPaused(true);
  }, []);

  const releasePanel = useCallback(() => {
    setPaused(false);
  }, []);

  return (
    <section
      className="relative isolate overflow-hidden bg-[#0A1B3A] min-h-[85vh] md:min-h-screen"
      aria-label={heroTitle}
    >
      {/* Photos en crossfade */}
      <div className="absolute inset-0" aria-hidden="true">
        <AnimatePresence initial={false}>
          <motion.div
            key={list[active].photo}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${list[active].photo})` }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
          />
        </AnimatePresence>
        {/* Overlay Navy gradient pour lisibilité */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1B3A]/90 via-[#0A1B3A]/55 to-[#0A1B3A]/35" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A1B3A]/40 via-transparent to-transparent" />
      </div>

      {/* Contenu */}
      <div className="relative z-10 min-h-[85vh] md:min-h-screen flex flex-col justify-end pt-28 pb-12 md:pb-20">
        <div className="max-w-7xl mx-auto w-full px-4 lg:px-8">
          {/* Titre + sous-titre */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.05] tracking-tight max-w-4xl"
          >
            {heroTitle}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-5 text-base md:text-lg text-white/80 max-w-2xl leading-relaxed"
          >
            {heroSubtitle}
          </motion.p>

          {/* Séparateur "Découvrir nos services" */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-10 flex items-center gap-3"
          >
            <span className="block h-px w-8 bg-[#FF5E00]" aria-hidden="true" />
            <span className="text-[11px] md:text-xs font-extrabold uppercase tracking-[0.2em] text-[#FF5E00]">
              {servicesLabel}
            </span>
            <span className="block h-px flex-1 bg-white/15" aria-hidden="true" />
          </motion.div>

          {/* 3 panneaux services */}
          <div
            className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4"
            onMouseLeave={releasePanel}
          >
            {list.map((s, i) => {
              const isActive = active === i;
              return (
                <motion.div
                  key={s.key}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                >
                  <Link
                    href={s.href}
                    onMouseEnter={() => focusPanel(i)}
                    onFocus={() => focusPanel(i)}
                    className={`group relative block overflow-hidden rounded-2xl backdrop-blur-xl border p-5 md:p-6 transition-all duration-300 ${
                      isActive
                        ? "bg-white/15 border-white/30 -translate-y-1 shadow-[0_12px_32px_-8px_rgba(0,0,0,0.4)]"
                        : "bg-white/10 border-white/15 hover:bg-white/15 hover:-translate-y-1"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 mb-3">
                      <s.Icon size={20} className="text-white" />
                      <h3 className="text-xs font-extrabold uppercase tracking-[0.08em] text-white">
                        {s.title}
                      </h3>
                    </div>
                    <p className="text-sm text-white/70 leading-relaxed">
                      {s.desc}
                    </p>
                    <div className="flex items-center gap-2 mt-4 text-[11px] font-extrabold uppercase tracking-[0.15em] text-white/90">
                      <span>{discover}</span>
                      <ArrowRight
                        size={12}
                        className={isAr ? "rotate-180" : ""}
                      />
                    </div>
                    <span
                      className="absolute inset-x-0 bottom-0 h-1 transition-opacity"
                      style={{
                        backgroundColor: s.accent,
                        opacity: isActive ? 1 : 0.4,
                      }}
                      aria-hidden="true"
                    />
                  </Link>
                </motion.div>
              );
            })}
          </div>

          {/* Indicateurs photo */}
          <div className="mt-8 flex items-center justify-center gap-2">
            {list.map((s, i) => {
              const isActive = active === i;
              return (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => focusPanel(i)}
                  aria-label={s.title}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    isActive ? "w-8 bg-white" : "w-1.5 bg-white/40 hover:bg-white/70"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
