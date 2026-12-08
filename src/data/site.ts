// ─────────────────────────────────────────────────────────────
// Contenu du portfolio (hors projets, voir projects.ts).
// Tous les textes du site sont ici : modifie-les sans toucher aux composants.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Arthur Goubill",
  role: "Étudiant en BUT Informatique, développeur web",
  city: "Nantes",
  email: "goubill.arthur@gmail.com",
  github: "https://github.com/BateauTigre",
  linkedin: "https://www.linkedin.com/in/arthurgoubill",
};

export const nav = [
  { id: "profil", label: "Profil" },
  { id: "projets", label: "Projets" },
  { id: "parcours", label: "Parcours" },
  { id: "contact", label: "Contact" },
];

export const about = {
  title: "Profil",
  // Ce paragraphe s'allume mot par mot au défilement.
  lead:
    "Je suis Arthur, en 2e année de BUT Informatique à Nantes. Venu au code par les jeux vidéo, je fais aujourd'hui du web, et bientôt des jeux. J'apprends en construisant mes propres projets, de l'idée jusqu'à la mise en ligne.",
  text: [
    "Je fais surtout du développement web : des sites et des applis que j'utilise moi-même, ou que ma promo utilise. Je cherche un stage pour progresser en équipe sur de vrais projets.",
    "Quand je ne code pas, je suis souvent dans l'eau : je surfe, je nage, je cours, et je me mets au triathlon.",
  ],
  facts: [
    { label: "Ville", value: "Nantes" },
    { label: "Formation", value: "BUT Informatique, 2e année" },
    { label: "Recherche", value: "Un stage en développement web" },
    { label: "Langues", value: "Français, anglais B2, allemand scolaire" },
    { label: "Permis", value: "B, véhiculé" },
    { label: "Stack préférée", value: "Next.js, TypeScript, Supabase" },
  ],
  photo: {
    src: "https://images.unsplash.com/photo-1494396550299-e4eb26401c8b?auto=format&fit=crop&w=1000&q=75",
    alt: "Un surfeur, sa planche sous le bras, face à la mer au coucher du soleil",
  },
};

// Bandeau qui défile entre « Profil » et « Projets »
export const stackBand = [
  "Next.js",
  "TypeScript",
  "React",
  "Supabase",
  "PostgreSQL",
  "Java",
  "Kotlin",
  "Python",
  "Git",
  "Vercel",
  "Cloudflare",
];

export const skills = [
  { name: "Langages", items: ["HTML", "CSS", "JavaScript", "TypeScript", "Java", "Kotlin", "Python", "SQL"] },
  { name: "Frameworks", items: ["React", "Next.js"] },
  { name: "Données", items: ["Supabase", "PostgreSQL", "JPA"] },
  { name: "Outils", items: ["Git", "GitHub", "Vercel", "Cloudflare", "Netlify"] },
];

// Parcours : vrai ordre chronologique (du plus récent au plus ancien)
export const education = [
  { when: "2025 – 2028", title: "BUT Informatique", place: "IUT de Nantes", detail: "En 2e année, parcours orienté développement web." },
  { when: "2023 – 2025", title: "Bac STI2D, mention assez bien", place: "Lycée Joliot-Curie, Nantes" },
  { when: "2022 – 2023", title: "Bac général", place: "Lycée Descartes, Rennes" },
];

export const experience = [
  {
    when: "Juillet – août 2026",
    title: "Serveur",
    place: "Della Spiagga",
    detail: "Service en salle, prise de commandes et encaissement, travail en équipe pendant la saison.",
  },
  {
    when: "Avril 2026",
    title: "Extra en cuisine",
    place: "La Porte au Vin",
    detail: "Plonge et mise en place, dans le respect des règles d'hygiène.",
  },
  {
    when: "Depuis 2021",
    title: "Trésorier et représentant",
    place: "Association Sheep & Teens",
    detail: "Gestion du budget, représentation des membres et organisation d'événements.",
  },
];

export const cv = {
  title: "Mon CV",
  lead: "Formation, projets et expériences sur une page.",
  preview: "/cv/cv-fr.webp?v=2",
  previewAlt: "Aperçu du CV d'Arthur Goubill",
  files: [
    { label: "Télécharger le CV (PDF)", href: "/cv/arthur-goubill-cv-fr.pdf?v=2" },
    { label: "Resume in English (PDF)", href: "/cv/arthur-goubill-cv-en.pdf?v=2" },
  ],
};

export const contact = {
  title: "Écrivez-moi.",
  lead: "Une question, un stage à proposer ? Je réponds rapidement.",
  form: {
    name: "Votre nom",
    email: "Votre e-mail",
    message: "Votre message",
    messageHelp: "Quelques lignes suffisent.",
    submit: "Préparer le mail",
    done: "Votre logiciel de mail s'ouvre avec le message prêt à partir.",
    errName: "Indiquez votre nom.",
    errEmail: "Indiquez une adresse e-mail valide, par exemple nom@domaine.fr.",
    errMessage: "Écrivez un message d'au moins 10 caractères.",
    subject: "Message depuis le portfolio",
  },
};
