# MEDTCO Maroc

Site vitrine et annuaire médical **MEDTCO (Medical Trading Company)** construit avec **Astro** (`output: "static"`).

## Structure du projet

```text
/
├── docs/
│   ├── BRAND.md             # Palette de couleurs, typographies et tokens CSS
│   └── PAGES.md             # Liste des routes et description des pages
├── public/
│   ├── images/              # Visuels produits, logo, pictogramme (mark-white.png) et médecins
│   └── robots.txt           # Blocage d'indexation (site en préproduction)
├── src/
│   ├── components/
│   │   ├── about/           # Sections À propos (Citation, Valeurs, Parcours)
│   │   ├── blog/            # Cartes et article à la une
│   │   ├── city/            # Annuaire filtrable, fiche médecin, carte Leaflet/OSM, FAQ ville
│   │   ├── events/          # Événements à venir et passés
│   │   ├── home/            # Sections de la page d'accueil
│   │   ├── layout/          # TopBar, Header, Footer
│   │   ├── range/           # Sections gamme IgniteRF (Patient / Médecin)
│   │   ├── sav/             # Carte contact SAV et demande d'intervention
│   │   ├── tables/          # Fiches Naggura Nuuna, comparatif, devis
│   │   └── ui/              # Composants UI réutilisables (Button, Tag, Mark, LeadForm, etc.)
│   ├── data/                # Données typées TypeScript (site, ignite, posts, tables)
│   ├── layouts/             # BaseLayout.astro
│   ├── pages/               # Routes Astro (statiques et dynamiques)
│   └── styles/
│       └── global.css       # Feuille de style globale et design tokens
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## Commandes

| Commande | Action |
| :--- | :--- |
| `npm install` | Installe les dépendances |
| `npm run dev` | Démarre le serveur local sur `http://localhost:4321` |
| `npx astro dev --background` | Démarre le serveur de dev en arrière-plan (`status`, `logs`, `stop`) |
| `npm run check` | Vérifie les types TypeScript et les templates Astro (`astro check`) |
| `npm run build` | Génère le site statique dans `./dist/` |
| `npm run preview` | Prévisualise le build de production localement |

## Fonctionnalités clés

- **Annuaire & carte interactive** : filtrage des médecins par zone, quartier, spécialité et technologie, synchronisé avec une carte **Leaflet + OpenStreetMap** affichant chaque médecin et un lien d'itinéraire Google Maps.
- **Non-indexation** : balise `<meta name="robots" content="noindex, nofollow" />` sur toutes les pages et `public/robots.txt` (`Disallow: /`).

## Documentation interne

- [Charte graphique & tokens (`docs/BRAND.md`)](docs/BRAND.md)
- [Architecture des pages (`docs/PAGES.md`)](docs/PAGES.md)
