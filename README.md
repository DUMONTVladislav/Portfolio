# Portfolio — Vladislav DUMONT

![Vue 3](https://img.shields.io/badge/Vue-3-42b883?style=flat-square&logo=vue.js&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646cff?style=flat-square&logo=vite&logoColor=white)
![Langues](https://img.shields.io/badge/Langues-FR%20%2F%20EN-0055A5?style=flat-square)
![Accessibilité](https://img.shields.io/badge/a11y-WCAG%20AA-22c55e?style=flat-square)

Portfolio technique personnel développé avec **Vue 3 (Composition API)** et **Vite**, conçu avec une esthétique inspirée d'un **centre de contrôle / terminal**, un design system sur mesure basé sur des variables CSS (`--accent-color`, `--accent-text`, `--nav-bg`, `--text-color`), un mode clair/sombre et une interface bilingue **Français / Anglais**.

Étudiant en **2ème année de BUT Informatique (parcours DÉPLOI)** à l'IUT d'Aix-en-Provence, orienté infrastructures réseaux, bases de données et cybersécurité.

---

## Fonctionnalités principales

- **Internationalisation FR / EN (`useI18n.js` & `i18nTranslations.js`)** :
  - Détection automatique de la langue du navigateur avec persistance dans `localStorage` (`portfolio_lang_v1`) et mise à jour de `<html lang>`.
  - Traduction complète de l'interface, des compétences, des projets, des actualités (dates et catégories incluses) et bascule automatique du CV (`public/cv.pdf` / `public/cv-eng.pdf`).
- **Navigation fixe & adaptative (`Navbar.vue`)** :
  - Indicateur actif animé sur ordinateur et détection automatique de la section visible au défilement (*scroll spy* throttlé via `requestAnimationFrame`).
  - Menu hamburger responsive sur tablette/mobile avec fermeture au clic extérieur et à la touche `Échap` (`useEscapeKey.js`), et bascule de thème clair / sombre.
- **Bannière d'alerte persistante (`AlertBanner.vue`)** :
  - Positionnée sous la barre de navigation avec calcul dynamique des hauteurs (`--navbar-height`, `--alert-height`).
  - État de fermeture sauvegardé dans `localStorage` et méthode `resetBanner()` exposée via `defineExpose`.
- **Présentation, Parcours & CV (`Home.vue`)** :
  - Chronologie du parcours académique et intégration du CV PDF avec ouverture dans un nouvel onglet, téléchargement direct et onglets dédiés sur mobile/tablette.
- **Compétences filtrables & triables (`Skills.vue` & `src/data/skills.js`)** :
  - Séparation *Cursus Scolaire* / *Apprentissage Autodidacte & Personnel*.
  - Recherche textuelle, filtrage par catégories, tri par aisance ou nom, sections repliables et navigation directe vers les projets associés.
- **Journal de bord / News (`News.vue` & `src/data/news.js`)** :
  - Articles triés automatiquement du plus récent au plus ancien et lecture détaillée dans une modale accessible (`BaseModal.vue`).
- **Projets & Terminal interactif (`Projects.vue`, `src/data/projects.js` & `CandyCrushTerminal.vue`)** :
  - Filtrage par langages/outils, recherche, mise en avant des projets épinglés (`pinned`), carrousel d'images WebP avec zoom *lightbox*.
  - Terminal interactif intégré pour le projet **Candy Crush** (C++ adapté en JS via `src/games/candy-crush/candyCrushEngine.js`), chargé de façon asynchrone (`defineAsyncComponent`).
- **Accessibilité (a11y)** :
  - Lien d'évitement (`skip-link`), sémantique HTML (`<main>`, hiérarchie `h1 → h2 → h3 → h4`), états `:focus-visible`, contrastes WCAG AA (`--accent-text`).
  - Modales accessibles via `BaseModal.vue` (`Teleport`, `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, piège à focus, restauration du focus, verrouillage du scroll et fermeture via `Échap`).
  - Prise en charge globale de `@media (prefers-reduced-motion: reduce)`.

---

## Structure du projet

```text
Portfolio/
├── public/                     # Ressources statiques servies à la racine
│   ├── Favicon/                # Icônes et manifeste web
│   ├── cv.pdf / cv-eng.pdf     # CV FR et EN
│   ├── robots.txt              # Directives d'indexation
│   └── *.webp                  # Illustrations et captures optimisées en WebP
└── src/
    ├── assets/style.css        # Variables CSS (thèmes sombre/clair), accessibilité, v-reveal
    ├── components/             # Composants Vue (<script setup>)
    │   ├── BaseModal.vue       # Modale réutilisable (modale standard & lightbox)
    │   ├── AlertBanner.vue
    │   ├── BackgroundEffect.vue
    │   ├── CandyCrushTerminal.vue
    │   ├── Footer.vue
    │   ├── Home.vue
    │   ├── Navbar.vue
    │   ├── News.vue
    │   ├── Projects.vue
    │   └── Skills.vue
    ├── composables/            # Logique réutilisable
    │   ├── useI18n.js          # Gestion de la locale et fonction de traduction t()
    │   ├── i18nTranslations.js # Dictionnaires FR / EN
    │   ├── useFocusTrap.js     # Piège à focus, verrouillage du scroll et Escape
    │   └── useEscapeKey.js     # Écoute déclarative de la touche Échap
    ├── data/                   # Données externalisées
    │   ├── news.js             # Articles du journal de bord
    │   ├── projects.js         # Projets universitaires et personnels
    │   └── skills.js           # Compétences et liens vers les projets
    ├── directives/
    │   └── reveal.js           # Directive v-reveal (IntersectionObserver)
    └── games/candy-crush/
        └── candyCrushEngine.js # Moteur du mini-jeu Candy Crush en terminal
```

---

## Ajouter ou modifier du contenu

- **Ajouter un projet** : ajouter une entrée dans `src/data/projects.js` (avec son `id` unique) et ses traductions anglaises sous `en.projects.items[id]` dans `src/composables/i18nTranslations.js`. Déposer les éventuelles captures (de préférence en `.webp`) dans `public/`.
- **Ajouter une compétence** : ajouter une entrée dans `src/data/skills.js` et sa description anglaise dans `en.skills.descriptions` (`src/composables/i18nTranslations.js`).
- **Ajouter un article News** : ajouter un objet dans `src/data/news.js` avec les champs FR (`date`, `category`, `title`, `summary`, `content`) et EN (`dateEn`, `categoryEn`, `titleEn`, `summaryEn`, `contentEn`).

---

## Stack technique

- **Framework** : [Vue 3](https://vuejs.org/) (`<script setup>`, Composition API)
- **Bundler** : [Vite](https://vitejs.dev/)
- **Qualité** : [Oxlint](https://oxc.rs/), [ESLint](https://eslint.org/), [Prettier](https://prettier.io/)
- **Styles** : CSS natif (`scoped`, variables CSS, `color-mix()`, media queries tablette & mobile)

---

## Installation & Commandes

1. **Cloner le dépôt** :
   ```bash
   git clone https://github.com/DUMONTVladislav/Portfolio.git
   cd Portfolio
   ```
2. **Installer les dépendances** :
   ```bash
   npm install
   ```
3. **Lancer le serveur de développement** :
   ```bash
   npm run dev
   ```
4. **Compiler pour la production** :
   ```bash
   npm run build
   ```
5. **Prévisualiser le build de production** :
   ```bash
   npm run preview
   ```
6. **Lint & formatage** :
   ```bash
   npx oxlint       # Vérification rapide
   npm run lint     # Oxlint + ESLint (--fix)
   npm run format   # Formatage Prettier sur src/
   ```

---

## Design System & Variables CSS

Le thème repose sur des variables définies dans [`src/assets/style.css`](src/assets/style.css) (surchargées par `.light-mode` sur `<body>`) :

| Variable | Rôle |
| --- | --- |
| `--bg-color` | Couleur de fond principale (sombre par défaut, clair avec `.light-mode`) |
| `--nav-bg` | Fond des cartes, modales et barre de navigation |
| `--text-color` | Couleur du texte principal |
| `--accent-color` | Couleur d'accent pour bordures, ombres/glows et états actifs |
| `--accent-text` | Couleur d'accent dédiée au texte pour garantir le contraste **WCAG AA** en mode sombre |
| `--navbar-height` | Hauteur dynamique de la navbar (calculée via `ResizeObserver`) |
| `--alert-height` | Hauteur dynamique de la bannière d'alerte (utilisée pour le `scroll-padding-top`) |

---

## Déploiement

Le projet génère un site 100 % statique dans le dossier `dist/` :

```bash
npm run build
```

Il suffit ensuite de déposer le contenu de `dist/` à la racine de l'hébergement (ex. Hostinger).

---

## Contact

- **Email** : vladislav.dumont@gmail.com
- **GitHub** : [github.com/DUMONTVladislav](https://github.com/DUMONTVladislav)
- **LinkedIn** : [linkedin.com/in/vladislav-dumont-2301753b3](https://www.linkedin.com/in/vladislav-dumont-2301753b3)

© 2026 Vladislav DUMONT — Tous droits réservés.
