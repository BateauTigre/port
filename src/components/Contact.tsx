/**
 * Contact : bouton aimanté vers le mail, liens qui roulent (site de Gabriel)
 * et formulaire qui prépare un mail (aucun service tiers, rien n'est stocké).
 */

import { contact, profile } from "@/data/site";
import { ContactForm, MagnetButton } from "@/components/ContactInteractive";

export default function Contact() {
  const links = [
    { label: "GitHub", href: profile.github },
    { label: "LinkedIn", href: profile.linkedin },
  ];
  return (
    <section
      id="contact"
      aria-labelledby="t-contact"
      className="mx-auto grid max-w-[1400px] gap-16 px-6 py-28 sm:px-[6vw] lg:grid-cols-12 lg:py-40"
    >
      <div className="lg:col-span-7">
        <h2
          id="t-contact"
          className="whitespace-nowrap font-display text-[clamp(48px,7.4vw,124px)] font-extrabold leading-[0.9] tracking-[-0.05em] text-foam"
        >
          {contact.title}
        </h2>
        <p className="mt-6 max-w-[40ch] text-[19px] text-sand">{contact.lead}</p>
        <div className="mt-10">
          <MagnetButton href={`mailto:${profile.email}`}>{profile.email}</MagnetButton>
        </div>
        <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-2">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-11 items-center text-[clamp(22px,2.2vw,30px)] font-bold tracking-[-0.03em] text-foam"
              >
                <span className="roll">
                  <span>{l.label}</span>
                </span>
                <span className="sr-only">(nouvel onglet)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="lg:col-span-5 lg:pt-6">
        <ContactForm />
      </div>
    </section>
  );
}
