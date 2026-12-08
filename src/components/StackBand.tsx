"use client";

/**
 * Bandeau de la stack qui défile, accélère et penche avec la vitesse du scroll
 * (« Bandeau à la vitesse », site de Gabriel). Décoratif : la stack est aussi
 * listée en texte dans la section Parcours.
 */

import { useEffect, useRef } from "react";
import { stackBand } from "@/data/site";
import { clamp, lerp, usePrefersReducedMotion } from "@/lib/motion";

function Star() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="mx-[0.45em] inline-block h-[0.5em] w-[0.5em] fill-gold align-middle">
      <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0z" />
    </svg>
  );
}

export default function StackBand() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track || reduced) return;

    let x = 0;
    let v = 0;
    let lastY = window.scrollY;
    let lastT = performance.now();
    let raf = 0;
    let visible = false;
    // largeur d'une copie du texte, mesurée hors de la boucle d'animation
    let half = track.scrollWidth / 2;
    const ro = new ResizeObserver(() => {
      half = track.scrollWidth / 2;
    });
    ro.observe(track);

    const tick = (t: number) => {
      const dt = Math.min(0.05, (t - lastT) / 1000);
      lastT = t;
      const y = window.scrollY;
      v = lerp(v, y - lastY, 0.15);
      lastY = y;
      x -= (40 + Math.abs(v) * 30) * dt * 1.6;
      if (half > 0 && x < -half) x += half;
      track.style.transform = `translate3d(${x.toFixed(1)}px,0,0) skewX(${clamp(-v * 0.35, -12, 12).toFixed(2)}deg)`;
      raf = visible ? requestAnimationFrame(tick) : 0;
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) {
        lastT = performance.now();
        lastY = window.scrollY;
        raf = requestAnimationFrame(tick);
      }
    });
    io.observe(wrap);
    return () => {
      io.disconnect();
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  const row = (
    <span className="flex shrink-0 items-center">
      {stackBand.map((s) => (
        <span key={s} className="flex items-center">
          {s}
          <Star />
        </span>
      ))}
    </span>
  );

  return (
    <div ref={wrapRef} aria-hidden className="overflow-hidden py-10">
      <div className="-rotate-2 border-y border-line bg-deep py-5">
        <div
          ref={trackRef}
          className="flex w-max whitespace-nowrap font-display text-[clamp(34px,5.5vw,76px)] font-extrabold uppercase leading-none tracking-[-0.03em] text-foam will-change-transform"
        >
          {row}
          {row}
        </div>
      </div>
    </div>
  );
}
