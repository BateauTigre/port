"use client";

/**
 * Parcours (formation + expériences), compétences et CV.
 * L'aperçu du CV s'incline vers la souris avec un reflet
 * (« Inclinaison 3D et reflet », site de Gabriel).
 */

import { useRef } from "react";
import { cv, education, experience, skills } from "@/data/site";
import { asset } from "@/lib/asset";
import { useFinePointer, usePrefersReducedMotion } from "@/lib/motion";

type Step = { when: string; title: string; place: string; detail?: string };

function Timeline({ title, steps }: { title: string; steps: Step[] }) {
  return (
    <div>
      <h3 className="text-[20px] font-semibold text-foam">{title}</h3>
      <ol className="mt-6 border-l border-line">
        {steps.map((s) => (
          <li key={s.title} className="relative pb-9 pl-7 last:pb-0">
            <span aria-hidden className="absolute -left-[5px] top-2 h-[9px] w-[9px] rounded-full bg-gold" />
            <p className="text-[14px] font-medium text-sand">{s.when}</p>
            <p className="mt-1 text-[20px] font-semibold leading-tight text-foam">{s.title}</p>
            <p className="text-foam/80">{s.place}</p>
            {s.detail && <p className="mt-2 max-w-[52ch] text-[15px] text-sand">{s.detail}</p>}
          </li>
        ))}
      </ol>
    </div>
  );
}

function TiltCard() {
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

export default function Journey() {
  return (
    <section
      id="parcours"
      aria-labelledby="t-parcours"
      className="mx-auto max-w-[1400px] px-6 py-28 sm:px-[6vw] lg:py-40"
    >
      <h2
        id="t-parcours"
        className="font-display text-[clamp(48px,8vw,120px)] font-extrabold leading-[0.9] tracking-[-0.05em] text-foam"
      >
        Parcours
      </h2>

      <div className="mt-16 grid gap-16 lg:grid-cols-2 lg:gap-24">
        <Timeline title="Formation" steps={education} />
        <Timeline title="Expériences" steps={experience} />
      </div>

      <div className="mt-28 border-t border-line pt-14">
        <h3 className="text-[20px] font-semibold text-foam">Compétences</h3>
        <dl className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((g) => (
            <div key={g.name}>
              <dt className="text-[14px] font-medium text-sand">{g.name}</dt>
              <dd className="mt-3 flex flex-wrap gap-2">
                {g.items.map((i) => (
                  <span key={i} className="rounded-full border border-line px-3 py-1 text-[14px] font-medium text-foam">
                    {i}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div id="cv" className="mt-28 grid items-center gap-12 border-t border-line pt-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h3 className="font-display text-[clamp(36px,5vw,72px)] font-extrabold leading-[0.95] tracking-[-0.04em] text-foam">
            {cv.title}
          </h3>
          <p className="mt-4 max-w-[44ch] text-sand">{cv.lead}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {cv.files.map((f, i) => (
              <a
                key={f.href}
                href={asset(f.href)}
                download
                className={`flex min-h-12 items-center rounded-full px-6 text-[16px] font-semibold transition-colors duration-300 ${
                  i === 0
                    ? "bg-gold text-gold-ink hover:bg-foam"
                    : "border border-line text-foam hover:border-gold"
                }`}
              >
                {f.label}
              </a>
            ))}
          </div>
        </div>
        <div className="lg:col-span-6">
          <TiltCard />
        </div>
      </div>
    </section>
  );
}
