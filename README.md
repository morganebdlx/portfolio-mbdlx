# Portfolio de Morgane Bourdillon

Mon portfolio de développeuse web : une présentation de mon parcours et une sélection de projets réalisés en formation et en entreprise.

**Site en ligne : [atelier-sureau.netlify.app](https://atelier-sureau.netlify.app)**

## Pages

| Route        | Contenu                                                        |
| ------------ | -------------------------------------------------------------- |
| `/`          | Accueil : présentation, projets mis en avant, stack technique  |
| `/projets`   | Tous les projets en détail (objectifs, compétences, résultats) |
| `/a-propos`  | Parcours, façon de travailler et formation                     |

## Stack

- [React 19](https://react.dev)
- [Vite 6](https://vite.dev)
- [React Router 7](https://reactrouter.com) pour la navigation
- [Lucide](https://lucide.dev) (`lucide-react`) pour les icônes
- CSS natif, un fichier par composant
- ESLint pour le lint

## Lancer le projet

Il faut Node.js 18 ou une version plus récente.

```bash
npm install
npm run dev
```

Le site est ensuite accessible sur http://localhost:5173.

## Scripts

| Commande          | Rôle                                         |
| ----------------- | -------------------------------------------- |
| `npm run dev`     | Serveur de développement avec rechargement   |
| `npm run build`   | Build de production dans `dist/`             |
| `npm run preview` | Sert le build de production en local         |
| `npm run lint`    | Vérifie le code avec ESLint                  |

## Structure

```
src/
├── assets/       images importées dans les composants (portrait, visuels)
├── components/   composants (Header, Footer, Hero, Projects…) et leur CSS
├── data/         liste des projets (projects.json)
├── hooks/        hooks partagés (useDialog pour les modales)
├── pages/        pages associées aux routes (Home, About, ProjectsPage)
├── App.jsx       définition des routes
├── main.jsx      point d'entrée
└── index.css     design system : variables et classes partagées

public/
├── images/projects/   visuels des projets (.webp)
└── video/             vidéos des projets
```

## Ajouter un projet

Les projets sont dans [src/data/projects.json](src/data/projects.json). Pour en ajouter un, copier un projet existant et changer son contenu. Les images vont dans `public/images/projects/` et les vidéos dans `public/video/`.

```json
{
  "number": "11",
  "title": "Nom du projet",
  "category": "alternance",
  "type": "Site client · 2026",
  "image": "/images/projects/mon-projet.webp",
  "video": "/video/mon-projet.mp4",
  "description": "Une ou deux phrases de présentation.",
  "href": "https://exemple.com",
  "tags": ["React", "Vite"],
  "details": {
    "Objectifs": "…",
    "Réalisations": "…",
    "Compétences": "…",
    "Perspectives": "…"
  },
  "featured": true
}
```

- `category` : `personnel`, `alternance`, `stage` ou `formation`
- `featured: true` : le projet s'affiche aussi sur la page d'accueil
- `video` : ajoute un bouton « Voir la vidéo » qui l'ouvre dans une modale. Sans `image`, la vidéo sert aussi d'aperçu
- sans `image` ni `video`, la carte affiche le titre en grand sur fond noir
- seuls `number`, `title`, `category`, `type` et `description` sont obligatoires

## Processus de création

Le design est parti de planches d'inspiration repérées en ligne. Ce sont des références, pas mes créations.

### 1. Premières pistes : éditorial en couleur (27 novembre 2026)

Typographie à empattements en très grand, photos de mode, mise en page de magazine, avec des tons rouges et rosés et quelques touches manuscrites.

| | |
| --- | --- |
| ![Grandes lettres SOUL réparties sur quatre colonnes](docs/processus/01-soul.png) | ![Classeur « Work / Archive » avec titres serif et manuscrits](docs/processus/02-work-archive.png) |
| ![Portrait noir et blanc entouré d'annotations manuscrites](docs/processus/03-portrait-manuscrit.png) | ![Planches éditoriales rouge et crème](docs/processus/04-editorial-rouge.png) |

### 2. Direction retenue : noir et blanc (4 décembre 2026)

J'ai gardé l'esprit magazine en abandonnant la couleur : noir et blanc, mots géants rognés, grille stricte et petites légendes en capitales. C'est la base du design system ci-dessous.

| | |
| --- | --- |
| ![Planches « Proposal », « Case study » et « Work examples »](docs/processus/05-proposal.png) | ![Planches « Archive » et « Timeless » en noir et blanc](docs/processus/06-archive-timeless.png) |

## Design system

Un style éditorial en noir et blanc, inspiré des magazines : grands titres rognés, grille de 12 colonnes, petites légendes en capitales. Tout ce qui est partagé est dans [src/index.css](src/index.css).

### Variables

| Variable            | Usage                                                |
| ------------------- | ---------------------------------------------------- |
| `--ink`             | Texte, filets et fonds noirs (`#111`)                |
| `--ink-muted`       | Texte secondaire, légendes (`#6b6b6b`)               |
| `--white`           | Fond de page                                         |
| `--line`            | Filets discrets                                      |
| `--surface-subtle`  | Fond des images pendant le chargement                |
| `--overlay`         | Fond des modales                                     |
| `--shadow-modal`    | Ombre des modales                                    |
| `--font-display`    | DM Serif Text, pour les titres et les accroches      |
| `--font-body`       | DM Sans, pour le texte                               |
| `--font-handwritten`| Nothing You Could Do, pour le logo et les labels du hero |

### Classes partagées

| Classe          | Rôle                                                                     |
| --------------- | ------------------------------------------------------------------------ |
| `.edito-section`| Section avec les marges du site (4 % de chaque côté)                     |
| `.edito-bar`    | Barre de 4 légendes en capitales en haut de section (2 colonnes sur mobile) |
| `.edito-title`  | Mot géant qui occupe toute la largeur                                    |
| `.edito-crop`   | À placer autour d'un `.edito-title` pour rogner le bas des lettres       |
| `.edito-grid`   | Grille de 12 colonnes                                                    |
| `.edito-motto`  | Phrase d'accroche en grand, sur deux lignes                              |
| `.edito-links`  | Petits liens soulignés, empilés et alignés à droite                      |
| `.photo-grain`  | Sur le conteneur d'une image : noir et blanc et grain argentique         |
| `.button`       | Bouton noir, gris au survol                                              |
| `.text-link`    | Lien souligné                                                            |

Une section type :

```jsx
<section className="edito-section">
  <div className="edito-bar">
    <span>Rubrique</span><span>…</span><span>…</span><span>…</span>
  </div>
  <div className="edito-crop">
    <h2 className="edito-title">Titre</h2>
  </div>
  <div className="edito-grid">
    <p className="edito-motto">Une phrase<br />d'accroche.</p>
    {/* placer les blocs avec grid-column */}
  </div>
</section>
```

### Responsive

- **900px** : point de bascule principal. Les blocs de la grille passent sur toute la largeur et la barre de légendes passe sur 2 colonnes
- **480px à 700px** : ajustements pour mobile (header, hero, fenêtres modales)
- Les tailles de texte s'adaptent avec `clamp()` et `vw`, sans palier

## Déploiement

Le site est hébergé sur Netlify : [atelier-sureau.netlify.app](https://atelier-sureau.netlify.app). Chaque pull request génère aussi une prévisualisation.

`npm run build` génère un site statique dans `dist/`, à déposer sur l'hébergement.

Comme le site utilise des routes côté client, l'hébergement doit renvoyer `index.html` pour toutes les URL. Sinon, recharger `/projets` ou `/a-propos` donne une erreur 404.
