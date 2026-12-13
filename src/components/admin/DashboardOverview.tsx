"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import {
  CalendarDays,
  Compass,
  Building2,
  InboxIcon,
  MessageSquare,
  ArrowUpRight,
  Plus,
  Clock,
  CheckCircle2,
  XCircle,
  ExternalLink,
  SlidersHorizontal,
  Sparkles,
  Phone,
  Users,
  Mail,
  Activity,
  Lightbulb,
  Trophy,
  Home,
  Bell,
  ChevronRight,
} from "lucide-react";
import type { DemandeReservation, MessageContact, Proposition } from "@/db/schema";

interface DashboardStats {
  totalEvents: number;
  totalActivities: number;
  totalStays: number;
  pendingRequests: number;
  confirmedRequests: number;
  totalRequests: number;
  unreadMessages: number;
  totalMessages: number;
  pendingPropositions: number;
  totalPropositions: number;
}

interface BientotComplet {
  id: number;
  slug: string;
  titreFr: string | null;
  dateDebut: Date;
  placesMax: number | null;
  placesPrises: number;
  placesRestantes: number;
  ratio: number;
}

interface Props {
  stats: DashboardStats;
  recentRequests: DemandeReservation[];
  recentMessages: MessageContact[];
  recentPropositions: Proposition[];
  bientotComplets?: BientotComplet[];
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

const STATUT_CONFIG: Record<
  string,
  { label: string; bg: string; text: string; border: string; icon: typeof Clock }
> = {
  en_attente: { label: "En attente", bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200", icon: Clock },
  confirme: { label: "Confirmé", bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200", icon: CheckCircle2 },
  annule: { label: "Annulé", bg: "bg-rose-50", text: "text-rose-700", border: "border-rose-200", icon: XCircle },
};

const PROP_STATUT_CONFIG: Record<
  string,
  { label: string; bg: string; text: string; border: string }
> = {
  en_attente: { label: "À examiner", bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200" },
  approuve: { label: "Approuvée", bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200" },
  refuse: { label: "Refusée", bg: "bg-rose-50", text: "text-rose-700", border: "border-rose-200" },
};

const CIBLE_ICONS: Record<
  string,
  { label: string; icon: typeof CalendarDays; color: string; badgeBg: string }
> = {
  evenement: { label: "Événement", icon: CalendarDays, color: "text-blue-600", badgeBg: "bg-blue-50 text-blue-700 border-blue-200" },
  activite: { label: "Activité", icon: Compass, color: "text-teal-600", badgeBg: "bg-teal-50 text-teal-700 border-teal-200" },
  hebergement: { label: "Hébergement", icon: Building2, color: "text-amber-600", badgeBg: "bg-amber-50 text-amber-700 border-amber-200" },
};

const PROP_TYPE_ICONS: Record<string, typeof Trophy> = {
  evenement: Trophy,
  activite: Compass,
  hebergement: Home,
};

const SUJET_LABELS: Record<string, string> = {
  question_generale: "Question générale",
  partenariat: "Partenariat",
  assistance: "Assistance",
};

export function DashboardOverview({ stats, recentRequests, recentMessages, recentPropositions, bientotComplets = [] }: Props) {
  const [filterStatut, setFilterStatut] = useState<string>("all");

  const filteredRequests =
    filterStatut === "all"
      ? recentRequests
      : recentRequests.filter((r) => r.statut === filterStatut);

  const totalCatalog = stats.totalEvents + stats.totalActivities + stats.totalStays;
  const eventsPct = totalCatalog > 0 ? Math.round((stats.totalEvents / totalCatalog) * 100) : 33;
  const actsPct = totalCatalog > 0 ? Math.round((stats.totalActivities / totalCatalog) * 100) : 33;
  const staysPct = totalCatalog > 0 ? 100 - eventsPct - actsPct : 34;

  const confirmationRate =
    stats.totalRequests > 0
      ? Math.round((stats.confirmedRequests / stats.totalRequests) * 100)
      : 100;

  const todayFormatted = new Intl.DateTimeFormat("fr-DZ", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());

  const kpiCards = [
    {
      label: "Évènements",
      value: stats.totalEvents,
      subtext: "Compétitions & rendez-vous sportifs",
      icon: CalendarDays,
      href: "/admin/evenements",
      iconBg: "bg-blue-500/10 text-blue-600",
      borderAccent: "hover:border-blue-300",
      tag: "Évènements",
    },
    {
      label: "Activités",
      value: stats.totalActivities,
      subtext: "Sport & tourisme",
      icon: Compass,
      href: "/admin/activites",
      iconBg: "bg-teal-500/10 text-teal-600",
      borderAccent: "hover:border-teal-300",
      tag: "Activités",
    },
    {
      label: "Hébergements",
      value: stats.totalStays,
      subtext: "Hôtels, auberges & motels",
      icon: Building2,
      href: "/admin/hebergements",
      iconBg: "bg-amber-500/10 text-amber-600",
      borderAccent: "hover:border-amber-300",
      tag: "Hébergements",
    },
    {
      label: "Demandes en attente",
      value: stats.pendingRequests,
      subtext: "À confirmer rapidement",
      icon: InboxIcon,
      href: "/admin/demandes",
      iconBg: "bg-[#FF5E00]/15 text-[#FF5E00]",
      borderAccent: "border-[#FF5E00]/30 hover:border-[#FF5E00]",
      tag: stats.pendingRequests > 0 ? "Action requise" : "À jour",
      highlight: stats.pendingRequests > 0,
    },
    {
      label: "Propositions publiques",
      value: stats.pendingPropositions,
      subtext: "Soumises via /proposer",
      icon: Lightbulb,
      href: "/admin/propositions",
      iconBg: "bg-violet-500/10 text-violet-600",
      borderAccent: "hover:border-violet-300",
      tag: stats.pendingPropositions > 0 ? "À valider" : "À jour",
      highlight: stats.pendingPropositions > 0,
    },
    {
      label: "Messages non lus",
      value: stats.unreadMessages,
      subtext: "Formulaires de contact",
      icon: MessageSquare,
      href: "/admin/messages",
      iconBg: "bg-rose-500/10 text-rose-600",
      borderAccent: "hover:border-rose-300",
      tag: stats.unreadMessages > 0 ? "Non lus" : "Boîte vide",
    },
  ];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="p-5 md:p-8 space-y-8 max-w-7xl mx-auto"
    >
      {/* ── 1. Hero / Welcome Banner ──────────────────────────────── */}
      <motion.div
        variants={itemVariants}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0A1B3A] via-[#0E244E] to-[#122C5C] text-white p-6 md:p-8 shadow-xl border border-slate-800"
      >
        <div className="absolute -top-24 -end-24 w-96 h-96 bg-[#FF5E00]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -start-24 w-80 h-80 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-white/10 border border-white/20 p-1 flex items-center justify-center shrink-0">
                <Image
                  src="/images/logo-icon.png"
                  alt="Athlora"
                  width={32}
                  height={32}
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[11px] font-extrabold uppercase tracking-wider text-[#FF5E00]">
                <span className="w-2 h-2 rounded-full bg-[#FF5E00] animate-ping" />
                Athlora Algérie
              </span>
              <span className="text-xs text-slate-300 capitalize flex items-center gap-1">
                <CalendarDays size={13} className="text-slate-400" />
                {todayFormatted}
              </span>
            </div>

            <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight text-white">
              Tableau de bord <span className="text-[#FF5E00]">exécutif</span>
            </h1>

            <p className="text-sm md:text-base text-slate-300 leading-relaxed">
              Supervision de la plateforme Athlora — tourisme sportif en Algérie. Consultez l&apos;état
              des réservations, les propositions publiques et les statistiques d&apos;offre en temps réel.
            </p>
          </div>

          {/* Quick Action Pill Buttons */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/admin/evenements/new"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#FF5E00] hover:bg-[#E65500] text-white text-xs md:text-sm font-extrabold shadow-[0_4px_16px_rgba(255,94,0,0.35)] transition-all"
              >
                <Plus size={16} strokeWidth={3} />
                Événement
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/admin/activites/new"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs md:text-sm font-extrabold border border-white/20 backdrop-blur-md transition-all"
              >
                <Plus size={16} strokeWidth={3} />
                Activité
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/admin/hebergements/new"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs md:text-sm font-extrabold border border-white/20 backdrop-blur-md transition-all"
              >
                <Plus size={16} strokeWidth={3} />
                Hébergement
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* ── 1.5 Action Required Banner ─────────────────────────── */}
      <ActionRequiredBanner
        pendingRequests={stats.pendingRequests}
        unreadMessages={stats.unreadMessages}
        pendingPropositions={stats.pendingPropositions}
      />

      <BientotCompletsWidget items={bientotComplets} />

      {/* ── 2. KPI Metric Cards Grid (6 cartes) ───────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {kpiCards.map((card) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.href}
              variants={itemVariants}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
            >
              <Link
                href={card.href}
                className={`group relative flex flex-col justify-between p-5 rounded-2xl bg-white border border-slate-200/80 shadow-[0_2px_8px_-2px_rgba(10,27,58,0.05)] transition-all duration-200 hover:shadow-[0_12px_24px_-6px_rgba(10,27,58,0.12)] ${
                  card.borderAccent
                } ${card.highlight ? "ring-2 ring-[#FF5E00]/30 border-[#FF5E00]/40" : ""}`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`w-11 h-11 rounded-xl ${card.iconBg} flex items-center justify-center font-extrabold transition-transform duration-200 group-hover:scale-110`}
                  >
                    <Icon size={22} />
                  </div>

                  <span
                    className={`text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                      card.highlight
                        ? "bg-[#FF5E00]/15 text-[#FF5E00] border border-[#FF5E00]/30"
                        : "bg-slate-100 text-slate-600 border border-slate-200"
                    }`}
                  >
                    {card.tag}
                  </span>
                </div>

                <div>
                  <div className="flex items-baseline gap-2">
                    <p className="text-3xl font-extrabold text-[#0A1B3A] tracking-tight">
                      {card.value}
                    </p>
                    <ArrowUpRight
                      size={16}
                      className="text-slate-400 group-hover:text-[#FF5E00] transition-colors"
                    />
                  </div>
                  <p className="text-xs font-bold text-slate-800 mt-1">{card.label}</p>
                  <p className="text-[11px] text-slate-500 font-medium">{card.subtext}</p>
                </div>

                {card.highlight && (
                  <div className="absolute top-2 end-2 w-2 h-2 rounded-full bg-[#FF5E00] animate-ping" />
                )}
              </Link>
            </motion.div>
          );
        })}
      </div>

      {/* ── 3. Répartition des contenus + taux de confirmation ───────── */}
      <motion.div
        variants={itemVariants}
        className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-[0_2px_8px_-2px_rgba(10,27,58,0.05)]"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
          <div>
            <h3 className="text-sm font-extrabold text-[#0A1B3A] flex items-center gap-2">
              <Activity size={17} className="text-[#FF5E00]" />
              Répartition des contenus et performance
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              {totalCatalog} contenus actifs (évènements, activités, hébergements) à travers l&apos;Algérie, et taux de confirmation
              des demandes clients.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
              Taux de confirmation :{" "}
              <span className="text-emerald-600 font-extrabold">{confirmationRate}%</span>
            </span>
          </div>
        </div>

        <div className="w-full h-3.5 bg-slate-100 rounded-full overflow-hidden flex p-0.5 gap-1">
          <div
            style={{ width: `${eventsPct}%` }}
            title={`Événements : ${stats.totalEvents} (${eventsPct}%)`}
            className="h-full bg-blue-500 rounded-full transition-all duration-500 hover:brightness-110"
          />
          <div
            style={{ width: `${actsPct}%` }}
            title={`Activités : ${stats.totalActivities} (${actsPct}%)`}
            className="h-full bg-teal-500 rounded-full transition-all duration-500 hover:brightness-110"
          />
          <div
            style={{ width: `${staysPct}%` }}
            title={`Hébergements : ${stats.totalStays} (${staysPct}%)`}
            className="h-full bg-amber-500 rounded-full transition-all duration-500 hover:brightness-110"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 mt-3 text-xs text-slate-600 font-semibold">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
              Événements ({stats.totalEvents})
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-teal-500" />
              Activités ({stats.totalActivities})
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
              Hébergements ({stats.totalStays})
            </span>
          </div>
          <span className="text-[11px] text-slate-400 font-medium">
            Données Neon Postgres · synchronisation temps réel
          </span>
        </div>
      </motion.div>

      {/* ── 4. Main Two-Column Section ────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* ── Left Column: Demandes récentes (8 cols) ─────────────── */}
        <motion.div
          variants={itemVariants}
          className="lg:col-span-8 bg-white rounded-3xl border border-slate-200/80 shadow-[0_2px_8px_-2px_rgba(10,27,58,0.05)] overflow-hidden flex flex-col"
        >
          <div className="p-5 md:p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2.5">
                <h2 className="text-lg font-extrabold text-[#0A1B3A]">Demandes de réservation</h2>
                <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-[#FF5E00]/10 text-[#FF5E00]">
                  {recentRequests.length} récentes
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Suivi et gestion des réservations transmises par les utilisateurs.
              </p>
            </div>

            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
              {[
                { id: "all", label: "Toutes" },
                { id: "en_attente", label: "En attente" },
                { id: "confirme", label: "Confirmées" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setFilterStatut(tab.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    filterStatut === tab.id
                      ? "bg-white text-[#0A1B3A] shadow-sm"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 md:p-6 flex-1">
            {filteredRequests.length === 0 ? (
              <div className="text-center py-16 px-4">
                <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
                  <InboxIcon size={28} />
                </div>
                <p className="text-sm font-bold text-slate-700">Aucune demande trouvée</p>
                <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
                  Il n&apos;y a actuellement aucune demande dans cette catégorie.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                <AnimatePresence mode="popLayout">
                  {filteredRequests.map((req) => {
                    const statut = STATUT_CONFIG[req.statut] ?? STATUT_CONFIG.en_attente;
                    const cible = CIBLE_ICONS[req.typeCible] ?? CIBLE_ICONS.evenement;
                    const CibleIcon = cible.icon;
                    const StatutIcon = statut.icon;

                    return (
                      <motion.div
                        key={req.id}
                        layout
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.25 }}
                        className="p-4 rounded-2xl border border-slate-100 hover:border-slate-300 hover:bg-slate-50/70 transition-all duration-200 group flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="flex items-start gap-3.5 min-w-0">
                          <div
                            className={`w-10 h-10 rounded-xl ${cible.badgeBg} flex items-center justify-center shrink-0 border`}
                          >
                            <CibleIcon size={18} />
                          </div>

                          <div className="min-w-0 space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-extrabold text-sm text-[#0A1B3A] truncate">
                                {req.nomClient}
                              </span>
                              <span
                                className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full border ${statut.bg} ${statut.text} ${statut.border} flex items-center gap-1`}
                              >
                                <StatutIcon size={11} />
                                {statut.label}
                              </span>
                            </div>

                            <p className="text-xs text-slate-600 font-semibold truncate flex items-center gap-1.5">
                              <span className="text-[11px] font-bold text-slate-400">
                                {cible.label} :
                              </span>
                              <span className="text-[#0A1B3A]">{req.cibleTitre}</span>
                            </p>

                            <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-500 font-medium">
                              <span className="flex items-center gap-1">
                                <Phone size={12} className="text-slate-400" />
                                <bdi dir="ltr">{req.telephone}</bdi>
                              </span>
                              {req.nbPersonnes != null && (
                                <span className="flex items-center gap-1">
                                  <Users size={12} className="text-slate-400" />
                                  {req.nbPersonnes} personne{req.nbPersonnes > 1 ? "s" : ""}
                                </span>
                              )}
                              <span className="flex items-center gap-1">
                                <CalendarDays size={12} className="text-slate-400" />
                                {new Date(req.createdAt).toLocaleDateString("fr-DZ")}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 sm:self-center shrink-0">
                          <Link
                            href={`/admin/demandes?statut=${req.statut}`}
                            className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-[#0A1B3A] hover:text-white text-[#0A1B3A] text-xs font-bold transition-colors inline-flex items-center gap-1"
                          >
                            <span>Gérer</span>
                            <ArrowUpRight size={13} />
                          </Link>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            )}
          </div>

          <div className="p-4 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs text-slate-500 font-medium">
              Affichage des dernières demandes reçues
            </span>
            <Link
              href="/admin/demandes"
              className="inline-flex items-center gap-1 text-xs font-extrabold text-[#FF5E00] hover:text-[#E65500] transition-colors"
            >
              Voir toutes les demandes ({stats.totalRequests}) →
            </Link>
          </div>
        </motion.div>

        {/* ── Right Column (4 cols) : Messages + Propositions + Raccourcis ─ */}
        <div className="lg:col-span-4 space-y-6">
          {/* Messages récents */}
          <motion.div
            variants={itemVariants}
            className="bg-white rounded-3xl border border-slate-200/80 shadow-[0_2px_8px_-2px_rgba(10,27,58,0.05)] overflow-hidden"
          >
            <div className="p-5 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-rose-500/10 text-rose-600 flex items-center justify-center font-bold">
                  <Mail size={16} />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-[#0A1B3A]">Derniers messages</h3>
                  <p className="text-[11px] text-slate-500">Contact et partenariats</p>
                </div>
              </div>

              {stats.unreadMessages > 0 && (
                <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-rose-100 text-rose-700">
                  {stats.unreadMessages} non lus
                </span>
              )}
            </div>

            <div className="p-4 space-y-3">
              {recentMessages.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-6">Aucun message reçu</p>
              ) : (
                recentMessages.map((msg) => (
                  <Link
                    key={msg.id}
                    href="/admin/messages"
                    className="block p-3 rounded-2xl border border-slate-100 hover:border-slate-300 hover:bg-slate-50/80 transition-all group"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-xs font-extrabold text-[#0A1B3A] truncate">
                        {msg.nom}
                      </span>
                      <span className="text-[10px] text-slate-400 shrink-0">
                        {new Date(msg.createdAt).toLocaleDateString("fr-DZ", {
                          day: "numeric",
                          month: "short",
                        })}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 mb-1.5">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-blue-50 text-blue-700">
                        {SUJET_LABELS[msg.sujet] ?? msg.sujet}
                      </span>
                      {!msg.lu && (
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
                      )}
                    </div>

                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {msg.message}
                    </p>
                  </Link>
                ))
              )}
            </div>

            <div className="p-3 bg-slate-50/80 border-t border-slate-100 text-center">
              <Link
                href="/admin/messages"
                className="text-xs font-extrabold text-[#0A1B3A] hover:text-[#FF5E00] transition-colors"
              >
                Accéder à la boîte de réception →
              </Link>
            </div>
          </motion.div>

          {/* Propositions récentes */}
          <motion.div
            variants={itemVariants}
            className="bg-white rounded-3xl border border-slate-200/80 shadow-[0_2px_8px_-2px_rgba(10,27,58,0.05)] overflow-hidden"
          >
            <div className="p-5 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-violet-500/10 text-violet-600 flex items-center justify-center font-bold">
                  <Lightbulb size={16} />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-[#0A1B3A]">Propositions publiques</h3>
                  <p className="text-[11px] text-slate-500">Soumises via /proposer</p>
                </div>
              </div>

              {stats.pendingPropositions > 0 && (
                <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-violet-100 text-violet-700">
                  {stats.pendingPropositions} à examiner
                </span>
              )}
            </div>

            <div className="p-4 space-y-3">
              {recentPropositions.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-6">
                  Aucune proposition reçue
                </p>
              ) : (
                recentPropositions.map((prop) => {
                  const TypeIcon = PROP_TYPE_ICONS[prop.type] ?? Trophy;
                  const statut = PROP_STATUT_CONFIG[prop.statut] ?? PROP_STATUT_CONFIG.en_attente;
                  const data = prop.data as Record<string, unknown>;
                  const title =
                    (typeof data.titre === "string" && data.titre) ||
                    (typeof data.nom === "string" && data.nom) ||
                    "(sans titre)";

                  return (
                    <Link
                      key={prop.id}
                      href="/admin/propositions"
                      className="block p-3 rounded-2xl border border-slate-100 hover:border-slate-300 hover:bg-slate-50/80 transition-all"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <TypeIcon size={13} className="text-violet-600 shrink-0" />
                          <span className="text-xs font-extrabold text-[#0A1B3A] truncate">
                            {title}
                          </span>
                        </div>
                        <span className="text-[10px] text-slate-400 shrink-0">
                          {new Date(prop.createdAt).toLocaleDateString("fr-DZ", {
                            day: "numeric",
                            month: "short",
                          })}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <span
                          className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full border ${statut.bg} ${statut.text} ${statut.border}`}
                        >
                          {statut.label}
                        </span>
                        <span className="text-[11px] text-slate-500 truncate">
                          par {prop.proposerNom}
                        </span>
                      </div>
                    </Link>
                  );
                })
              )}
            </div>

            <div className="p-3 bg-slate-50/80 border-t border-slate-100 text-center">
              <Link
                href="/admin/propositions"
                className="text-xs font-extrabold text-[#0A1B3A] hover:text-[#FF5E00] transition-colors"
              >
                Voir toutes les propositions ({stats.totalPropositions}) →
              </Link>
            </div>
          </motion.div>

          {/* Raccourcis système */}
          <motion.div
            variants={itemVariants}
            className="bg-gradient-to-br from-[#0A1B3A] to-[#122C5C] text-white rounded-3xl p-5 shadow-lg border border-slate-800 space-y-4"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles size={16} className="text-[#FF5E00]" />
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-300">
                  Raccourcis système
                </h3>
              </div>
              <span className="text-[10px] text-emerald-400 font-extrabold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                En ligne
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2">
              <Link
                href="/admin/settings"
                className="flex items-center justify-between p-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 transition-colors text-xs font-bold"
              >
                <span className="flex items-center gap-2">
                  <SlidersHorizontal size={15} className="text-[#FF5E00]" />
                  Paramètres de la plateforme
                </span>
                <ArrowUpRight size={13} className="text-slate-400" />
              </Link>

              <Link
                href="/fr"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 transition-colors text-xs font-bold"
              >
                <span className="flex items-center gap-2">
                  <ExternalLink size={15} className="text-blue-400" />
                  Site public Athlora
                </span>
                <span className="text-[10px] text-slate-300">FR · AR · EN</span>
              </Link>
            </div>

            <div className="pt-2 border-t border-white/10 text-[11px] text-slate-400 leading-normal">
              Athlora — tourisme sportif · Alger · Oran · Mostaganem
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

function ActionRequiredBanner({
  pendingRequests,
  unreadMessages,
  pendingPropositions,
}: {
  pendingRequests: number;
  unreadMessages: number;
  pendingPropositions: number;
}) {
  const total = pendingRequests + unreadMessages + pendingPropositions;
  if (total === 0) return null;

  const pills = [
    { count: pendingRequests, label: "demande", labelPlural: "demandes", href: "/admin/demandes", suffix: "en attente" },
    { count: pendingPropositions, label: "proposition", labelPlural: "propositions", href: "/admin/propositions", suffix: "à examiner" },
    { count: unreadMessages, label: "message", labelPlural: "messages", href: "/admin/messages", suffix: "non lu" },
  ].filter((p) => p.count > 0);

  return (
    <motion.div
      variants={itemVariants}
      className="relative overflow-hidden rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50 p-5 md:p-6 shadow-sm"
    >
      <div className="absolute top-0 end-0 w-32 h-32 bg-amber-300/15 rounded-full blur-2xl pointer-events-none" />
      <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-4 md:gap-6">
        <div className="flex items-center gap-3 shrink-0">
          <div className="w-11 h-11 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center">
            <Bell size={20} className="text-amber-700" />
          </div>
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-amber-700">
              Action requise
            </p>
            <p className="text-sm font-bold text-amber-900">
              {total} élément{total > 1 ? "s" : ""} à traiter
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 md:ms-auto">
          {pills.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-amber-200 shadow-sm hover:border-amber-400 hover:shadow transition-all"
            >
              <span className="inline-flex items-center justify-center min-w-6 h-6 px-1.5 rounded-lg bg-[#FF5E00] text-white text-xs font-extrabold">
                {p.count}
              </span>
              <span className="text-xs font-bold text-slate-800">
                {p.count > 1 ? p.labelPlural : p.label}{" "}
                <span className="text-slate-500 font-semibold">{p.suffix}{p.count > 1 && p.suffix === "non lu" ? "s" : ""}</span>
              </span>
              <ChevronRight size={14} className="text-slate-400 group-hover:text-[#FF5E00] transition-colors" />
            </Link>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function BientotCompletsWidget({ items }: { items: BientotComplet[] }) {
  if (items.length === 0) return null;
  return (
    <motion.div
      variants={itemVariants}
      className="relative overflow-hidden rounded-2xl border border-rose-200 bg-gradient-to-br from-rose-50 to-orange-50 p-5 md:p-6 shadow-sm"
    >
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-11 h-11 rounded-xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center">
            <Trophy size={20} className="text-rose-700" />
          </div>
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-rose-700">
              Évènements bientôt complets
            </p>
            <p className="text-sm font-bold text-rose-900">
              {items.length} évènement{items.length > 1 ? "s" : ""} à ≥ 80 % de remplissage
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {items.map((e) => {
            const pct = Math.round(e.ratio * 100);
            const isComplet = e.placesRestantes === 0;
            return (
              <Link
                key={e.id}
                href={`/admin/evenements/${e.id}/edit`}
                className="group flex items-center justify-between gap-3 p-3 rounded-xl bg-white border border-rose-100 shadow-sm hover:border-rose-300 hover:shadow transition-all"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-slate-900 truncate">{e.titreFr}</p>
                  <div className="mt-1.5 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${isComplet ? "bg-rose-500" : "bg-orange-500"}`}
                      style={{ width: `${Math.min(100, pct)}%` }}
                    />
                  </div>
                  <p className="mt-1 text-[11px] font-semibold text-slate-500">
                    {e.placesPrises} / {e.placesMax} ·{" "}
                    <span className={isComplet ? "text-rose-600 font-bold" : "text-orange-600"}>
                      {isComplet ? "COMPLET" : `${pct}%`}
                    </span>
                  </p>
                </div>
                <ChevronRight size={16} className="text-slate-400 group-hover:text-rose-500 transition-colors shrink-0" />
              </Link>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
