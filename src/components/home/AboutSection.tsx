import { getTranslations } from "next-intl/server";
import { LayoutGrid, Mountain, Users } from "lucide-react";

type Benefit = {
  key: "benefit1" | "benefit2" | "benefit3";
  Icon: typeof LayoutGrid;
  tint: string;
  bg: string;
};

const BENEFITS: Benefit[] = [
  {
    key: "benefit1",
    Icon: LayoutGrid,
    tint: "text-[#FF5E00]",
    bg: "bg-[#FF5E00]/10",
  },
  {
    key: "benefit2",
    Icon: Mountain,
    tint: "text-[#2563EB]",
    bg: "bg-[#2563EB]/10",
  },
  {
    key: "benefit3",
    Icon: Users,
    tint: "text-[#0A1B3A]",
    bg: "bg-[#0A1B3A]/10",
  },
];

export default async function AboutSection({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "home" });

  return (
    <section className="bg-[#F8F9FF] py-20 md:py-28" aria-label={t("aboutTitle")}>
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        {/* Eyebrow */}
        <div className="flex items-center gap-3 mb-5">
          <span className="block h-px w-8 bg-[#FF5E00]" aria-hidden="true" />
          <span className="text-[11px] md:text-xs font-extrabold uppercase tracking-[0.2em] text-[#FF5E00]">
            {t("aboutLabel")}
          </span>
        </div>

        {/* Titre + lead */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0A1B3A] tracking-tight leading-[1.1] max-w-3xl">
          {t("aboutTitle")}
        </h2>
        <p className="mt-6 text-base md:text-lg text-[#334155] leading-relaxed max-w-3xl">
          {t("aboutLead")}
        </p>

        {/* 3 piliers */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {BENEFITS.map(({ key, Icon, tint, bg }) => (
            <article
              key={key}
              className="relative bg-white rounded-2xl border border-[#E2E8F0] p-6 md:p-7 shadow-[0_4px_12px_-2px_rgba(10,27,58,0.06)] hover:shadow-[0_12px_32px_-8px_rgba(10,27,58,0.12)] hover:-translate-y-1 transition-all duration-300"
            >
              <div
                className={`w-12 h-12 rounded-xl ${bg} flex items-center justify-center mb-5`}
              >
                <Icon size={24} className={tint} aria-hidden="true" />
              </div>
              <h3 className="text-lg md:text-xl font-extrabold text-[#0A1B3A] mb-2">
                {t(`${key}Title` as "benefit1Title")}
              </h3>
              <p className="text-sm md:text-[15px] text-[#475569] leading-relaxed">
                {t(`${key}Desc` as "benefit1Desc")}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
