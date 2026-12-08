// Crédits des photos tierces, affichés sur la page Mentions légales.
// Ajoute une entrée par photo utilisée (auteur + lien vers la page Unsplash).
export type PhotoCredit = { usage: string; author: string; url: string };

export const photoCredits: PhotoCredit[] = [
  {
    usage: "Photo d'accueil (Portimão)",
    author: "Tino Rischawy",
    url: "https://unsplash.com/photos/pNegiKM1eDk",
  },
  { usage: "BUT-INFO", author: "AltumCode", url: "https://unsplash.com/photos/zE007SNgcdE" },
  {
    usage: "Carte des films",
    author: "Felix Mooneeram",
    url: "https://unsplash.com/photos/evlkOfkQ5rE",
  },
  { usage: "Mémo 52", author: "Esteban López", url: "https://unsplash.com/photos/OfdFHy1zxjQ" },
  {
    usage: "Griboulade",
    author: "Ramakant Sharda",
    url: "https://unsplash.com/photos/CQ3Erm7y7Ic",
  },
  { usage: "Foulée", author: "Anthony Tuil", url: "https://unsplash.com/photos/znr3CRyIj94" },
  {
    usage: "Redesign Deezer",
    author: "Bhautik Patel",
    url: "https://unsplash.com/photos/4R8CLj_mf2A",
  },
  { usage: "Projet mystère", author: "nemo", url: "https://unsplash.com/photos/x2oJpulkdHc" },
  {
    usage: "Profil (surfeur)",
    author: "Andrew Stickelman",
    url: "https://unsplash.com/photos/I0mffRPvZvs",
  },
];
