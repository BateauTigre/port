// Préfixe "/port" en production (GitHub Pages), vide en local.
// Les URL complètes (Unsplash…) sont renvoyées telles quelles.
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string) {
  return /^https?:\/\//.test(path) ? path : `${BASE}${path}`;
}
