# Pages — MEDTCO Maroc

Arborescence des pages statiques générées par Astro (`src/pages/`).

## Pages principales

| Page | Route | Fichier source | Description |
| :--- | :--- | :--- | :--- |
| **Accueil** | `/` | `src/pages/index.astro` | Hero avec recherche par ville/zone, cartes Patients/Médecins, aperçu des gammes, pourquoi MEDTCO, zones traitées, réseau de médecins |
| **Gammes (index)** | `/gammes` | `src/pages/gammes/index.astro` | Vue d'ensemble des gammes IgniteRF by InMode et Tables & fauteuils Naggura Nuuna |
| **Gamme IgniteRF** | `/gammes/ignite-rf` | `src/pages/gammes/ignite-rf.astro` | Plateforme InMode (bascule Patient / Médecin, technologies `#technologies`, publications `#publications`, formulaire démo `#demo`) |
| **Tables & fauteuils** | `/gammes/tables-fauteuils` | `src/pages/gammes/tables-fauteuils.astro` | Gamme Naggura Nuuna (`Nuuna S3 Pro +`, `Nuuna B4 Pro`), options, tableau comparatif, livraison et devis `#devis` |
| **Villes (index)** | `/villes` | `src/pages/villes/index.astro` | Sélection des villes couvertes au Maroc (Casablanca, Marrakech) |
| **Trouver un médecin** | `/villes/[ville]` | `src/pages/villes/[ville].astro` | Annuaire filtrable par zone, quartier, spécialité et technologie, avec carte interactive Leaflet/OpenStreetMap (`/villes/casablanca`, `/villes/marrakech`) |
| **Blog** | `/blog` | `src/pages/blog.astro` | Article à la une, filtres par catégorie et grille d'articles |
| **Article de blog** | `/blog/[slug]` | `src/pages/blog/[slug].astro` | Page détaillée générée statiquement pour chaque article de `src/data/posts.ts` |
| **Événements** | `/evenements` | `src/pages/evenements.astro` | Événements à venir, éditions passées et inscription aux invitations |
| **Service après-vente** | `/sav` | `src/pages/sav.astro` | Accompagnement technique, engagements et formulaire d'intervention `#intervention` |
| **À propos** | `/a-propos` | `src/pages/a-propos.astro` | Histoire de MEDTCO depuis 2012, valeurs, parcours et partenaires |
| **Mentions légales** | `/mentions-legales` | `src/pages/mentions-legales.astro` | Informations éditeur et avertissement médical |
| **Page 404** | `/404` | `src/pages/404.astro` | Page d'erreur personnalisée avec raccourcis de navigation (`noindex`) |

## Indexation & SEO

- Toutes les pages incluent `<meta name="robots" content="noindex, nofollow" />` dans `BaseLayout.astro` et `public/robots.txt` bloque l'exploration (`Disallow: /`) tant que le site est en développement.
- Chaque page dispose d'une balise `<title>` unique et d'une `<meta name="description">`.

## Ancres transversales

- `#contact` : pied de page global présent sur toutes les pages (`Footer.astro`)
- `/gammes/ignite-rf#demo` : accès direct à l'espace médecins et à la demande de démonstration
