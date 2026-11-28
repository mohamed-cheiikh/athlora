import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import "../globals.css";

const jakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Espace Admin | Athlora", template: "%s | Admin Athlora" },
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" dir="ltr" className={`h-full ${jakartaSans.variable}`}>
      <body className="min-h-full bg-[var(--color-surface-container-low)] text-[var(--color-on-surface)]">
        {children}
      </body>
    </html>
  );
}
