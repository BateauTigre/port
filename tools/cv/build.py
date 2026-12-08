"""Génère le CV (PDF FR + EN) et son aperçu, dans le thème du portfolio.

Lancer depuis la racine du dépôt :  python3 tools/cv/build.py
Pré-requis : pip install playwright pillow && playwright install chromium
Les textes sont dans DATA ci-dessous. Sorties : public/cv/
"""
from pathlib import Path
from html import escape
from playwright.sync_api import sync_playwright
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
FONT = ROOT / "node_modules/@fontsource-variable/outfit/files/outfit-latin-wght-normal.woff2"
FONT_EXT = ROOT / "node_modules/@fontsource-variable/outfit/files/outfit-latin-ext-wght-normal.woff2"
OUT = ROOT / "public/cv"

CONTACT = ["Nantes", "goubill.arthur@gmail.com", "07 66 40 72 24",
           "github.com/BateauTigre", "linkedin.com/in/arthurgoubill"]

DATA = {
  "fr": {
    "lang": "fr", "file": "arthur-goubill-cv-fr",
    "role": "Étudiant en BUT Informatique · Développeur web",
    "licence": "Permis B, véhiculé",
    "h": {"profile": "Profil", "projects": "Projets", "exp": "Expériences", "skills": "Compétences",
          "edu": "Formation", "langs": "Langues", "interests": "Centres d'intérêt"},
    "profile": "Étudiant en 2e année de BUT Informatique à l'IUT de Nantes, je développe des sites et des applis web sur mon temps libre, de l'idée jusqu'à la mise en ligne. Je cherche un stage pour progresser en équipe sur de vrais projets.",
    "projects": [
      ("Surfsite", "bateautigre.github.io/surfsite", "Conditions de surf en France en temps réel : 222 spots, note des vagues spot par spot, carte interactive et 15 jours de prévisions.", "JavaScript · MapLibre · API Open-Meteo"),
      ("Foulée", "foulee-xi.vercel.app", "Appli de coaching course à pied : import de l'export Strava, plan d'entraînement généré par IA, séance du jour envoyée en notification.", "Next.js · TypeScript · Supabase · Web Push"),
      ("BUT-INFO", "butinfo-iutnantes.vercel.app", "Site de révision des cours pour toute la promo, fait à quatre. Je me suis occupé du design, lisible sur PC comme sur téléphone.", "HTML · CSS · JavaScript · Vercel"),
      ("Mémo 52", "memo52.netlify.app", "Jeu web de mémoire sur un paquet de 52 cartes, avec comptes par pseudo, scores sauvegardés et classement.", "HTML · CSS · JavaScript · Netlify"),
    ],
    "exp": [
      ("Serveur", "Della Spiagga", "Juillet – août 2026", "Service en salle, prise de commandes et encaissement, travail en équipe pendant la saison d'été."),
      ("Extra en cuisine", "La Porte au Vin", "Avril 2026", "Plonge et mise en place, dans le respect des règles d'hygiène."),
      ("Trésorier et représentant", "Association Sheep & Teens", "Depuis 2021", "Gestion du budget, représentation des membres et organisation d'événements."),
    ],
    "skills": [("Langages", "HTML, CSS, JavaScript, TypeScript, Java, Kotlin, Python, SQL"),
               ("Frameworks", "React, Next.js"), ("Données", "Supabase, PostgreSQL, JPA"),
               ("Outils", "Git, GitHub, Vercel, Cloudflare, Netlify")],
    "edu": [("BUT Informatique", "IUT de Nantes", "2025 – 2028"),
            ("Bac STI2D, mention assez bien", "Lycée Joliot-Curie, Nantes", "2023 – 2025"),
            ("Bac général", "Lycée Descartes, Rennes", "2022 – 2023")],
    "langs": [("Français", "langue maternelle"), ("Anglais", "B2"), ("Allemand", "niveau scolaire")],
    "interests": ["Surf, course à pied, natation, triathlon en préparation",
                  "Jeux vidéo et création de jeux",
                  "Voyages : Portugal, Tenerife, Angleterre, Allemagne"],
  },
  "en": {
    "lang": "en", "file": "arthur-goubill-cv-en",
    "role": "Computer science student · Web developer",
    "licence": "Driving licence, own car",
    "h": {"profile": "Profile", "projects": "Projects", "exp": "Experience", "skills": "Skills",
          "edu": "Education", "langs": "Languages", "interests": "Interests"},
    "profile": "Second-year computer science student (BUT Informatique) at the IUT de Nantes. I build websites and web apps in my free time, from the first idea to going live. I'm looking for an internship to grow as part of a team on real projects.",
    "projects": [
      ("Surfsite", "bateautigre.github.io/surfsite", "Live surf conditions across France: 222 spots, a wave rating for each spot, an interactive map and a 15-day forecast.", "JavaScript · MapLibre · Open-Meteo API"),
      ("Foulée", "foulee-xi.vercel.app", "Running coach app: import your Strava export, get an AI-generated training plan and today's session as a notification.", "Next.js · TypeScript · Supabase · Web Push"),
      ("BUT-INFO", "butinfo-iutnantes.vercel.app", "Revision site for my whole class, built by a team of four. I handled the design, readable on computers and phones.", "HTML · CSS · JavaScript · Vercel"),
      ("Mémo 52", "memo52.netlify.app", "Web memory game on a 52-card deck, with username accounts, saved scores and a leaderboard.", "HTML · CSS · JavaScript · Netlify"),
    ],
    "exp": [
      ("Waiter", "Della Spiagga", "July – August 2026", "Table service, taking orders and payments, teamwork through the summer season."),
      ("Kitchen helper", "La Porte au Vin", "April 2026", "Dishwashing and prep work, following hygiene rules."),
      ("Treasurer and representative", "Sheep & Teens youth association", "Since 2021", "Managing the budget, representing members and organising events."),
    ],
    "skills": [("Languages", "HTML, CSS, JavaScript, TypeScript, Java, Kotlin, Python, SQL"),
               ("Frameworks", "React, Next.js"), ("Data", "Supabase, PostgreSQL, JPA"),
               ("Tools", "Git, GitHub, Vercel, Cloudflare, Netlify")],
    "edu": [("BUT Informatique (computer science degree)", "IUT de Nantes", "2025 – 2028"),
            ("Baccalaureate STI2D (engineering), with merit", "Lycée Joliot-Curie, Nantes", "2023 – 2025"),
            ("General baccalaureate track", "Lycée Descartes, Rennes", "2022 – 2023")],
    "langs": [("French", "native"), ("English", "B2"), ("German", "school level")],
    "interests": ["Surfing, running, swimming, training for triathlon",
                  "Video games and making games",
                  "Travel: Portugal, Tenerife, England, Germany"],
  },
}

CSS = """
@font-face { font-family: Outfit; src: url('__FONT__') format('woff2'); font-weight: 100 900; }
@font-face { font-family: Outfit; src: url('__FONT_EXT__') format('woff2'); font-weight: 100 900; }
@page { size: A4; margin: 0; }
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { width: 210mm; height: 297mm; }
body { font-family: Outfit, sans-serif; background: #07090d; color: #f3eee6;
       font-size: 9.3pt; line-height: 1.42; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.page { width: 210mm; height: 297mm; position: relative; overflow: hidden; display: flex; flex-direction: column; }
/* Bandeau coucher de soleil, comme le Hero du portfolio */
header { padding: 13mm 15mm 8mm; background:
  linear-gradient(to bottom, #f2c86a 0%, #e39a35 30%, #8f5214 62%, #2a1706 84%, #07090d 100%); color: #1a1205; }
h1 { font-size: 40pt; font-weight: 900; letter-spacing: -0.045em; line-height: 0.9; }
.role { margin-top: 3mm; font-size: 12pt; font-weight: 600; }
.contact { margin-top: 7mm; display: flex; flex-wrap: wrap; gap: 1.2mm 5mm; color: #f3eee6; font-size: 9pt; font-weight: 500; }
.contact span + span::before { content: none; }
main { flex: 1; display: grid; grid-template-columns: 1fr 62mm; gap: 9mm; padding: 5mm 15mm 10mm; align-items: start; }
h2 { font-size: 13pt; font-weight: 800; letter-spacing: -0.02em; color: #f2b13a; margin-bottom: 2.6mm; }
section + section { margin-top: 5.5mm; }
.lead { color: #f3eee6; }
.item + .item { margin-top: 3mm; }
.row { display: flex; justify-content: space-between; align-items: baseline; gap: 4mm; }
.t { font-size: 11pt; font-weight: 700; letter-spacing: -0.01em; }
.m { color: #a39e95; font-size: 8.8pt; white-space: nowrap; }
.d { color: #d9d3c9; margin-top: 0.6mm; }
.stack { color: #f2b13a; font-size: 8.6pt; font-weight: 500; margin-top: 0.8mm; }
aside { background: #0f141b; border: 0.3mm solid #1d2631; border-radius: 1.2mm; padding: 5.5mm 5.5mm; }
aside .k { color: #a39e95; font-size: 8.6pt; font-weight: 500; }
aside .v { margin-bottom: 2.4mm; }
aside .edu + .edu { margin-top: 3mm; }
aside .edu .t { font-size: 10pt; line-height: 1.25; }
ul { list-style: none; }
li + li { margin-top: 1.4mm; }
.dot { display: inline-block; width: 1.6mm; height: 1.6mm; border-radius: 50%; background: #f2b13a; margin-right: 2mm; vertical-align: 0.4mm; }
"""

def build_html(d):
    e = escape
    h = d["h"]
    projects = "".join(
        f'<div class="item"><div class="row"><span class="t">{e(n)}</span><span class="m">{e(u)}</span></div>'
        f'<p class="d">{e(t)}</p><p class="stack">{e(s)}</p></div>' for n, u, t, s in d["projects"])
    exp = "".join(
        f'<div class="item"><div class="row"><span class="t">{e(t)}</span><span class="m">{e(w)}</span></div>'
        f'<p class="m" style="white-space:normal">{e(p)}</p><p class="d">{e(x)}</p></div>' for t, p, w, x in d["exp"])
    skills = "".join(f'<p class="k">{e(k)}</p><p class="v">{e(v)}</p>' for k, v in d["skills"])
    edu = "".join(f'<div class="edu"><p class="k">{e(w)}</p><p class="t">{e(t)}</p><p class="d">{e(p)}</p></div>'
                  for t, p, w in d["edu"])
    langs = "".join(f'<li><span class="dot"></span>{e(l)} <span class="m">· {e(v)}</span></li>' for l, v in d["langs"])
    interests = "".join(f"<li>{e(i)}</li>" for i in d["interests"])
    contact = "".join(f"<span>{e(c)}</span>" for c in CONTACT + [d["licence"]])
    return f"""<!doctype html><html lang="{d['lang']}"><head><meta charset="utf-8">
<title>Arthur Goubill — CV</title><style>{CSS.replace('__FONT__', FONT.as_uri()).replace('__FONT_EXT__', FONT_EXT.as_uri())}</style></head>
<body><div class="page">
<header><h1>Arthur Goubill</h1><p class="role">{e(d['role'])}</p><div class="contact">{contact}</div></header>
<main>
  <div>
    <section><h2>{h['profile']}</h2><p class="lead">{e(d['profile'])}</p></section>
    <section><h2>{h['projects']}</h2>{projects}</section>
    <section><h2>{h['exp']}</h2>{exp}</section>
  </div>
  <aside>
    <section><h2>{h['skills']}</h2>{skills}</section>
    <section><h2>{h['edu']}</h2>{edu}</section>
    <section><h2>{h['langs']}</h2><ul>{langs}</ul></section>
    <section><h2>{h['interests']}</h2><ul>{interests}</ul></section>
  </aside>
</main></div></body></html>"""

def main():
    OUT.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        b = p.chromium.launch()
        for key, d in DATA.items():
            html_path = Path(__file__).with_name(f"cv-{key}.html")
            html_path.write_text(build_html(d), encoding="utf-8")
            page = b.new_page(viewport={"width": 794, "height": 1123}, device_scale_factor=2)
            page.goto(html_path.as_uri())
            page.wait_for_timeout(300)
            overflow = page.evaluate("document.querySelector('.page').scrollHeight > document.querySelector('.page').clientHeight")
            page.pdf(path=str(OUT / f"{d['file']}.pdf"), format="A4", print_background=True)
            png = OUT / f"cv-{key}.png"
            page.screenshot(path=str(png))
            Image.open(png).convert("RGB").resize((960, 1358), Image.LANCZOS).save(OUT / f"cv-{key}.webp", quality=88)
            png.unlink()
            print(key, "ok", "DÉBORDE !" if overflow else "tient sur une page")
        b.close()

if __name__ == "__main__":
    main()
