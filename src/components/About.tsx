/**
 * Profil : photo à gauche, texte à droite. Composant serveur ; seul le
 * paragraphe animé (ScrubWords) s'exécute dans le navigateur.
 * Le grand paragraphe s'allume mot par mot au défilement
 * (« Mots qui s'allument au défilement », site de Gabriel).
 */

import { about } from "@/data/site";
import { asset } from "@/lib/asset";
import ScrubWords from "@/components/ScrubWords";

export default function About() {
  return (
    <section
      id="profil"
      aria-labelledby="t-profil"
      className="mx-auto grid max-w-[1400px] gap-12 px-6 py-28 sm:px-[6vw] lg:grid-cols-12 lg:gap-16 lg:py-40"
    >
      <div className="lg:col-span-5">
        <h2
          id="t-profil"
          className="font-display text-[clamp(48px,8vw,120px)] font-extrabold leading-[0.9] tracking-[-0.05em] text-foam"
        >
          {about.title}
        </h2>
        <figure className="mt-10 hidden overflow-hidden rounded-[8px] lg:block">
          {/* eslint-disable-next-line @next/next/no-img-element -- export statique */}
          <img
            src={asset(about.photo.src)}
            alt={about.photo.alt}
            loading="lazy"
            decoding="async"
            className="aspect-[4/5] w-full object-cover"
          />
        </figure>
      </div>

      <div className="lg:col-span-7 lg:pt-4">
        <ScrubWords text={about.lead} />

        <div className="mt-12 grid max-w-[62ch] gap-5 text-sand">
          {about.text.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </div>

        <dl className="mt-14 grid gap-x-10 border-t border-line sm:grid-cols-2">
          {about.facts.map((f) => (
            <div key={f.label} className="border-b border-line py-4">
              <dt className="text-[14px] font-medium text-sand">{f.label}</dt>
              <dd className="mt-1 text-[18px] font-semibold text-foam">{f.value}</dd>
            </div>
          ))}
        </dl>

        <figure className="mt-12 overflow-hidden rounded-[8px] lg:hidden">
          {/* eslint-disable-next-line @next/next/no-img-element -- export statique */}
          <img
            src={asset(about.photo.src)}
            alt={about.photo.alt}
            loading="lazy"
            decoding="async"
            className="aspect-[4/3] w-full object-cover"
          />
        </figure>
      </div>
    </section>
  );
}
