# DESIGN.md — Portfolio Arthur Goubill

Portfolio de dev pour un recruteur de stage ou un prof. Une page qui défile.

**Idée :** le site commence au coucher du soleil (la photo dorée de Portimão) et
finit en pleine nuit au bord de l'eau. Tout le reste de la page vit dans ce noir
de mer de nuit, éclairé par une seule couleur : l'or du soleil couchant.
L'audace est dans le Hero (photo qui monte, nom posé derrière la côte). Le reste
est calme, rangé et lisible, avec des animations qui répondent à la souris
ou au défilement, jamais des effets partout.

> Direction choisie sans comparer de vrais sites via UXKIN (non connecté).
> Références : la vidéo de transition envoyée par Arthur et les animations
> du site de Gabriel (gabyaillet.github.io/port/test/).

## 1. Couleurs

Les composants utilisent les noms (variables CSS / classes Tailwind), jamais un hex.

| Nom | Hex | Rôle |
|---|---|---|
| `abyss` | `#07090D` | fond de page (mer de nuit) |
| `deep` | `#0F141B` | surfaces : cartes, formulaire, menu |
| `line` | `#1D2631` | bordures, séparateurs |
| `ghost` | `#11161E` | grand texte ton sur ton (décor seulement) |
| `foam` | `#F3EEE6` | texte principal, titres |
| `sand` | `#A39E95` | texte secondaire, légendes |
| `gold` | `#F2B13A` | couleur d'action unique : boutons, liens, focus, surbrillance |
| `gold-ink` | `#1A1205` | texte posé sur l'or |

Contrastes (WCAG) : foam/abyss 17,3 · sand/abyss 7,5 · gold/abyss 10,6 ·
gold-ink/gold 9,8. Tout passe AA, le texte secondaire compris.

**Retour du soleil (section Projets)** : la page repasse du noir au doré de la
photo, puis redescend vers le noir (noir → braise `#8F5214` → or `#E39A35` → `sun`).

| Nom | Hex | Rôle |
|---|---|---|
| `sun` | `#F2C86A` | fond doré de la section Projets |
| `gold-ink` | `#1A1205` | texte sur le doré (11,7:1) |
| `sun-muted` | `#5A3F12` | texte secondaire sur le doré (6,2:1) |
| `ember` | `#7A3E05` | copie des liens qui roulent sur le doré |

Parcours de la page : photo dorée → noir → doré (Projets) → noir jusqu'en bas.

Erreur de formulaire : `#FF8A73` (texte + bordure, toujours accompagné d'un message écrit).

## 2. Typographie

Une seule famille : **Outfit** (variable, auto-hébergée, aucun appel à Google).
Sa géométrie épaisse porte le nom du Hero ; en graisse légère elle reste douce pour le texte.

| Usage | Taille | Graisse | Interligne |
|---|---|---|---|
| Nom du Hero | 11,5vw (22vw mobile) | 900 | 0,82 |
| Titre de section | clamp(48px, 8vw, 120px) | 800 | 0,9 |
| Texte « À propos » | clamp(26px, 3.4vw, 46px) | 500 | 1,15 |
| Nom de projet | clamp(28px, 3.2vw, 44px) | 700 | 1 |
| Sous-titre | 20px | 600 | 1,3 |
| Texte | 17px | 400 | 1,6 |
| Petit texte | 14px | 500 | 1,4 |

Titres serrés (`letter-spacing` négatif), jamais de capitales espacées pour les labels.
Lignes de texte : 60 à 70 caractères max.

## 3. Espacements et mise en page

- Échelle de 4 px (Tailwind par défaut).
- Marges de page : `px-6` mobile, `px-[6vw]` dès `sm`.
- Sections : `py-28` mobile, `py-40` desktop. Largeur de contenu max 1400px.
- Alignement à gauche partout (sauf le Hero), grilles asymétriques sur desktop.

## 4. Formes et profondeur

- Rayons : `8px` pour les photos et cartes projets, `4px` pour l'aperçu du CV et les champs, `999px` pour la pilule de nav et les boutons.
- Pas d'ombres portées : la profondeur vient du noir et de la lumière (reflet sur la carte CV).

## 5. Composants

- **Navigation** : pilule fixe en haut, fond `deep` à 85 % + flou, surbrillance or qui glisse sur le lien survolé ou la section en cours.
- **Bouton principal** : pilule or, texte `gold-ink`. Survol : léger aimant (desktop). Focus : anneau or 2px décalé.
- **Bouton secondaire** : pilule bordure `line`, texte foam ; survol bordure or.
- **Liens** : « liens qui roulent » (le texte monte, sa copie or arrive).
- **Liste de projets** : sur fond doré, lignes séparées par un trait encre à 20 %, miniature dans la ligne sur téléphone seulement.
- **CV** : même thème (bandeau coucher de soleil, fond nuit, Outfit, accents or), généré par `tools/cv/build.py`.
- **Champs** : fond `deep`, bordure `line`, label visible au-dessus, erreur sous le champ.

## 6. Images et icônes

- Photos chaudes (coucher de soleil, or, nuit) : Hero en local, projets en local ou Unsplash.
- Crédits sur la page Mentions légales.
- Icônes : SVG simples en trait 1,5px (flèche, GitHub, LinkedIn, mail), jamais d'emoji.

## 7. Mouvement

| Animation | Où | Origine |
|---|---|---|
| Photo qui monte + cartes qui montent | Hero | vidéo de référence |
| Pilule à surbrillance | Navigation | site de Gabriel |
| Mots qui s'allument au défilement | À propos | site de Gabriel |
| Bandeau qui penche avec la vitesse | Stack | site de Gabriel |
| Carte inclinée avec reflet | CV | site de Gabriel |
| Bouton aimanté, liens qui roulent | Contact | site de Gabriel |

`prefers-reduced-motion` : plus d'aimant, d'inclinaison, de bandeau ni de mots qui s'allument ; le Hero garde seulement le défilement.

Hero : 4 projets mis en avant seulement (`featured: true` dans `src/data/projects.ts`).

## 8. Performance (pour rester fluide sur téléphone)

- Aucun filtre, masque ou flou CSS animé : le voile du Hero est intégré aux images, les cartes s'assombrissent avec un calque noir (opacité).
- Animations en `transform` / `opacity` uniquement, calques qui bougent en `will-change: transform`.
- Rien ne lit la mise en page pendant le scroll : positions mesurées une fois puis au redimensionnement.
- Boucles d'animation actives seulement quand l'élément est à l'écran (et le bouton aimanté seulement pendant son mouvement).
- Sections sans interaction en composants serveur (pas de JavaScript envoyé).
