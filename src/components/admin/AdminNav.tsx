"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, CalendarDays, Layers, Building2,
  InboxIcon, MessageSquare, Settings, LogOut, Menu, X,
} from "lucide-react";

const NAV = [
  { label: "Tableau de bord", href: "/admin",             icon: LayoutDashboard },
  { label: "Événements",      href: "/admin/evenements",  icon: CalendarDays },
  { label: "Activités",       href: "/admin/activites",   icon: Layers },
  { label: "Hébergements",    href: "/admin/hebergements", icon: Building2 },
  { label: "Demandes",        href: "/admin/demandes",    icon: InboxIcon },
  { label: "Messages",        href: "/admin/messages",    icon: MessageSquare },
  { label: "Paramètres",      href: "/admin/settings",    icon: Settings },
] as const;

interface Props {
  email: string;
  logoutAction: () => Promise<void>;
}

export function AdminNav({ email, logoutAction }: Props) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  function isActive(href: string) {
    return href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
  }

  const NavLinks = () => (
    <>
      {NAV.map(({ label, href, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          onClick={() => setOpen(false)}
          className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
            isActive(href)
              ? "bg-white/20 text-white"
              : "text-white/70 hover:text-white hover:bg-white/10"
          }`}
        >
          <Icon size={17} />
          {label}
        </Link>
      ))}
    </>
  );

  return (
    <>
      {/* ── Desktop sidebar ───────────────────────────────────── */}
      <aside className="hidden lg:flex w-60 shrink-0 bg-[var(--color-primary)] flex-col">
        <SidebarHeader />
        <nav className="flex-1 py-4 px-3 flex flex-col gap-1">
          <NavLinks />
        </nav>
        <SidebarFooter email={email} logoutAction={logoutAction} />
      </aside>

      {/* ── Mobile top bar ────────────────────────────────────── */}
      <div className="lg:hidden fixed top-0 start-0 end-0 z-40 h-14 bg-[var(--color-primary)] flex items-center justify-between px-4 shadow-md">
        <div className="flex items-center gap-2">
          <div className="h-7 px-3 py-1 rounded-lg bg-white/10 border border-white/20 flex items-center">
            <span className="font-extrabold text-sm text-white tracking-tight">ATHLORA</span>
          </div>
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-[var(--color-secondary)]">Admin</span>
        </div>
        <button
          onClick={() => setOpen(true)}
          className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors"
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
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          {/* Drawer */}
          <aside className="relative w-72 max-w-[85vw] bg-[var(--color-primary)] flex flex-col h-full shadow-2xl">
            <div className="h-14 px-4 flex items-center justify-between border-b border-white/10">
              <div className="flex items-center gap-2">
                <div className="h-7 px-3 py-1 rounded-lg bg-white/10 border border-white/20 flex items-center">
                  <span className="font-extrabold text-sm text-white tracking-tight">ATHLORA</span>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="w-8 h-8 flex items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors"
                aria-label="Fermer"
              >
                <X size={18} />
              </button>
            </div>

            <nav className="flex-1 py-4 px-3 flex flex-col gap-1 overflow-y-auto">
              <NavLinks />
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
    <div className="h-16 px-5 flex items-center border-b border-white/10">
      <div className="flex items-center gap-2">
        <div className="h-8 px-3 py-1 rounded-lg bg-white/10 border border-white/20 flex items-center">
          <span className="font-extrabold text-sm text-white tracking-tight">ATHLORA</span>
        </div>
        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[var(--color-secondary)]">Admin</span>
      </div>
    </div>
  );
}

function SidebarFooter({ email, logoutAction }: { email: string; logoutAction: () => Promise<void> }) {
  return (
    <div className="p-4 border-t border-white/10">
      <div className="flex items-center justify-between">
        <div className="min-w-0">
          <p className="text-xs font-bold text-white truncate">{email}</p>
          <p className="text-[10px] text-white/40">Admin</p>
        </div>
        <form action={logoutAction}>
          <button
            type="submit"
            title="Se déconnecter"
            className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center hover:bg-red-500/30 transition-colors text-white/70 hover:text-red-300 shrink-0"
          >
            <LogOut size={15} />
          </button>
        </form>
      </div>
    </div>
  );
}
