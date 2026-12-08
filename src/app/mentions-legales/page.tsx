import type { Metadata } from "next";
import Link from "next/link";
import { photoCredits } from "@/data/credits";

export const metadata: Metadata = {
  title: "Mentions légales — Arthur Goubill",
};

export default function MentionsLegales() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-20 text-white/80">
      <Link href="/" className="text-sm text-white/50 hover:text-white">
        ← Retour
      </Link>
      <h1 className="mt-6 font-display text-4xl font-bold text-white">Mentions légales</h1>

      <h2 className="mt-10 text-xl font-semibold text-white">Éditeur</h2>
      <p className="mt-2">
        Site personnel non professionnel d&apos;Arthur Goubill.
        <br />
        Contact : <a className="underline" href="mailto:goubill.arthur@gmail.com">goubill.arthur@gmail.com</a>
      </p>

      <h2 className="mt-8 text-xl font-semibold text-white">Hébergement</h2>
      <p className="mt-2">
        GitHub Pages — GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis.
        Téléphone : +1 877 448 4820.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-white">Données personnelles et cookies</h2>
      <p className="mt-2">
        Ce site ne dépose aucun cookie, n&apos;utilise aucun outil de mesure d&apos;audience et ne
        collecte aucune donnée personnelle. Les polices et les images sont hébergées avec le site,
        sans appel à un service tiers. L&apos;hébergeur peut conserver des journaux techniques
        (adresse IP) pour la sécurité du service.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-white">Crédits photos</h2>
      {photoCredits.length === 0 ? (
        <p className="mt-2">Aucune photo tierce pour le moment.</p>
      ) : (
        <ul className="mt-2 space-y-1">
          {photoCredits.map((c) => (
            <li key={c.url}>
              {c.usage} : photo de{" "}
              <a className="underline" href={c.url} target="_blank" rel="noreferrer">
                {c.author}
              </a>{" "}
              sur Unsplash (licence Unsplash).
            </li>
          ))}
        </ul>
      )}

      <h2 className="mt-8 text-xl font-semibold text-white">Propriété intellectuelle</h2>
      <p className="mt-2">
        Les textes et le code du site sont d&apos;Arthur Goubill. Les photos restent la propriété de
        leurs auteurs.
      </p>
    </main>
  );
}
