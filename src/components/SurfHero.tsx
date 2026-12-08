"use client";

/**
 * SurfHero — Hero plein écran + chorégraphie au scroll.
 *
 * Fonctionnement : la <section> fait ~420vh de haut et contient un cadre
 * `sticky` de 100vh. Tant que l'on scrolle dans la section, le cadre reste
 * collé à l'écran et `scrollYProgress` (0 → 1) pilote toutes les animations.
 * Toutes les valeurs viennent de `useTransform`, donc en remontant
 * l'animation se rejoue exactement à l'envers.
 *
 * Calques (du fond vers l'avant) :
 *   0. fond anthracite #23252D (couleur de la section)
 *   1. "ARTHUR GOUBILL" ton sur ton #181A20 (apparaît après le fondu)
 *   2. photo de surf plein écran          ← public/hero/surf-bg.*
 *   3. titre blanc "Arthur Goubill"
 *   4. calque détouré surfeur / vague     ← public/hero/surf-fg.png
 *   5. rangée de cartes projets
 */

import { useLayoutEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { projects, type Project } from "@/data/projects";

// ─── Images du Hero ─────────────────────────────────────────────
// Remplace ces fichiers dans /public/hero/ (garde les mêmes noms ou change ici).
// - background : la photo complète (JPG/WebP conseillé, ≥ 2400px de large)
// - foreground : la même photo, même cadrage, MÊME taille, où seul le surfeur
//                (ou la crête de la vague) est gardé, le reste transparent (PNG/WebP).
//                Mets `null` si tu n'as pas encore de détourage.
const HERO_IMAGES = {
  background: "/hero/surf-bg.svg",
  foreground: "/hero/surf-fg.svg" as string | null,
  alt: "Surfeur sur une vague",
};

// Préfixe "/port" en production (GitHub Pages), vide en local.
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const asset = (path: string) => `${BASE}${path}`;

// ─── Timeline (en fraction du scroll de la section, 0 → 1) ───────
// Ajuste ces repères pour changer le rythme.
const T = {
  titleOut: [0, 0.24] as const, // le titre blanc descend sous le cadre
  photoFade: [0.16, 0.38] as const, // la photo s'efface vers #23252D
  ghostIn: [0.3, 0.44] as const, // "ARTHUR GOUBILL" sombre apparaît
  cardsStart: 0.38, // première carte
  cardStagger: 0.05, // décalage entre deux cartes
  cardDuration: 0.14, // durée d'entrée d'une carte
  rowPan: [0.74, 1] as const, // la rangée glisse pour montrer les dernières cartes
};

export default function SurfHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);

  // 0 quand le haut de la section touche le haut de l'écran,
  // 1 quand le bas de la section touche le bas de l'écran.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // ── Titre blanc : descend et passe sous le bas du cadre (overflow hidden)
  const titleY = useTransform(scrollYProgress, [...T.titleOut], ["0vh", "70vh"]);

  // ── Photo + calque détouré : fondu vers le fond anthracite, léger zoom
  const photoOpacity = useTransform(scrollYProgress, [...T.photoFade], [1, 0]);
  const photoScale = useTransform(scrollYProgress, [...T.photoFade], [1, 1.06]);

  // ── Nom ton sur ton en bas de section
  const ghostOpacity = useTransform(scrollYProgress, [...T.ghostIn], [0, 1]);
  const ghostY = useTransform(scrollYProgress, [...T.ghostIn], ["30%", "0%"]);

  // ── Défilement horizontal de la rangée si elle dépasse l'écran
  const overflow = useMotionValue(0);
  useLayoutEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const list = row.firstElementChild as HTMLElement | null;
    // offsetWidth ignore les transforms → mesure fiable de la largeur réelle de la rangée
    const measure = () =>
      overflow.set(Math.max(0, (list?.offsetWidth ?? 0) - row.clientWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(row);
    if (list) ro.observe(list);
    return () => ro.disconnect();
  }, [overflow]);

  const rowX = useTransform<number, number>([scrollYProgress, overflow], ([p, o]) => {
    const [a, b] = T.rowPan;
    const t = Math.min(1, Math.max(0, (p - a) / (b - a)));
    return -t * o;
  });

  return (
    <section
      ref={sectionRef}
      aria-label="Présentation"
      className="relative h-[420vh] bg-[#23252D]"
    >
      <div className="sticky top-0 h-svh w-full overflow-hidden">
        {/* 1. Nom ton sur ton (derrière la photo, visible une fois qu'elle a disparu) */}
        <motion.p
          aria-hidden
          style={{ opacity: ghostOpacity, y: ghostY }}
          className="pointer-events-none absolute inset-x-0 bottom-[-0.14em] z-[1] select-none text-center font-display text-[10.8vw] font-black uppercase leading-none tracking-[-0.03em] whitespace-nowrap text-[#181A20]"
        >
          Arthur Goubill
        </motion.p>

        {/* 2. Photo de surf plein écran */}
        <motion.div
          style={{ opacity: photoOpacity, scale: photoScale }}
          className="absolute inset-0 z-[2] origin-bottom"
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- export statique, images non optimisées */}
          <img
            src={asset(HERO_IMAGES.background)}
            alt={HERO_IMAGES.alt}
            className="h-full w-full object-cover"
            fetchPriority="high"
          />
        </motion.div>

        {/* 3. Titre blanc, placé ENTRE la photo et le calque détouré */}
        <motion.h1
          style={{ y: titleY }}
          className="absolute inset-x-0 top-[34%] z-[3] text-center font-display font-black leading-[0.82] tracking-[-0.045em] text-white text-[22vw] sm:top-[38%] sm:text-[11.5vw]"
        >
          <span className="block sm:inline">Arthur</span>{" "}
          <span className="block sm:inline">Goubill</span>
        </motion.h1>

        {/* 4. Calque détouré au premier plan (passe devant le titre) */}
        {HERO_IMAGES.foreground && (
          <motion.div
            aria-hidden
            style={{ opacity: photoOpacity, scale: photoScale }}
            className="pointer-events-none absolute inset-0 z-[4] origin-bottom"
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- export statique */}
            <img
              src={asset(HERO_IMAGES.foreground)}
              alt=""
              className="h-full w-full object-cover"
            />
          </motion.div>
        )}

        {/* 5. Rangée de cartes projets */}
        <div
          ref={rowRef}
          className="absolute inset-x-0 top-[20svh] z-[5] overflow-visible sm:top-[14svh]"
        >
          <motion.ul
            style={{ x: rowX }}
            className="flex w-max items-start gap-[3vw] px-[6vw] sm:gap-[1.6vw]"
          >
            {projects.map((project, i) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={i}
                total={projects.length}
                progress={scrollYProgress}
              />
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}

// ─── Carte projet ───────────────────────────────────────────────
type CardProps = {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
};

function ProjectCard({ project, index, total, progress }: CardProps) {
  // Fenêtre de scroll propre à la carte : elles arrivent l'une après l'autre.
  const start = T.cardsStart + index * T.cardStagger;
  const end = start + T.cardDuration;

  const opacity = useTransform(progress, [start, end], [0, 1]);
  const x = useTransform(progress, [start, end], [-60, 0]);
  const y = useTransform(progress, [start, end], [90, 0]);

  // Les cartes de gauche sont plus grandes, celles de droite plus petites
  // et un peu plus basses (effet de perspective).
  const t = total > 1 ? index / (total - 1) : 0;
  const size = 1 - t * 0.32; // 100 % → 68 %
  const offsetTop = `${t * 7}svh`; // 0 → 7svh

  const content = (
    <>
      {project.image ? (
        // eslint-disable-next-line @next/next/no-img-element -- export statique
        <img
          src={asset(project.image)}
          alt=""
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      ) : (
        <div
          className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
          style={{ background: project.tint }}
        />
      )}
      {/* Dégradé pour la lisibilité du titre */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
      <div className="absolute bottom-0 left-0 p-[clamp(0.75rem,1.4vw,1.25rem)]">
        <h2 className="font-display text-[clamp(1rem,1.6vw,1.6rem)] font-bold leading-tight text-white">
          {project.title}
        </h2>
        <p className="mt-1 text-[clamp(0.7rem,0.9vw,0.875rem)] text-white/70">
          {project.subtitle}
        </p>
      </div>
    </>
  );

  return (
    <motion.li
      style={{
        opacity,
        x,
        y,
        marginTop: offsetTop,
        // largeur de base responsive × facteur de taille
        width: `calc(var(--card-w) * ${size})`,
      }}
      className="shrink-0 [--card-w:64vw] sm:[--card-w:clamp(200px,21vw,340px)]"
    >
      {project.href ? (
        <a
          href={project.href}
          target="_blank"
          rel="noreferrer"
          className="group relative block aspect-[3/4] overflow-hidden rounded-sm"
        >
          {content}
        </a>
      ) : (
        <div className="group relative aspect-[3/4] overflow-hidden rounded-sm">{content}</div>
      )}
    </motion.li>
  );
}
