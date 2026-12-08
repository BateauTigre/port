import type { Metadata } from "next";
// Police auto-hébergée (pas d'appel à Google Fonts) : Outfit, sans-serif géométrique.
import "@fontsource-variable/outfit";
import "./globals.css";

export const metadata: Metadata = {
  title: "Arthur Goubill — Portfolio",
  description: "Portfolio d'Arthur Goubill, étudiant en BUT Informatique à Nantes.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className="antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
