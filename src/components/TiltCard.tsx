"use client";

/**
 * Aperçu du CV qui s'incline vers la souris avec un reflet
 * (« Inclinaison 3D et reflet », site de Gabriel). Désactivé au doigt et
 * quand le système demande moins d'animations.
 */

import { useRef } from "react";
import { cv } from "@/data/site";
import { asset } from "@/lib/asset";
import { useFinePointer, usePrefersReducedMotion } from "@/lib/motion";

export default function TiltCard() {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const glareRef = useRef<HTMLSpanElement>(null);
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();
  const on = fine && !reduced;

  const move = (e: React.PointerEvent) => {
    const card = cardRef.current;
    const glare = glareRef.current;
    if (!on || !card || !glare) return;
    const r = card.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width;
    const ny = (e.clientY - r.top) / r.height;
    card.style.transform = `rotateX(${(ny - 0.5) * -14}deg) rotateY(${(nx - 0.5) * 16}deg) scale(1.03)`;
    glare.style.opacity = "1";
    glare.style.background = `radial-gradient(circle at ${nx * 100}% ${ny * 100}%, rgba(255,255,255,.45), transparent 55%)`;
  };
  const leave = () => {
    if (cardRef.current) cardRef.current.style.transform = "";
    if (glareRef.current) glareRef.current.style.opacity = "0";
  };

  return (
    <div style={{ perspective: "900px" }} className="mx-auto w-full max-w-[340px]">
      <a
        ref={cardRef}
        href={asset(cv.files[0].href)}
        target="_blank"
        rel="noreferrer"
        onPointerMove={move}
        onPointerLeave={leave}
        className="relative block overflow-hidden rounded-[4px] border border-line bg-abyss transition-transform duration-300 ease-[var(--ease-out-soft)] will-change-transform"
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- export statique */}
        <img
          src={asset(cv.preview)}
          alt={cv.previewAlt}
          width={960}
          height={1358}
          loading="lazy"
          className="block h-auto w-full"
        />
        <span
          ref={glareRef}
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 mix-blend-overlay transition-opacity duration-300"
        />
        <span className="sr-only">Ouvrir le CV en PDF (nouvel onglet)</span>
      </a>
    </div>
  );
}
