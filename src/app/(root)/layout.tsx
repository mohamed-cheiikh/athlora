import type { ReactNode } from "react";
import "../globals.css";

export default function FallbackRootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" dir="ltr">
      <body>{children}</body>
    </html>
  );
}
