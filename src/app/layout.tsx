import type { Metadata, Viewport } from "next";
// Police auto-hébergée (pas d'appel à Google Fonts) : Outfit, sans-serif géométrique.
import "@fontsource-variable/outfit";
import "./globals.css";

export const metadata: Metadata = {
  title: "Arthur Goubill · Étudiant en BUT Informatique, développeur web",
  description:
    "Portfolio d'Arthur Goubill, étudiant en BUT Informatique à Nantes : projets web, parcours, CV et contact.",
};

export const viewport: Viewport = {
  themeColor: "#07090d",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className="antialiased">
      <head>
        {/* les photos Unsplash arrivent plus vite : connexion ouverte dès le début */}
        <link rel="preconnect" href="https://images.unsplash.com" />
      </head>
      <body className="min-h-full bg-abyss text-foam">{children}</body>
    </html>
  );
}
