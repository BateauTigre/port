"use client";

/**
 * Paragraphe qui s'allume mot par mot au défilement
 * (« Mots qui s'allument au défilement », site de Gabriel).
 */

import { useEffect, useRef } from "react";
import { clamp, usePrefersReducedMotion } from "@/lib/motion";

export default function ScrubWords({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const p = ref.current;
    if (!p) return;
    const words = [...p.querySelectorAll<HTMLSpanElement>("[data-w]")];
    if (reduced) {
      words.forEach((w) => (w.style.opacity = "1"));
      return;
    }
    // Position de chaque mot dans le paragraphe : mesurée une fois (et au
    // redimensionnement). Au scroll, une seule lecture : le haut du paragraphe.
    let offsets: number[] = [];
    const last: string[] = [];
    let raf = 0;
    let visible = false;
    const measure = () => {
      offsets = words.map((w) => w.offsetTop);
    };
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const top = p.getBoundingClientRect().top;
      words.forEach((w, i) => {
        // 0 quand le mot est en bas de l'écran, 1 quand il arrive vers le tiers haut
        const k = clamp((vh * 0.85 - (top + offsets[i])) / (vh * 0.4));
        const o = (0.16 + 0.84 * k).toFixed(2);
        if (o !== last[i]) {
          last[i] = o;
          w.style.opacity = o;
        }
      });
    };
    const onScroll = () => {
      if (visible && !raf) raf = requestAnimationFrame(update);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      onScroll();
    });
    const ro = new ResizeObserver(() => {
      measure();
      onScroll();
    });
    measure();
    update();
    io.observe(p);
    ro.observe(p);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [reduced]);

  return (
    <p
      ref={ref}
      className="relative text-[clamp(26px,3.4vw,46px)] font-medium leading-[1.15] tracking-[-0.03em] text-foam"
    >
      {text.split(" ").map((word, i) => (
        <span key={i} data-w>
          {word}{" "}
        </span>
      ))}
    </p>
  );
}
