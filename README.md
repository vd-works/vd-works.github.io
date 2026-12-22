# vd-works.github.io — Site personnel & Portfolio

Site web personnel de **Victorien Dupuis** (BUT 1 Réseaux & Télécommunications), réalisé dans le cadre de la SAÉ 1.04.

Adresse en ligne : <https://victoriendupuis.fr>

Design sobre et minimaliste, sans image de fond, adapté du template **Start Bootstrap Grayscale** : HTML5, **Bootstrap 5.3.3 via CDN** (grille et barre de navigation), CSS personnalisé et JavaScript natif.

## Fonctionnalités

- Thème clair / sombre (préférence système, choix mémorisé dans le navigateur)
- Halo lumineux qui suit le curseur (desktop uniquement)
- Apparition progressive des sections au défilement
- Responsive, accessible (lien d'évitement, focus visible, `prefers-reduced-motion` respecté)
- Impression désactivée (le site complète le CV et la lettre de motivation)
- Site **non indexé** par les moteurs de recherche (voir ci-dessous)

## Arborescence

```text
.
├── index.html                 # Accueil
├── cv.html                    # CV
├── portfolio.html             # Vue d'ensemble des 3 compétences BUT 1 R&T
├── projets.html               # Projets académiques et à venir
├── mentions-legales.html      # Mentions légales et crédits
├── robots.txt                 # Interdit l'exploration par les robots
├── css/styles.css             # Feuille de style unique (thèmes, halo, animations)
├── js/scripts.js              # Thème, halo du curseur, animations d'apparition
├── competences/
│   ├── administrer.html       # AC11.01 à AC11.06 — SAÉ 1.01 & 1.02
│   ├── connecter.html         # AC12.01 à AC12.05 — SAÉ 1.03
│   └── programmer.html        # AC13.01 à AC13.06 — SAÉ 1.05 & 1.04
└── assets/
    ├── favicon.ico
    └── img/                   # Schémas SVG des SAÉ (carte mentale, Gantt, réseau, transmission)
```

## Non-indexation

Le site n'est pas destiné à apparaître dans les résultats de recherche :

- chaque page contient `<meta name="robots" content="noindex, nofollow, noarchive">` ;
- `robots.txt` interdit l'exploration (`Disallow: /`).

> Ces mesures demandent aux moteurs de ne pas référencer le site, mais ne constituent pas un contrôle d'accès : toute personne disposant de l'adresse peut l'ouvrir. GitHub Pages ne permet pas de restreindre l'accès à un site public.

## Développement local

Aucune étape de build : ouvrir `index.html` dans un navigateur, ou lancer un serveur statique :

```bash
python -m http.server 8000
```

## Publication

```bash
git add -A
git commit -m "Description de la modification"
git push
```

GitHub Pages republie automatiquement le site après chaque push sur `main`.

## Crédits

Template [Start Bootstrap Grayscale](https://startbootstrap.com/theme/grayscale) et [Bootstrap](https://getbootstrap.com/) (licence MIT). Polices [Inter](https://rsms.me/inter/) et [JetBrains Mono](https://www.jetbrains.com/lp/mono/) (Open Font License) via Google Fonts.
