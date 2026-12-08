"use client";

/**
 * SurfHero — Hero plein écran + chorégraphie au scroll.
 *
 * Fonctionnement : la <section> fait ~320vh de haut et contient un cadre
 * `sticky` de 100vh. Tant que l'on scrolle dans la section, le cadre reste
 * collé à l'écran et `scrollYProgress` (0 → 1) pilote toutes les animations.
 * Toutes les valeurs viennent de `useTransform`, donc en remontant
 * l'animation se rejoue exactement à l'envers.
 *
 * Chorégraphie (d'après la vidéo de référence) : la photo monte d'un bloc avec
 * le nom posé derrière la ligne de côte, avec un léger zoom ; son bas se prolonge
 * par un dégradé (couleur du bas de la photo → noir) ; les cartes montent
 * du bas en s'éclaircissant (4 projets mis en avant).
 *
 * Calques (du fond vers l'avant) :
 *   0. fond quasi noir « abyss » (couleur de la section)
 *   2. photo de surf plein écran          ← public/hero/portimao-bg.webp
 *   3. titre blanc "Arthur Goubill"
 *   4. calque détouré (ciel transparent)  ← public/hero/portimao-fg.webp
 *
 * Perf : le voile chaud est déjà intégré aux deux images (pas de calque ni de
 * masque CSS à recalculer pendant le zoom), les cartes s'assombrissent avec un
 * calque noir (opacité) plutôt qu'un filtre, et la photo est masquée une fois sortie.
 *   5. les 4 cartes projets
 */

import { useLayoutEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { projects, type Project } from "@/data/projects";
import { asset } from "@/lib/asset";

// ─── Images du Hero ─────────────────────────────────────────────
// Fichiers dans /public/hero/ :
// - background : la photo complète
// - foreground : la même photo, MÊME taille, où le ciel est transparent
//                (vagues + plage + surfeur gardés) → le nom passe derrière la vague.
//                Mets `null` si tu n'as pas de calque.
// Si tu changes de photo, mets à jour width/height et les repères ci-dessous.
const HERO_IMAGES = {
  // Le voile chaud (rgb 48 24 6 à 28 %) est déjà appliqué dans les fichiers.
  background: "/hero/portimao-bg.webp",
  foreground: "/hero/portimao-fg.webp" as string | null,
  alt: "Vagues au coucher du soleil à Portimão",
  width: 1170, // taille réelle de la photo (px)
  height: 780,
  focusY: 0.5, // cadrage vertical (0 = haut, 1 = bas), comme object-position
  waveLine: 0.438, // hauteur de la ligne de côte dans la photo (0 → 1)
  sink: 0.07, // part d'UNE ligne de titre cachée derrière la côte (× taille de police)
};
const OBJECT_POSITION = `50% ${HERO_IMAGES.focusY * 100}%`;


// ─── Timeline (en fraction du scroll de la section, 0 → 1) ───────
// Ajuste ces repères pour changer le rythme.
const T = {
  // La photo (et le titre posé dessus) monte d'un bloc, puis son bas se fond
  // vers le noir — comme sur la vidéo de référence.
  photoRise: { at: [0, 0.5], y: ["0svh", "-210svh"] }, // -210svh : photo + dégradé (zoomés) entièrement sortis
  photoZoom: [0, 0.5] as const, // léger zoom pendant la montée
  zoomTo: 1.1,
  cardsStart: 0.24, // les cartes montent du bas pendant que la photo s'en va
  cardStagger: 0.08, // décalage entre deux cartes (gauche → droite)
  cardDuration: 0.3, // durée d'entrée d'une carte
};

// Les 4 projets mis en avant (featured: true dans data/projects.ts)
const featured = projects.filter((p) => p.featured).slice(0, 4);

// Couleur d'arrivée du fondu (noir)
const DARK = "#07090D"; // = token abyss
// Voile posé sur la photo (lisibilité du titre) : même valeur partout

export default function SurfHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const titleTop = useWaveAnchoredTop(frameRef, titleRef);

  // 0 quand le haut de la section touche le haut de l'écran,
  // 1 quand le bas de la section touche le bas de l'écran.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const bottomColor = useBottomColor(frameRef);

  // ── Photo (fond + calque) : monte et zoome ensemble
  const photoY = useTransform(scrollYProgress, T.photoRise.at, T.photoRise.y);
  // une fois la photo sortie de l'écran, on la masque (plus rien à dessiner)
  const photoVisibility = useTransform(scrollYProgress, (p) =>
    p > T.photoRise.at[1] + 0.02 ? "hidden" : "visible",
  );
  const photoScale = useTransform(
    scrollYProgress,
    [...T.photoZoom],
    [1, T.zoomTo],
  );

  return (
    <section
      ref={sectionRef}
      id="top"
      aria-label="Présentation"
      className="relative h-[320vh] bg-abyss"
    >
      <div ref={frameRef} className="sticky top-0 h-svh w-full overflow-hidden">
        {/* 2. Photo de surf plein écran (monte + zoome) */}
        <motion.div
          style={{ y: photoY, scale: photoScale, visibility: photoVisibility }}
          className="absolute inset-x-0 top-0 z-[2] h-svh origin-top will-change-transform"
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- export statique, images non optimisées */}
          <img
            src={asset(HERO_IMAGES.background)}
            alt={HERO_IMAGES.alt}
            className="h-full w-full object-cover"
            style={{ objectPosition: OBJECT_POSITION }}
            fetchPriority="high"
            decoding="async"
          />
        </motion.div>

        {/* 3. Titre blanc, placé ENTRE la photo et le calque détouré.
               Il monte avec la photo (même mouvement) : il reste calé sur la côte. */}
        <motion.div
          style={{ y: photoY, scale: photoScale, visibility: photoVisibility }}
          className="pointer-events-none absolute inset-x-0 top-0 z-[3] h-svh origin-top will-change-transform"
        >
          <motion.h1
            ref={titleRef}
            style={{ top: titleTop ?? "34%" }}
            className="absolute inset-x-0 z-[3] text-center font-display font-black leading-[0.82] tracking-[-0.045em] text-white text-[22vw] sm:top-[38%] sm:text-[11.5vw]"
          >
            <span className="block sm:inline">Arthur</span>{" "}
            <span className="block sm:inline">Goubill</span>
          </motion.h1>
        </motion.div>

        {/* 4. Calque détouré au premier plan (passe devant le titre) + fondu de couleur.
               Il monte avec la photo : la vague recouvre le nom, puis le bas de la photo
               se prolonge par un dégradé (couleur du bas de la photo → noir). */}
        <motion.div
          aria-hidden
          style={{ y: photoY, scale: photoScale, visibility: photoVisibility }}
          className="pointer-events-none absolute inset-x-0 top-0 z-[4] origin-top will-change-transform"
        >
          <div className="relative h-svh">
            {HERO_IMAGES.foreground && (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element -- export statique */}
                <img
                  src={asset(HERO_IMAGES.foreground)}
                  alt=""
                  className="h-full w-full object-cover"
                  style={{ objectPosition: OBJECT_POSITION }}
                  fetchPriority="high"
                  decoding="async"
                />
              </>
            )}
            {/* bas de la photo adouci vers sa propre couleur → pas de ligne nette */}
            <div
              className="absolute inset-x-0 bottom-0 h-[14%]"
              style={{
                background: `linear-gradient(to bottom, transparent, ${bottomColor})`,
              }}
            />
          </div>
          {/* Prolongement du bas de la photo vers le foncé */}
          <div
            className="-mt-px h-[85svh]"
            style={{
              background: `linear-gradient(to bottom, ${bottomColor} 0%, ${bottomColor} 8%, ${DARK} 100%)`,
            }}
          />
        </motion.div>

        {/* 5. Les 4 cartes projets, bien réparties (2 × 2 sur téléphone) */}
        <div className="absolute inset-0 z-[5] flex items-center px-6 sm:px-[6vw]">
          <ul className="mx-auto grid w-full max-w-[1400px] grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4 sm:gap-x-[3vw]">
            {featured.map((project, i) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={i}
                progress={scrollYProgress}
              />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

// ─── Couleur du bas de la photo visible à l'écran ──────────────
// Lit les pixels de la dernière bande visible de la photo (selon le cadrage
// object-cover de l'écran : sable sur téléphone, mer/rivage sur PC) et
// renvoie leur moyenne (le voile est déjà dans l'image).
// Recalculé seulement quand le cadrage change vraiment : la barre d'adresse
// des téléphones qui apparaît / disparaît ne relance pas le calcul.
function useBottomColor(frameRef: React.RefObject<HTMLDivElement | null>) {
  const [color, setColor] = useState(DARK);
  useLayoutEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const img = new Image();
    let ctx: CanvasRenderingContext2D | null = null;
    let lastW = 0;
    let lastH = 0;
    const update = () => {
      if (!ctx || !img.naturalWidth) return;
      const { clientWidth: w, clientHeight: h } = frame;
      if (w === lastW && Math.abs(h - lastH) < lastH * 0.12) return;
      lastW = w;
      lastH = h;
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      const scale = Math.max(w / iw, h / ih);
      const offX = (iw * scale - w) / 2;
      const offY = (ih * scale - h) * HERO_IMAGES.focusY;
      // bande des 4 % du bas de la zone visible, en coordonnées de l'image
      const x0 = Math.floor(offX / scale);
      const x1 = Math.ceil((offX + w) / scale);
      const yBottom = Math.min(ih, (offY + h) / scale);
      const y0 = Math.max(0, Math.floor(yBottom - ih * 0.04));
      const data = ctx.getImageData(
        x0,
        y0,
        Math.max(1, x1 - x0),
        Math.max(1, Math.floor(yBottom) - y0),
      ).data;
      let r = 0,
        g = 0,
        b = 0,
        n = 0;
      for (let i = 0; i < data.length; i += 4) {
        r += data[i];
        g += data[i + 1];
        b += data[i + 2];
        n++;
      }
      setColor(`rgb(${Math.round(r / n)} ${Math.round(g / n)} ${Math.round(b / n)})`);
    };
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      ctx = canvas.getContext("2d", { willReadFrequently: true });
      ctx?.drawImage(img, 0, 0);
      update();
    };
    img.decoding = "async";
    img.src = asset(HERO_IMAGES.background);
    const ro = new ResizeObserver(update);
    ro.observe(frame);
    return () => ro.disconnect();
  }, [frameRef]);
  return color;
}

// ─── Place le titre sur la crête de la vague ────────────────────
// Calcule où tombe la ligne de vague de la photo à l'écran (même calcul
// que object-cover + object-position) et pose le bas du titre dessus.
function useWaveAnchoredTop(
  frameRef: React.RefObject<HTMLDivElement | null>,
  titleRef: React.RefObject<HTMLHeadingElement | null>,
) {
  const [top, setTop] = useState<number | null>(null);
  useLayoutEffect(() => {
    const frame = frameRef.current;
    const title = titleRef.current;
    if (!frame || !title) return;
    const update = () => {
      const { clientWidth: w, clientHeight: h } = frame;
      const { width: iw, height: ih, focusY, waveLine, sink } = HERO_IMAGES;
      const scale = Math.max(w / iw, h / ih);
      const offsetY = (ih * scale - h) * focusY;
      const waveY = ih * waveLine * scale - offsetY;
      const th = title.offsetHeight;
      const fontSize = parseFloat(getComputedStyle(title).fontSize);
      setTop(waveY - th + fontSize * sink);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(frame);
    ro.observe(title);
    return () => ro.disconnect();
  }, [frameRef, titleRef]);
  return top;
}

// ─── Carte projet ───────────────────────────────────────────────
type CardProps = {
  project: Project;
  index: number;
  progress: MotionValue<number>;
};

function ProjectCard({ project, index, progress }: CardProps) {
  // Fenêtre de scroll propre à la carte : elles arrivent l'une après l'autre.
  const start = T.cardsStart + index * T.cardStagger;
  const end = start + T.cardDuration;

  // Comme sur la référence : la carte monte du bas, apparaît et s'éclaircit.
  const opacity = useTransform(
    progress,
    [start, start + T.cardDuration * 0.6],
    [0, 1],
  );
  const y = useTransform(progress, [start, end], ["45svh", "0svh"]);
  // s'éclaircit en arrivant : calque noir dont l'opacité baisse (moins coûteux qu'un filtre)
  const shade = useTransform(progress, [start, end], [0.65, 0]);

  // Petit décalage alterné haut/bas, comme les cartes de la référence
  const offsetTop = index % 2 === 0 ? "0svh" : "5svh";

  const content = (
    <>
      {project.image ? (
        // eslint-disable-next-line @next/next/no-img-element -- export statique
        <img
          src={asset(project.image)}
          alt=""
          loading="lazy"
          decoding="async"
          style={{ objectPosition: project.imagePosition ?? "center" }}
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
        <p className="font-display text-[clamp(1rem,1.6vw,1.6rem)] font-bold leading-tight text-white">
          {project.title}
        </p>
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
        y,
        marginTop: offsetTop,
      }}
      className="mx-auto w-full max-w-[200px] will-change-transform sm:max-w-[320px]"
    >
      {/* Renvoie vers la fiche du projet dans la section « Projets » */}
      <a
        href={`#projet-${project.slug}`}
        aria-label={`${project.title} : voir le projet`}
        className="group relative block aspect-[3/4] overflow-hidden rounded-[8px]"
      >
        {content}
        <motion.span
          aria-hidden
          style={{ opacity: shade }}
          className="pointer-events-none absolute inset-0 bg-black"
        />
      </a>
    </motion.li>
  );
}
