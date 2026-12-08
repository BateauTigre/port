// ─────────────────────────────────────────────────────────────
// Projets : utilisés par les cartes du Hero ET par la liste « Projets ».
// L'ordre du tableau = l'ordre d'affichage.
//
// image : chemin dans /public (ex. "/projects/but-info.webp")
//         ou URL Unsplash complète (https://images.unsplash.com/…).
//         Sans image, la carte garde le dégradé `tint`.
// status : "soon" = bientôt en ligne, "secret" = projet mystère.
// ─────────────────────────────────────────────────────────────

export type ProjectLink = { label: string; href: string };

export type Project = {
  slug: string;
  title: string;
  /** phrase courte, sous le titre des cartes du Hero */
  subtitle: string;
  /** texte de la liste « Projets » */
  description: string;
  stack: string[];
  links: ProjectLink[];
  note?: string;
  status?: "soon" | "secret";
  image?: string;
  /** Cadrage de l'image (object-position), ex. "50% 80%" */
  imagePosition?: string;
  /** Dégradé CSS de secours quand il n'y a pas d'image */
  tint: string;
  /** true = une des 4 cartes mises en avant dans le Hero */
  featured?: boolean;
};

/** Photos chargées depuis Unsplash (licence Unsplash, crédits dans credits.ts) */
const unsplash = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=75`;

export const statusLabel: Record<NonNullable<Project["status"]>, string> = {
  soon: "Bientôt en ligne",
  secret: "Secret",
};

export const projects: Project[] = [
  {
    slug: "surfsite",
    title: "Surfsite",
    subtitle: "Les vagues de France, spot par spot",
    description:
      "Les conditions de surf en France en temps réel : 222 spots du Nord à la Corse, une note des vagues de 0 à 5 calculée spot par spot, le top 10 du jour, une carte interactive et 15 jours de prévisions (houle, vent, marée).",
    stack: ["JavaScript", "MapLibre", "API Open-Meteo", "GitHub Pages"],
    links: [
      { label: "Voir le site", href: "https://bateautigre.github.io/surfsite/" },
      { label: "Voir le code", href: "https://github.com/BateauTigre/surfsite" },
    ],
    image: "/projects/surfsite.webp",
    imagePosition: "80% 50%",
    tint: "linear-gradient(160deg, #7dd3fc 0%, #1e3a5f 100%)",
    featured: true,
  },
  {
    slug: "foulee",
    title: "Foulée",
    subtitle: "Coach de course à pied",
    description:
      "Une appli de coaching course à pied. On importe son export Strava, l'appli prépare un plan d'entraînement adapté et envoie la séance du jour en notification chaque matin.",
    stack: ["Next.js", "TypeScript", "Supabase", "Web Push", "IA"],
    links: [{ label: "Voir le site", href: "https://foulee-xi.vercel.app" }],
    note: "Code dans un dépôt privé.",
    image: unsplash("1534268719362-ff07ab5133b3"),
    imagePosition: "50% 60%",
    tint: "linear-gradient(160deg, #e9a23b 0%, #3a1f0b 100%)",
    featured: true,
  },
  {
    slug: "but-info",
    title: "BUT-INFO",
    subtitle: "Révisions de la promo",
    description:
      "Le site de révision de ma promo : tous les cours du BUT au même endroit, lisibles sur PC comme sur téléphone. On l'a fait à quatre, et je me suis occupé du style.",
    stack: ["HTML", "CSS", "JavaScript", "Vercel"],
    links: [
      { label: "Voir le site", href: "https://butinfo-iutnantes.vercel.app" },
      { label: "Voir le code", href: "https://github.com/im-midnight/BUT-INFO" },
    ],
    image: "/projects/but-info.webp",
    tint: "linear-gradient(160deg, #3d5a80 0%, #1b263b 100%)",
    featured: true,
  },
  {
    slug: "memo-52",
    title: "Mémo 52",
    subtitle: "Jeu de mémoire de cartes",
    description:
      "Un jeu de mémoire : retenir l'ordre d'un paquet de 52 cartes, puis le retrouver carte par carte. Inscription par pseudo, scores sauvegardés et classement.",
    stack: ["HTML", "CSS", "JavaScript", "Netlify"],
    links: [
      { label: "Jouer", href: "https://memo52.netlify.app/" },
      { label: "Voir le code", href: "https://github.com/BateauTigre/Memo52" },
    ],
    image: "/projects/memo-52.webp",
    imagePosition: "55% 50%",
    tint: "linear-gradient(160deg, #81b29a 0%, #22333b 100%)",
  },
  {
    slug: "griboulade",
    title: "Griboulade",
    subtitle: "Remake de Gartic Phone",
    description:
      "Mon remake de Gartic Phone, le jeu où une phrase passe de dessin en dessin entre les joueurs jusqu'à devenir méconnaissable.",
    stack: ["JavaScript", "Cloudflare"],
    links: [{ label: "Voir le code", href: "https://github.com/BateauTigre/griboulade" }],
    image: "/projects/griboulade.webp",
    tint: "linear-gradient(160deg, #f2cc8f 0%, #5e4b3c 100%)",
  },
  {
    slug: "carte-des-films",
    title: "Carte des films",
    subtitle: "35 000 films sur une carte",
    description:
      "Une carte de 35 000 films placés selon leur ressemblance : les films proches se retrouvent côte à côte, et on se balade dedans pour trouver quoi regarder.",
    stack: ["Python", "UMAP", "HDBSCAN", "API TMDB", "Canvas"],
    status: "soon",
    links: [{ label: "Voir le dépôt", href: "https://github.com/BateauTigre/Carte-des-films" }],
    image: "/projects/carte-films.webp",
    imagePosition: "50% 85%",
    tint: "linear-gradient(160deg, #e07a5f 0%, #3d2c3e 100%)",
    featured: true,
  },
  {
    slug: "deezer",
    title: "Redesign Deezer",
    subtitle: "Thème « liquid glass »",
    description:
      "Un thème « liquid glass » pour Deezer web, installé comme une appli : navigation plus claire, lecteur plus grand, plus de pubs ni de recommandations imposées.",
    stack: ["CSS", "JavaScript", "Tampermonkey"],
    links: [{ label: "Voir le code", href: "https://github.com/BateauTigre/deezer-liquid-glass" }],
    image: unsplash("1719478740134-56ad23edb748"),
    tint: "linear-gradient(160deg, #a78bfa 0%, #2a2140 100%)",
  },
  {
    slug: "secret",
    title: "???",
    subtitle: "Bientôt une adresse",
    description:
      "Un projet à deux, qui sort du cadre des études. Des maquettes, des devis, beaucoup de cafés, et bientôt une adresse à vous donner. Je n'en dis pas plus pour l'instant.",
    stack: [],
    status: "secret",
    links: [],
    image: unsplash("1723447772870-060d5f505ae5"),
    tint: "linear-gradient(160deg, #fb7185 0%, #3b1d2a 100%)",
  },
];
