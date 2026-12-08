// ─────────────────────────────────────────────────────────────
// Projets affichés dans la rangée de cartes du Hero.
// Pour modifier : change le titre, le sous-titre, l'image ou le lien.
// `image` : chemin dans /public (ex. "/projects/but-info.jpg").
//           Laisse `undefined` pour garder le dégradé `tint` en attendant une capture.
// L'ordre du tableau = l'ordre d'apparition (de gauche à droite).
// ─────────────────────────────────────────────────────────────

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  image?: string;
  /** Cadrage de l'image dans la carte (object-position), ex. "50% 80%" */
  imagePosition?: string;
  /** Dégradé CSS de secours quand il n'y a pas encore d'image */
  tint: string;
  href?: string;
};

export const projects: Project[] = [
  {
    slug: "but-info",
    image: "/projects/but-info.webp",
    title: "BUT-INFO",
    subtitle: "Site de révision pour la promo",
    tint: "linear-gradient(160deg, #3d5a80 0%, #1b263b 100%)",
    href: "https://github.com/im-midnight/BUT-INFO",
  },
  {
    slug: "carte-films",
    image: "/projects/carte-films.webp",
    imagePosition: "50% 85%",
    title: "Carte des films",
    subtitle: "Données TMDB, UMAP, canvas",
    tint: "linear-gradient(160deg, #e07a5f 0%, #3d2c3e 100%)",
  },
  {
    slug: "memo-52",
    image: "/projects/memo-52.webp",
    imagePosition: "55% 50%",
    title: "Mémo 52",
    subtitle: "Jeu de mémoire de cartes",
    tint: "linear-gradient(160deg, #81b29a 0%, #22333b 100%)",
  },
  {
    slug: "griboulade",
    image: "/projects/griboulade.webp",
    title: "Griboulade",
    subtitle: "Remake de Gartic Phone",
    tint: "linear-gradient(160deg, #f2cc8f 0%, #5e4b3c 100%)",
  },
  {
    slug: "deezer",
    title: "Deezer Liquid Glass",
    subtitle: "Redesign du lecteur web",
    tint: "linear-gradient(160deg, #a78bfa 0%, #2a2140 100%)",
  },
  {
    slug: "meteo",
    image: "/projects/meteo.webp",
    title: "Météo",
    subtitle: "Prévisions — en cours",
    tint: "linear-gradient(160deg, #7dd3fc 0%, #1e3a5f 100%)",
  },
  {
    slug: "roblox",
    title: "Jeu Roblox",
    subtitle: "En cours",
    tint: "linear-gradient(160deg, #fb7185 0%, #3b1d2a 100%)",
  },
];
