"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ChevronLeft, ChevronRight, CalendarDays, Layers, Building2 } from "lucide-react";

export type CarouselSlide = {
  id: number;
  titre: string;
  lieu: string;
  zone: string;
  image: string | null;
  href: string;
  gradient: string;
  category: "evenement" | "activite" | "hebergement";
};

interface Props {
  slides: {
    evenements: CarouselSlide[];
    activites: CarouselSlide[];
    hebergements: CarouselSlide[];
  };
  labels: {
    evenements: string;
    activites: string;
    hebergements: string;
    discover: string;
  };
  dir?: "ltr" | "rtl";
}

type Tab = "evenements" | "activites" | "hebergements";

const TABS: { key: Tab; Icon: React.ElementType }[] = [
  { key: "evenements",   Icon: CalendarDays },
  { key: "activites",    Icon: Layers },
  { key: "hebergements", Icon: Building2 },
];

const INTERVAL = 4500;

export function HeroCarousel({ slides, labels, dir = "ltr" }: Props) {
  const [tab, setTab] = useState<Tab>("evenements");
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const touchStartX = useRef(0);

  const current = slides[tab];
  const total = current.length;

  const go = useCallback(
    (next: number, dir: number) => {
      setDirection(dir);
      setIndex(((next % total) + total) % total);
    },
    [total],
  );

  const next = useCallback(() => go(index + 1, 1), [go, index]);
  const prev = useCallback(() => go(index - 1, -1), [go, index]);

  // Auto-advance
  useEffect(() => {
    if (!total) return;
    timerRef.current = setInterval(next, INTERVAL);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [next, total]);

  // Reset index on tab change
  function switchTab(t: Tab) {
    if (timerRef.current) clearInterval(timerRef.current);
    setTab(t);
    setIndex(0);
    setDirection(1);
  }

  // Touch swipe
  function onTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0].clientX;
  }
  function onTouchEnd(e: React.TouchEvent) {
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 48) {
      if (timerRef.current) clearInterval(timerRef.current);
      delta < 0 ? next() : prev();
    }
  }

  if (!total) return null;

  const slide = current[index];

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? "100%" : "-100%", opacity: 0 }),
    center: { x: "0%", opacity: 1 },
    exit:  (d: number) => ({ x: d > 0 ? "-100%" : "100%", opacity: 0 }),
  };

  return (
    <div className="w-full bg-[var(--color-primary)]">
      {/* ── Category tabs ───────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 lg:px-[var(--spacing-margin)] pt-6 flex gap-2 overflow-x-auto pb-1 scrollbar-none">
        {TABS.map(({ key, Icon }) => (
          <button
            key={key}
            onClick={() => switchTab(key)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all duration-200 shrink-0 ${
              tab === key
                ? "bg-[var(--color-secondary)] text-white shadow-lg"
                : "bg-white/10 text-white/60 hover:bg-white/20 hover:text-white"
            }`}
          >
            <Icon size={14} />
            {labels[key]}
          </button>
        ))}
      </div>

      {/* ── Carousel ────────────────────────────────────── */}
      <div
        className="relative w-full overflow-hidden mt-4"
        style={{ height: "clamp(220px, 42vw, 480px)" }}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={`${tab}-${index}`}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: "spring", stiffness: 300, damping: 35, mass: 0.8 }}
            className="absolute inset-0"
          >
            {/* Background image or gradient */}
            {slide.image ? (
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${slide.image})` }}
              />
            ) : (
              <div className={`absolute inset-0 bg-gradient-to-br ${slide.gradient}`} />
            )}

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

            {/* Content */}
            <div className="absolute bottom-0 start-0 end-0 p-6 md:p-10 max-w-7xl mx-auto">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.15, duration: 0.4 }}
                className="flex flex-col gap-2"
              >
                <span className="text-xs font-extrabold uppercase tracking-widest text-[var(--color-secondary)]">
                  {slide.zone}
                </span>
                <h3 className="text-xl md:text-3xl font-extrabold text-white leading-tight max-w-2xl line-clamp-2">
                  {slide.titre}
                </h3>
                <p className="text-sm text-white/70">{slide.lieu}</p>
                <Link
                  href={slide.href}
                  className="mt-2 self-start inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--color-secondary)] text-white text-sm font-bold hover:opacity-90 transition-opacity"
                >
                  {labels.discover} →
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Arrows (desktop) */}
        {total > 1 && (
          <>
            <button
              onClick={prev}
              className="hidden md:flex absolute start-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/30 backdrop-blur-sm text-white items-center justify-center hover:bg-black/50 transition-colors z-10"
              aria-label="Précédent"
            >
              {dir === "rtl" ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
            </button>
            <button
              onClick={next}
              className="hidden md:flex absolute end-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/30 backdrop-blur-sm text-white items-center justify-center hover:bg-black/50 transition-colors z-10"
              aria-label="Suivant"
            >
              {dir === "rtl" ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
            </button>
          </>
        )}

        {/* Dots */}
        {total > 1 && (
          <div className="absolute bottom-3 end-6 flex gap-1.5 z-10">
            {current.map((_, i) => (
              <button
                key={i}
                onClick={() => { if (timerRef.current) clearInterval(timerRef.current); go(i, i > index ? 1 : -1); }}
                className={`rounded-full transition-all duration-300 ${
                  i === index ? "w-6 h-2 bg-[var(--color-secondary)]" : "w-2 h-2 bg-white/40 hover:bg-white/70"
                }`}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
