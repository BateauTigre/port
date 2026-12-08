"use client";

/**
 * Navigation en pilule avec surbrillance qui glisse (animation reprise du site
 * de Gabriel). La surbrillance suit le lien survolé, sinon la section en cours.
 *
 * Pour que les couleurs ne se décalent jamais, la surbrillance n'est pas un
 * simple fond : c'est une 2e copie des liens (texte foncé sur or), découpée
 * (clip-path) à la position du lien visé. Texte clair dessous, texte foncé
 * dessus : pendant le glissement, chaque lettre a toujours la bonne couleur.
 */

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { nav } from "@/data/site";

export default function Nav() {
  const listRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [clip, setClip] = useState<{ left: number; right: number } | null>(null);

  // Section en cours : la dernière dont le haut a passé le tiers de l'écran
  // (et dont le bas n'est pas encore passé). Rien dans le Hero.
  // Les positions des sections sont mesurées une fois (et quand la page change
  // de taille), le scroll ne fait que comparer des nombres.
  useEffect(() => {
    let spans: { id: string; top: number; bottom: number }[] = [];
    let raf = 0;
    const measure = () => {
      spans = nav.flatMap((n) => {
        const el = document.getElementById(n.id);
        if (!el) return [];
        const r = el.getBoundingClientRect();
        return [{ id: n.id, top: r.top + window.scrollY, bottom: r.bottom + window.scrollY }];
      });
    };
    const update = () => {
      raf = 0;
      const line = window.scrollY + window.innerHeight * 0.35;
      const current = spans.find((s) => s.top <= line && s.bottom > line);
      setActive(current ? current.id : null);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const ro = new ResizeObserver(() => {
      measure();
      onScroll();
    });
    ro.observe(document.body);
    measure();
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const target = hovered ?? active;

  const place = useCallback(() => {
    const list = listRef.current;
    if (!list || !target) {
      setClip(null);
      return;
    }
    const link = list.querySelector<HTMLAnchorElement>(`a[data-id="${target}"]`);
    if (!link) return;
    setClip({
      left: link.offsetLeft,
      right: list.offsetWidth - (link.offsetLeft + link.offsetWidth),
    });
  }, [target]);

  useLayoutEffect(() => {
    place();
    // recalcule quand la largeur des liens change (police chargée, zoom…)
    const ro = new ResizeObserver(place);
    if (listRef.current) ro.observe(listRef.current);
    document.fonts?.ready.then(place);
    return () => ro.disconnect();
  }, [place]);

  const linkClass =
    "flex h-10 min-w-11 items-center justify-center rounded-full px-3.5 text-[15px] font-medium sm:px-4";

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-3 sm:top-5">
      <nav
        aria-label="Navigation principale"
        className="pointer-events-auto flex items-center gap-1 rounded-full border border-line bg-deep/95 p-1.5 shadow-[0_8px_24px_rgb(0_0_0/0.35)]"
      >
        <a
          href="#top"
          className="hidden h-10 items-center rounded-full px-4 text-[15px] font-bold tracking-[-0.02em] text-foam sm:flex"
        >
          Arthur Goubill
        </a>
        <div
          ref={listRef}
          className="relative flex items-center"
          onPointerLeave={() => setHovered(null)}
        >
          {nav.map((n) => (
            <a
              key={n.id}
              data-id={n.id}
              href={`#${n.id}`}
              aria-current={active === n.id ? "location" : undefined}
              onPointerEnter={() => setHovered(n.id)}
              onFocus={() => setHovered(n.id)}
              onBlur={() => setHovered(null)}
              className={`${linkClass} text-foam/85 transition-colors duration-200 hover:text-foam`}
            >
              {n.label}
            </a>
          ))}

          {/* Calque or + texte foncé, découpé à la place du lien visé */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 flex items-center rounded-full bg-gold transition-[clip-path,opacity] duration-500 ease-[var(--ease-out-soft)] motion-reduce:transition-none"
            style={{
              clipPath: clip
                ? `inset(0 ${clip.right}px 0 ${clip.left}px round 999px)`
                : "inset(0 50% 0 50% round 999px)",
              opacity: clip ? 1 : 0,
            }}
          >
            {nav.map((n) => (
              <span key={n.id} className={`${linkClass} text-gold-ink`}>
                {n.label}
              </span>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}
