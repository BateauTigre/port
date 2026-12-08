import type { NextConfig } from "next";

// Le site est publié sur GitHub Pages à l'adresse https://bateautigre.github.io/port/
// donc en production toutes les URLs doivent commencer par "/port".
// En local (npm run dev) on reste à la racine.
const basePath = process.env.NODE_ENV === "production" ? "/port" : "";

const nextConfig: NextConfig = {
  // Export 100 % statique (dossier `out/`) pour GitHub Pages.
  // Note : cacheComponents et partialPrefetching ne sont pas compatibles avec l'export statique.
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  // Rendu dispo côté client pour préfixer les chemins des images dans /public.
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
