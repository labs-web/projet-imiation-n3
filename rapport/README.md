# Dossier du Rapport de Projet (`rapport/`)

Ce dossier héberge le rapport technique et académique du projet Blog des lauréats.

## 1. Organisation modulaire
Le rapport est découpé en chapitres indépendants dans le sous-dossier `chapitres/` pour faciliter la rédaction progressive :
- `chapitres/01-introduction.md` : Contexte, objectifs et démarche méthodologique.
- `chapitres/02-cadrage-et-stack.md` : Planification du Sprint 0, cadrage et stack technique.
- `chapitres/03-analyse-usagers-et-backlog.md` : Rapport d'empathie, Personas, Vision Produit et Backlog MoSCoW.
- `chapitres/04-conception-et-maquette.md` : UI Kit, User Flow et maquette interactive d'accueil.
- `chapitres/05-validation-et-cloture-sprint0.md` : Sprint Review 0, tests utilisateurs, Go/No-Go et Rétrospective 0.
- `chapitres/06-conclusion.md` : Bilan du Sprint 0 et perspectives vers le Sprint 1.

## 2. Compilation automatique
Le fichier unique consolidé `rapport-blog.md` est généré automatiquement à partir des chapitres à l'aide d'un script Node.js :
- Script : `concat-chapitres.js`
- Commande directe : `node concat-chapitres.js`
- Ou via npm : `npm run build`

## 3. Guide de rédaction
- Rédiger ou modifier les chapitres dans le sous-dossier `chapitres/`.
- Chaque fichier de chapitre doit commencer par son titre de niveau 1 (`# Chapitre N : ...`).
- Lancer le script de compilation après chaque modification pour mettre à jour `rapport-blog.md`.
- Respecter les règles générales : zéro tableau Markdown, liens relatifs et français professionnel.
