#!/usr/bin/env python3
"""
Génère le portfolio multi-pages.

Usage :  python3 build.py

Structure :
  src/layout.html      -> gabarit commun (<head>, pied de page, scripts)
  src/pages/<id>.html  -> contenu propre à chaque page
  build.py             -> liste des pages, menu, génération

Pour modifier le menu, le pied de page ou le <head> : éditez src/layout.html
ou la liste PAGES ci-dessous, puis relancez `python3 build.py`.
Pour modifier le contenu d'une page : éditez src/pages/<id>.html.
Ne modifiez pas les fichiers .html à la racine : ils sont écrasés à chaque build.

Aucune dépendance : Python 3 uniquement.
"""
from pathlib import Path

ROOT = Path(__file__).parent
SITE_NAME = "Peter Chesneau"

# (id du contenu, fichier généré, libellé du menu, titre de page, description)
PAGES = [
    ("accueil", "index.html", "Accueil",
     "Peter Chesneau – Portfolio BTS SIO option SLAM",
     "Portfolio de Peter Chesneau, étudiant en BTS SIO option SLAM au lycée Carcouët : parcours, compétences, projets et certifications."),
    ("apropos", "apropos.html", "À propos",
     "À propos – Peter Chesneau | Portfolio BTS SIO SLAM",
     "Qui est Peter Chesneau : motivations, qualités et informations de contact."),
    ("parcours", "parcours.html", "Parcours",
     "Parcours – Peter Chesneau | Portfolio BTS SIO SLAM",
     "Formation et expériences professionnelles de Peter Chesneau."),
    ("competences", "competences.html", "Compétences",
     "Compétences – Peter Chesneau | Portfolio BTS SIO SLAM",
     "Langages, outils et compétences de Peter Chesneau."),
    ("projets", "projets.html", "Projets",
     "Projets – Peter Chesneau | Portfolio BTS SIO SLAM",
     "Projets réalisés en formation BTS SIO SLAM et lors des stages."),
    ("certifications", "certifications.html", "Certifications",
     "Certifications – Peter Chesneau | Portfolio BTS SIO SLAM",
     "Certifications et salles TryHackMe validées par Peter Chesneau."),
    ("tryhackme", "tryhackme.html", "TryHackMe",
     "TryHackMe – Peter Chesneau | Portfolio BTS SIO SLAM",
     "Certifications et salles TryHackMe validées par Peter Chesneau."),
    ("unity", "unity.html", "Unity",
     "Jeu Unity – Peter Chesneau | Portfolio BTS SIO SLAM",
     "Jeu vidéo réalisé avec Unity dans le cadre du BTS SIO option SLAM."),
    ("contact", "contact.html", "Contact",
     "Contact – Peter Chesneau | Portfolio BTS SIO SLAM",
     "Contacter Peter Chesneau : email, téléphone et CV."),
]
CTA_ID = "contact"  # page affichée comme bouton à droite du menu

# Pages absentes du menu : id -> id de la page du menu à mettre en surbrillance
HIDDEN = {"tryhackme": "certifications", "unity": "certifications"}


def build_header(active):
    items = []
    active = HIDDEN.get(active, active)
    for pid, file, label, *_ in PAGES:
        if pid in HIDDEN:
            continue
        if pid == CTA_ID:
            cls = "btn btn-nav active" if pid == active else "btn btn-nav"
            items.append(f'            <li class="nav-item ms-lg-3"><a class="{cls}" href="{file}">{label}</a></li>')
        else:
            cls = "nav-link active" if pid == active else "nav-link"
            cur = ' aria-current="page"' if pid == active else ""
            items.append(f'            <li class="nav-item"><a class="{cls}" href="{file}"{cur}>{label}</a></li>')
    nav = "\n".join(items)
    return f'''  <header class="site-header">
    <nav class="navbar navbar-expand-lg navbar-dark">
      <div class="container">
        <a class="navbar-brand" href="index.html"><span class="brand-mark">PC</span> {SITE_NAME}</a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Ouvrir le menu">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="mainNav">
          <ul class="navbar-nav ms-auto align-items-lg-center">
{nav}
          </ul>
        </div>
      </div>
    </nav>
  </header>
'''


def main():
    layout = (ROOT / "src" / "layout.html").read_text(encoding="utf-8")
    for pid, file, _label, title, desc in PAGES:
        content_file = ROOT / "src" / "pages" / f"{pid}.html"
        if not content_file.exists():
            print(f"! contenu manquant : {content_file}")
            continue
        html = (layout
                .replace("{{title}}", title)
                .replace("{{description}}", desc)
                .replace("{{page_id}}", pid)
                .replace("{{header}}", build_header(pid).rstrip("\n"))
                .replace("{{content}}", content_file.read_text(encoding="utf-8").rstrip("\n")))
        (ROOT / file).write_text(html, encoding="utf-8")
        print(f"✓ {file}")


if __name__ == "__main__":
    main()
