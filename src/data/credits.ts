// Crédits des photos tierces, affichés sur la page Mentions légales.
// Ajoute une entrée par photo utilisée (auteur + lien vers la page Unsplash).
export type PhotoCredit = { usage: string; author: string; url: string };

export const photoCredits: PhotoCredit[] = [];
