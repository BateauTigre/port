"use client";

/**
 * Liste des projets. Sur ordinateur, un aperçu de l'image suit la souris et
 * penche selon sa vitesse (« Liste avec aperçu », site de Gabriel).
 * Sur téléphone (pas de survol), l'image est affichée dans la ligne.
 */

import { useEffect, useRef, useState } from "react";
import { projects, statusLabel, type Project } from "@/data/projects";
import { asset } from "@/lib/asset";
import { clamp, lerp, useFinePointer, usePrefersReducedMotion } from "@/lib/motion";

function ExternalIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden className="h-3.5 w-3.5 shrink-0 fill-none stroke-current" strokeWidth={1.6}>
      <path d="M5 11 11 5M6 5h5v5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ProjectImage({
  project,
  className,
  eager = false,
}: {
  project: Project;
  className: string;
  eager?: boolean;
}) {
  return project.image ? (
    // eslint-disable-next-line @next/next/no-img-element -- export statique
    <img
      src={asset(project.image)}
      alt=""
      loading={eager ? "eager" : "lazy"}
      style={{ objectPosition: project.imagePosition ?? "center" }}
      className={`object-cover ${className}`}
    />
  ) : (
    <div className={className} style={{ background: project.tint }} />
  );
}

export default function Projects() {
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();
  const previewOn = fine && !reduced;

  const [hovered, setHovered] = useState<string | null>(null);
  const boxRef = useRef<HTMLDivElement>(null);

  // L'aperçu suit la souris avec un peu de retard et penche selon la vitesse.
  // Le projet affiché est celui sous la souris, recalculé à chaque image :
  // l'aperçu disparaît aussi quand on quitte la liste en faisant défiler.
  useEffect(() => {
    if (!previewOn) return;
    const box = boxRef.current;
    if (!box) return;
    let tx = -1000;
    let ty = -1000;
    let current: string | null = null;
    let x = tx;
    let y = ty;
    let v = 0;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };
    const tick = () => {
      const under = document.elementFromPoint(tx, ty)?.closest<HTMLElement>("[data-project]");
      const slug = under?.dataset.project ?? null;
      if (slug !== current) {
        current = slug;
        setHovered(slug);
      }
      const ox = x;
      x = lerp(x, tx, 0.15);
      y = lerp(y, ty, 0.15);
      v = lerp(v, x - ox, 0.2);
      box.style.transform = `translate(${x + 24}px, ${y - 110}px) rotate(${clamp(v * 0.5, -10, 10)}deg)`;
      raf = requestAnimationFrame(tick);
    };
    const onOut = (e: PointerEvent) => {
      if (!e.relatedTarget) {
        tx = -1000;
        ty = -1000;
      }
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerout", onOut);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerout", onOut);
      cancelAnimationFrame(raf);
    };
  }, [previewOn]);

  return (
    <section
      id="projets"
      aria-labelledby="t-projets"
      className="mx-auto max-w-[1400px] px-6 py-28 sm:px-[6vw] lg:py-40"
    >
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2
          id="t-projets"
          className="font-display text-[clamp(48px,8vw,120px)] font-extrabold leading-[0.9] tracking-[-0.05em] text-foam"
        >
          Projets
        </h2>
        <p className="max-w-[38ch] text-sand">
          Des projets perso et un projet de promo, du plus abouti au plus mystérieux.
        </p>
      </div>

      <ul className="mt-16 border-t border-line">
        {projects.map((p) => (
          <li
            key={p.slug}
            id={`projet-${p.slug}`}
            data-project={p.slug}
            className="group scroll-mt-28 border-b border-line py-8 lg:py-10"
          >
            {!previewOn && (
              <div className="mb-6 overflow-hidden rounded-[4px]">
                <ProjectImage project={p} className="aspect-[16/9] w-full" />
              </div>
            )}

            <div className="grid gap-5 transition-transform duration-500 ease-[var(--ease-out-soft)] motion-reduce:transition-none lg:grid-cols-12 lg:gap-8 lg:group-hover:translate-x-3">
              <div className="lg:col-span-4">
                <h3 className="font-display text-[clamp(28px,3.2vw,44px)] font-bold leading-none tracking-[-0.04em] text-foam transition-colors duration-300 group-hover:text-gold">
                  {p.title}
                </h3>
                {p.status && (
                  <span className="mt-3 inline-block rounded-full border border-gold/60 px-3 py-1 text-[13px] font-medium text-gold">
                    {statusLabel[p.status]}
                  </span>
                )}
              </div>

              <div className="lg:col-span-5">
                <p className="max-w-[56ch] text-foam/85">{p.description}</p>
                {p.stack.length > 0 && (
                  <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
                    {p.stack.map((s) => (
                      <li key={s} className="rounded-full border border-line px-3 py-1 text-[13px] font-medium text-sand">
                        {s}
                      </li>
                    ))}
                  </ul>
                )}
                {p.note && <p className="mt-3 text-[14px] text-sand">{p.note}</p>}
              </div>

              <div className="flex flex-wrap content-start gap-x-6 gap-y-2 lg:col-span-3 lg:flex-col lg:items-end">
                {p.links.length === 0 && <p className="text-[14px] text-sand">Pas encore de lien public.</p>}
                {p.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex min-h-11 items-center gap-2 text-[16px] font-semibold text-foam"
                  >
                    <span className="roll">
                      <span>{l.label}</span>
                    </span>
                    <ExternalIcon />
                    <span className="sr-only">(nouvel onglet)</span>
                  </a>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ul>

      {/* Aperçu flottant (ordinateur seulement) */}
      {previewOn && (
        <div
          ref={boxRef}
          aria-hidden
          className="pointer-events-none fixed left-0 top-0 z-40 w-[260px] overflow-hidden rounded-[4px] transition-opacity duration-300"
          style={{ opacity: hovered ? 1 : 0 }}
        >
          {projects.map((p) => (
            <div key={p.slug} className={hovered === p.slug ? "block" : "hidden"}>
              <ProjectImage project={p} className="aspect-[4/3] w-full" eager />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
