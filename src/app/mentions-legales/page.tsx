import type { Metadata } from "next";
import Link from "next/link";
import { photoCredits } from "@/data/credits";

export const metadata: Metadata = {
  title: "Mentions légales · Arthur Goubill",
};

const h2 = "mt-12 text-[22px] font-semibold text-foam";

export default function MentionsLegales() {
  return (
    <main className="mx-auto max-w-[68ch] px-6 py-24 text-sand">
      <Link href="/" className="inline-flex min-h-11 items-center text-[15px] font-medium text-foam hover:text-gold">
        Retour au portfolio
      </Link>
      <h1 className="mt-6 font-display text-[clamp(40px,7vw,72px)] font-extrabold leading-[0.95] tracking-[-0.04em] text-foam">
        Mentions légales
      </h1>

      <h2 className={h2}>Éditeur</h2>
      <p className="mt-3">
        Site personnel non professionnel d&apos;Arthur Goubill.
        <br />
        Contact :{" "}
        <a className="text-foam underline underline-offset-4 hover:text-gold" href="mailto:goubill.arthur@gmail.com">
          goubill.arthur@gmail.com
        </a>
      </p>

      <h2 className={h2}>Hébergement</h2>
      <p className="mt-3">
        GitHub Pages, GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis.
        Téléphone : +1 877 448 4820.
      </p>

      <h2 className={h2}>Données personnelles et cookies</h2>
      <p className="mt-3">
        Ce site ne dépose aucun cookie, n&apos;utilise aucun outil de mesure d&apos;audience et ne
        collecte aucune donnée personnelle. La police d&apos;écriture et la photo d&apos;accueil sont
        hébergées avec le site.
      </p>
      <p className="mt-3">
        Certaines photos sont affichées directement depuis les serveurs d&apos;Unsplash (Unsplash Inc.,
        États-Unis) : pour les charger, votre navigateur leur transmet votre adresse IP, comme pour
        toute image hébergée ailleurs. L&apos;hébergeur peut aussi conserver des journaux techniques
        (adresse IP) pour la sécurité du service.
      </p>
      <p className="mt-3">
        Le formulaire de contact n&apos;envoie rien par lui-même : il ouvre votre logiciel de mail
        avec le message prêt, et rien n&apos;est enregistré sur ce site.
      </p>

      <h2 className={h2}>Crédits photos</h2>
      <p className="mt-3">Photos sous licence Unsplash.</p>
      <ul className="mt-3 grid gap-1">
        {photoCredits.map((c) => (
          <li key={c.url}>
            {c.usage} : photo de{" "}
            <a className="text-foam underline underline-offset-4 hover:text-gold" href={c.url} target="_blank" rel="noreferrer">
              {c.author}
            </a>
          </li>
        ))}
      </ul>

      <h2 className={h2}>Propriété intellectuelle</h2>
      <p className="mt-3">
        Les textes et le code du site sont d&apos;Arthur Goubill. Les photos restent la propriété de
        leurs auteurs.
      </p>
    </main>
  );
}
