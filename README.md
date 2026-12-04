# Portfolio de Morgane Bourdillon

Mon portfolio de développeuse web : une présentation de mon parcours et une sélection de projets réalisés en formation et en entreprise.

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
- [React Icons](https://react-icons.github.io/react-icons/) pour les icônes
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
├── assets/       images et vidéos
├── components/   composants (Header, Footer, Hero, Projects…) et leur CSS
├── data/         liste des projets (projects.json)
├── pages/        pages associées aux routes (Home, About, ProjectsPage)
├── App.jsx       définition des routes
├── main.jsx      point d'entrée
└── index.css     styles globaux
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
- seuls `number`, `title`, `category`, `type` et `description` sont obligatoires

## Design system

Les couleurs, typos et composants communs sont dans [src/index.css](src/index.css).

- **Couleurs** : `--olive` (rouge), `--sand`, `--coffee`, `--white`
- **Typos** : `--font-display` (DM Serif Text) pour les titres, `--font-body` (DM Sans) pour le texte
- **Coin intercalaire** : `border-radius: var(--corner)` arrondit tout sauf le coin en haut à droite (photos, cartes, modales). `--corner-small` pour les petits éléments
- **Bouton** : `className="button"`, arrondi café, rouge au survol
- **Lien** : `className="text-link"`, souligné en rouge
- **Pastille** : `className="chip"` sur fond sable, `chip chip-glass` en verre dépoli sur une photo
- **Modale** : fond `--overlay`, ombre `--shadow-modal`

## Déploiement

`npm run build` génère un site statique dans `dist/`, à déposer sur l'hébergement.

Comme le site utilise des routes côté client, l'hébergement doit renvoyer `index.html` pour toutes les URL. Sinon, recharger `/projets` ou `/a-propos` donne une erreur 404.
