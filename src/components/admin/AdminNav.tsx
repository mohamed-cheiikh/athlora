"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  CalendarDays,
  Layers,
  Building2,
  InboxIcon,
  MessageSquare,
  Settings,
  LogOut,
  Menu,
  X,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";

const NAV = [
  { label: "Tableau de bord", href: "/admin", icon: LayoutDashboard },
  { label: "Événements", href: "/admin/evenements", icon: CalendarDays },
  { label: "Activités", href: "/admin/activites", icon: Layers },
  { label: "Hébergements", href: "/admin/hebergements", icon: Building2 },
  { label: "Demandes", href: "/admin/demandes", icon: InboxIcon },
  { label: "Messages", href: "/admin/messages", icon: MessageSquare },
  { label: "Paramètres", href: "/admin/settings", icon: Settings },
] as const;

interface Props {
  email: string;
  logoutAction: () => Promise<void>;
}

function NavItemLink({
  label,
  href,
  icon: Icon,
  isActive,
  onNavigate,
}: {
  label: string;
  href: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  isActive: boolean;
  onNavigate?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      className={`group relative flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${isActive
          ? "bg-white/15 text-white shadow-sm font-bold before:absolute before:start-0 before:top-2 before:bottom-2 before:w-1 before:bg-[#FF5E00] before:rounded-full"
          : "text-slate-300 hover:text-white hover:bg-white/10"
        }`}
    >
      <Icon
        size={18}
        className={`shrink-0 transition-transform duration-200 group-hover:scale-110 ${isActive ? "text-[#FF5E00]" : "text-slate-400 group-hover:text-white"
          }`}
      />
      <span className="truncate">{label}</span>
      {isActive && (
        <span className="ms-auto w-1.5 h-1.5 rounded-full bg-[#FF5E00] animate-pulse" />
      )}
    </Link>
  );
}

export function AdminNav({ email, logoutAction }: Props) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  function isLinkActive(href: string) {
    return href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
  }

  return (
    <>
      {/* ── Desktop sidebar ───────────────────────────────────── */}
      <aside className="hidden lg:flex w-64 shrink-0 bg-[#0A1B3A] border-e border-slate-800 flex-col shadow-xl z-20">
        <SidebarHeader />
        <nav className="flex-1 py-5 px-3 flex flex-col gap-1.5 overflow-y-auto">
          <div className="px-3 pb-2">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
              Navigation Principale
            </span>
          </div>
          {NAV.map((item) => (
            <NavItemLink
              key={item.href}
              {...item}
              isActive={isLinkActive(item.href)}
            />
          ))}

          <div className="pt-4 mt-auto px-1">
            <Link
              href="/fr"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/10 border border-white/10 transition-colors"
            >
              <span className="flex items-center gap-2">
                <ExternalLink size={14} className="text-[#FF5E00]" />
                Site public
              </span>
              <span className="text-[10px] text-slate-400">Mostaganem</span>
            </Link>
          </div>
        </nav>
        <SidebarFooter email={email} logoutAction={logoutAction} />
      </aside>

      {/* ── Mobile top bar ────────────────────────────────────── */}
      <div className="lg:hidden fixed top-0 start-0 end-0 z-40 h-16 bg-[#0A1B3A] border-b border-slate-800 flex items-center justify-between px-4 shadow-md">
        <div className="flex items-center gap-2.5">
          <div className="h-8 px-3 rounded-lg bg-white/10 border border-white/20 flex items-center">
            <span className="font-extrabold text-sm text-white tracking-wider">ATHLORA</span>
            <span className="ms-1 w-1.5 h-1.5 rounded-full bg-[#FF5E00]" />
          </div>
          <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#FF5E00]/20 text-[#FF5E00] border border-[#FF5E00]/30">
            Admin
          </span>
        </div>
        <button
          onClick={() => setOpen(true)}
          className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors"
          aria-label="Menu"
        >
          <Menu size={20} />
        </button>
      </div>

      {/* ── Mobile drawer overlay ─────────────────────────────── */}
      {open && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={() => setOpen(false)}
          />
          {/* Drawer */}
          <aside className="relative w-72 max-w-[85vw] bg-[#0A1B3A] flex flex-col h-full shadow-2xl z-10 border-e border-slate-800">
            <div className="h-16 px-4 flex items-center justify-between border-b border-white/10">
              <div className="flex items-center gap-2">
                <div className="h-8 px-3 rounded-lg bg-white/10 border border-white/20 flex items-center">
                  <span className="font-extrabold text-sm text-white tracking-wider">ATHLORA</span>
                  <span className="ms-1 w-1.5 h-1.5 rounded-full bg-[#FF5E00]" />
                </div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#FF5E00]">
                  Admin
                </span>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="w-8 h-8 flex items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors"
                aria-label="Fermer"
              >
                <X size={18} />
              </button>
            </div>

            <nav className="flex-1 py-4 px-3 flex flex-col gap-1.5 overflow-y-auto">
              <div className="px-3 pb-1">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
                  Navigation
                </span>
              </div>
              {NAV.map((item) => (
                <NavItemLink
                  key={item.href}
                  {...item}
                  isActive={isLinkActive(item.href)}
                  onNavigate={() => setOpen(false)}
                />
              ))}

              <div className="pt-4 mt-auto px-1">
                <Link
                  href="/fr"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/10 border border-white/10 transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <ExternalLink size={14} className="text-[#FF5E00]" />
                    Site public Athlora
                  </span>
                </Link>
              </div>
            </nav>

            <SidebarFooter email={email} logoutAction={logoutAction} />
          </aside>
        </div>
      )}
    </>
  );
}

function SidebarHeader() {
  return (
    <div className="h-20 px-5 flex items-center justify-between border-b border-slate-800 bg-[#071329]">
      <div className="flex items-center gap-3">
        <div className="h-10 px-3.5 rounded-xl bg-gradient-to-br from-white/15 to-white/5 border border-white/20 flex items-center shadow-inner">
          <span className="font-extrabold text-base text-white tracking-widest">ATHLORA</span>
          <span className="ms-1.5 w-2 h-2 rounded-full bg-[#FF5E00] shadow-[0_0_8px_#FF5E00]" />
        </div>
      </div>
      <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#FF5E00]/20 text-[#FF5E00] border border-[#FF5E00]/30">
        Admin
      </span>
    </div>
  );
}

function SidebarFooter({ email, logoutAction }: { email: string; logoutAction: () => Promise<void> }) {
  const initial = email ? email[0].toUpperCase() : "A";

  return (
    <div className="p-4 border-t border-slate-800 bg-[#071329]">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#FF5E00] to-[#E65500] text-white font-extrabold text-sm flex items-center justify-center shrink-0 shadow-md">
          {initial}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold text-white truncate" title={email}>
            {email}
          </p>
          <div className="flex items-center gap-1.5 mt-0.5">
            <ShieldCheck size={11} className="text-emerald-400" />
            <span className="text-[10px] text-slate-300 font-medium">Connecté</span>
          </div>
        </div>
        <form action={logoutAction}>
          <button
            type="submit"
            title="Se déconnecter"
            className="w-8 h-8 rounded-xl bg-white/10 hover:bg-rose-500/20 text-slate-300 hover:text-rose-300 border border-white/10 hover:border-rose-500/30 flex items-center justify-center transition-colors shrink-0"
          >
            <LogOut size={15} />
          </button>
        </form>
      </div>
    </div>
  );
}
