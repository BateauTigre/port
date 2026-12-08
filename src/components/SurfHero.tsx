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
 * Chorégraphie (d'après la vidéo de référence) : la photo monte d'un bloc avec
 * le nom posé derrière la ligne de côte, avec un léger zoom ; son bas se prolonge
 * par un dégradé (couleur du bas de la photo → anthracite) ; les cartes montent
 * du bas en s'éclaircissant, puis le nom ton sur ton apparaît.
 *
 * Calques (du fond vers l'avant) :
 *   0. fond anthracite #23252D (couleur de la section)
 *   1. "ARTHUR GOUBILL" ton sur ton #181A20 (apparaît après le fondu)
 *   2. photo de surf plein écran          ← public/hero/surf-bg.*
 *   3. titre blanc "Arthur Goubill"
 *   4. calque détouré surfeur / vague     ← public/hero/surf-fg.png
 *   5. rangée de cartes projets
 */

import { useLayoutEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { projects, type Project } from "@/data/projects";

// ─── Images du Hero ─────────────────────────────────────────────
// Fichiers dans /public/hero/ :
// - background : la photo complète
// - foreground : la même photo, MÊME taille, où le ciel est transparent
//                (vagues + plage + surfeur gardés) → le nom passe derrière la vague.
//                Mets `null` si tu n'as pas de calque.
// Si tu changes de photo, mets à jour width/height et les repères ci-dessous.
const HERO_IMAGES = {
  background: "/hero/surf-bg.webp",
  foreground: "/hero/surf-fg.webp" as string | null,
  alt: "Vagues au coucher du soleil à Portimão",
  width: 1170, // taille réelle de la photo (px)
  height: 780,
  focusY: 0.5, // cadrage vertical (0 = haut, 1 = bas), comme object-position
  waveLine: 0.438, // hauteur de la ligne de côte dans la photo (0 → 1)
  sink: 0.07, // part d'UNE ligne de titre cachée derrière la côte (× taille de police)
};
const OBJECT_POSITION = `50% ${HERO_IMAGES.focusY * 100}%`;

// Préfixe "/port" en production (GitHub Pages), vide en local.
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const asset = (path: string) => `${BASE}${path}`;

// ─── Timeline (en fraction du scroll de la section, 0 → 1) ───────
// Ajuste ces repères pour changer le rythme.
const T = {
  // La photo (et le titre posé dessus) monte d'un bloc, puis son bas se fond
  // vers l'anthracite — comme sur la vidéo de référence.
  photoRise: { at: [0, 0.46], y: ["0svh", "-190svh"] },
  photoZoom: [0, 0.46] as const, // léger zoom pendant la montée
  zoomTo: 1.1,
  ghostIn: [0.4, 0.52] as const, // "ARTHUR GOUBILL" sombre apparaît
  cardsStart: 0.24, // les cartes montent du bas pendant que la photo s'en va
  cardStagger: 0.04, // décalage entre deux cartes (gauche → droite)
  cardDuration: 0.18, // durée d'entrée d'une carte
  rowPan: [0.75, 1] as const, // la rangée glisse pour montrer les dernières cartes
};

// Couleur d'arrivée du fondu (anthracite)
const DARK = "#23252D";
// Voile posé sur la photo (lisibilité du titre) : même valeur partout
const TINT = { rgb: [48, 24, 6], alpha: 0.28 };
const TINT_CSS = `rgb(${TINT.rgb.join(" ")} / ${TINT.alpha})`;

export default function SurfHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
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
  const photoScale = useTransform(
    scrollYProgress,
    [...T.photoZoom],
    [1, T.zoomTo],
  );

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

  const rowX = useTransform<number, number>(
    [scrollYProgress, overflow],
    ([p, o]) => {
      const [a, b] = T.rowPan;
      const t = Math.min(1, Math.max(0, (p - a) / (b - a)));
      return -t * o;
    },
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Présentation"
      className="relative h-[480vh] bg-[#23252D]"
    >
      <div ref={frameRef} className="sticky top-0 h-svh w-full overflow-hidden">
        {/* 1. Nom ton sur ton (derrière la photo, visible une fois qu'elle a disparu) */}
        <motion.p
          aria-hidden
          style={{ opacity: ghostOpacity, y: ghostY }}
          className="pointer-events-none absolute inset-x-0 bottom-[-0.14em] z-[1] select-none text-center font-display text-[10.8vw] font-black uppercase leading-none tracking-[-0.03em] whitespace-nowrap text-[#181A20]"
        >
          Arthur Goubill
        </motion.p>

        {/* 2. Photo de surf plein écran (monte + zoome) */}
        <motion.div
          style={{ y: photoY, scale: photoScale }}
          className="absolute inset-x-0 top-0 z-[2] h-svh origin-top"
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- export statique, images non optimisées */}
          <img
            src={asset(HERO_IMAGES.background)}
            alt={HERO_IMAGES.alt}
            className="h-full w-full object-cover"
            style={{ objectPosition: OBJECT_POSITION }}
            fetchPriority="high"
          />
          {/* voile léger pour que le titre blanc reste lisible sur le ciel clair */}
          <div className="absolute inset-0" style={{ background: TINT_CSS }} />
        </motion.div>

        {/* 3. Titre blanc, placé ENTRE la photo et le calque détouré.
               Il monte avec la photo (même mouvement) : il reste calé sur la côte. */}
        <motion.div
          style={{ y: photoY, scale: photoScale }}
          className="pointer-events-none absolute inset-x-0 top-0 z-[3] h-svh origin-top"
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
               se prolonge par un dégradé (couleur du bas de la photo → anthracite). */}
        <motion.div
          aria-hidden
          style={{ y: photoY, scale: photoScale }}
          className="pointer-events-none absolute inset-x-0 top-0 z-[4] origin-top"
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
                />
                {/* même voile que le fond, limité aux zones opaques du calque */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: TINT_CSS,
                    maskImage: `url(${asset(HERO_IMAGES.foreground)})`,
                    maskSize: "cover",
                    maskPosition: OBJECT_POSITION,
                    maskRepeat: "no-repeat",
                  }}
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

// ─── Couleur du bas de la photo visible à l'écran ──────────────
// Lit les pixels de la dernière bande visible de la photo (selon le cadrage
// object-cover de l'écran : sable sur téléphone, mer/rivage sur PC) et
// renvoie leur moyenne, voile compris. Recalculé au redimensionnement.
function useBottomColor(frameRef: React.RefObject<HTMLDivElement | null>) {
  const [color, setColor] = useState(DARK);
  useLayoutEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const img = new Image();
    let ctx: CanvasRenderingContext2D | null = null;
    const update = () => {
      if (!ctx || !img.naturalWidth) return;
      const { clientWidth: w, clientHeight: h } = frame;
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
      const mix = (c: number, t: number) =>
        Math.round((c / n) * (1 - TINT.alpha) + t * TINT.alpha);
      setColor(
        `rgb(${mix(r, TINT.rgb[0])} ${mix(g, TINT.rgb[1])} ${mix(b, TINT.rgb[2])})`,
      );
    };
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      ctx = canvas.getContext("2d", { willReadFrequently: true });
      ctx?.drawImage(img, 0, 0);
      update();
    };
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
  total: number;
  progress: MotionValue<number>;
};

function ProjectCard({ project, index, total, progress }: CardProps) {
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
  const filter = useTransform(
    progress,
    [start, end],
    ["brightness(0.35)", "brightness(1)"],
  );

  // Les cartes de gauche sont plus grandes, celles de droite plus petites
  // et un peu plus basses (effet de perspective).
  const t = total > 1 ? index / (total - 1) : 0;
  const size = 1 - t * 0.32; // 100 % → 68 %
  // + petit décalage alterné haut/bas, comme les cartes de la référence
  const offsetTop = `${t * 7 + (index % 2 === 0 ? 2.5 : 0)}svh`;

  const content = (
    <>
      {project.image ? (
        // eslint-disable-next-line @next/next/no-img-element -- export statique
        <img
          src={asset(project.image)}
          alt=""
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
        y,
        filter,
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
        <div className="group relative aspect-[3/4] overflow-hidden rounded-sm">
          {content}
        </div>
      )}
    </motion.li>
  );
}
