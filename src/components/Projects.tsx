/**
 * Composant serveur : aucun JavaScript envoyé au navigateur pour cette section.
 *
 * Projets, sur le « retour du soleil » : le fond repasse du noir au doré de la
 * photo du Hero, puis redescend vers le noir (dégradés en haut et en bas de section).
 * Sur téléphone et tablette, l'image du projet est affichée dans la ligne ;
 * sur ordinateur (souris), la liste reste en texte : media query CSS, pas de JS.
 */

import { projects, statusLabel, type Project } from "@/data/projects";
import { asset } from "@/lib/asset";

// Noir (abyss) → braise → or → doré clair, puis la même chose à l'envers en bas.
const SUNSET = `linear-gradient(to bottom,
  var(--color-abyss) 0,
  #2a1706 8vh,
  #8f5214 18vh,
  #e39a35 28vh,
  var(--color-sun) 36vh,
  var(--color-sun) calc(100% - 36vh),
  #e39a35 calc(100% - 28vh),
  #8f5214 calc(100% - 18vh),
  #2a1706 calc(100% - 8vh),
  var(--color-abyss) 100%)`;

function ExternalIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden className="h-3.5 w-3.5 shrink-0 fill-none stroke-current" strokeWidth={1.6}>
      <path d="M5 11 11 5M6 5h5v5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ProjectImage({ project }: { project: Project }) {
  return project.image ? (
    // eslint-disable-next-line @next/next/no-img-element -- export statique
    <img
      src={asset(project.image)}
      alt=""
      loading="lazy"
      decoding="async"
      style={{ objectPosition: project.imagePosition ?? "center" }}
      className="aspect-[16/9] w-full object-cover"
    />
  ) : (
    <div className="aspect-[16/9] w-full" style={{ background: project.tint }} />
  );
}

export default function Projects() {
  return (
    <section id="projets" aria-labelledby="t-projets" style={{ background: SUNSET }}>
      <div className="mx-auto max-w-[1400px] px-6 py-[40vh] text-gold-ink [--roll-color:var(--color-ember)] sm:px-[6vw]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2
            id="t-projets"
            className="font-display text-[clamp(48px,8vw,120px)] font-extrabold leading-[0.9] tracking-[-0.05em]"
          >
            Projets
          </h2>
          <p className="max-w-[38ch] font-medium text-sun-muted">
            Des projets perso et un projet de promo, du plus abouti au plus mystérieux.
          </p>
        </div>

        <ul className="mt-16 border-t border-gold-ink/20">
          {projects.map((p) => (
            <li
              key={p.slug}
              id={`projet-${p.slug}`}
              className="group scroll-mt-28 border-b border-gold-ink/20 py-8 lg:py-10"
            >
              {/* image visible sur téléphone / tablette seulement (pas de souris) */}
              <div className="mb-6 overflow-hidden rounded-[8px] [@media(hover:hover)_and_(pointer:fine)]:hidden">
                <ProjectImage project={p} />
              </div>

              <div className="grid gap-5 transition-transform duration-500 ease-[var(--ease-out-soft)] motion-reduce:transition-none lg:grid-cols-12 lg:gap-8 lg:group-hover:translate-x-3">
                <div className="lg:col-span-4">
                  <h3 className="font-display text-[clamp(28px,3.2vw,44px)] font-bold leading-none tracking-[-0.04em]">
                    {p.title}
                  </h3>
                  {p.status && (
                    <span className="mt-3 inline-block rounded-full border border-gold-ink/50 px-3 py-1 text-[13px] font-semibold">
                      {statusLabel[p.status]}
                    </span>
                  )}
                </div>

                <div className="lg:col-span-5">
                  <p className="max-w-[56ch]">{p.description}</p>
                  {p.stack.length > 0 && (
                    <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
                      {p.stack.map((s) => (
                        <li
                          key={s}
                          className="rounded-full border border-gold-ink/25 px-3 py-1 text-[13px] font-medium text-sun-muted"
                        >
                          {s}
                        </li>
                      ))}
                    </ul>
                  )}
                  {p.note && <p className="mt-3 text-[14px] text-sun-muted">{p.note}</p>}
                </div>

                <div className="flex flex-wrap content-start gap-x-6 gap-y-2 lg:col-span-3 lg:flex-col lg:items-end">
                  {p.links.length === 0 && (
                    <p className="text-[14px] text-sun-muted">Pas encore de lien public.</p>
                  )}
                  {p.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                      className="flex min-h-11 items-center gap-2 text-[16px] font-semibold focus-visible:outline-gold-ink"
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
      </div>
    </section>
  );
}
