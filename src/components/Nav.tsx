"use client";

/**
 * Navigation en pilule avec surbrillance qui glisse (animation reprise du site
 * de Gabriel). La surbrillance suit le lien survolé, sinon la section en cours.
 */

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { nav } from "@/data/site";

export default function Nav() {
  const listRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [hl, setHl] = useState<{ x: number; w: number } | null>(null);

  // Section en cours : celle qui passe au milieu de l'écran
  useEffect(() => {
    const sections = nav
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => el !== null);
    const visible = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) visible.add(e.target.id);
          else visible.delete(e.target.id);
        });
        // garde la dernière section visible dans l'ordre de la page
        const current = [...nav].reverse().find((n) => visible.has(n.id));
        setActive(current ? current.id : null);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const target = hovered ?? active;

  const place = useCallback(() => {
    const list = listRef.current;
    if (!list || !target) {
      setHl(null);
      return;
    }
    const link = list.querySelector<HTMLAnchorElement>(`a[data-id="${target}"]`);
    if (!link) return;
    setHl({ x: link.offsetLeft, w: link.offsetWidth });
  }, [target]);

  useLayoutEffect(() => {
    place();
    // recalcule aussi quand la largeur des liens change (police chargée, zoom…)
    const ro = new ResizeObserver(place);
    if (listRef.current) ro.observe(listRef.current);
    document.fonts?.ready.then(place);
    return () => ro.disconnect();
  }, [place]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-3 sm:top-5">
      <nav
        aria-label="Navigation principale"
        className="pointer-events-auto flex items-center gap-1 rounded-full border border-line bg-deep/85 p-1.5 backdrop-blur-md"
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
          <span
            aria-hidden
            className="absolute inset-y-0 left-0 rounded-full bg-gold transition-[transform,width,opacity] duration-500 ease-[var(--ease-out-soft)] motion-reduce:transition-none"
            style={{
              width: hl?.w ?? 0,
              transform: `translateX(${hl?.x ?? 0}px)`,
              opacity: hl ? 1 : 0,
            }}
          />
          {nav.map((n) => {
            const lit = target === n.id;
            return (
              <a
                key={n.id}
                data-id={n.id}
                href={`#${n.id}`}
                aria-current={active === n.id ? "location" : undefined}
                onPointerEnter={() => setHovered(n.id)}
                onFocus={() => setHovered(n.id)}
                onBlur={() => setHovered(null)}
                className={`relative flex h-10 min-w-11 items-center justify-center rounded-full px-3.5 text-[15px] font-medium transition-colors duration-300 sm:px-4 ${
                  lit ? "text-gold-ink" : "text-foam/80 hover:text-foam"
                }`}
              >
                {n.label}
              </a>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
