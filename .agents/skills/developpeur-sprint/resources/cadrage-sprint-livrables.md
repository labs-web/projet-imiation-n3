# Guide Méthodologique : Réalisation de Sprint & Organisation des Livrables

> **Référence SSOT :** Règle de gouvernance [06-pedagogie.md](../../../rules/06-pedagogie.md)  
> **Principe :** Spécification du starter technique et organisation des livrables par phases du processus de développement logiciel.

---

## 1. Intrants et Starter Technique du Sprint

Pour chaque sprint d'apprentissage, le développeur de sprint s'appuie sur le starter technique opérationnel :
- **`dossier-depart/` :** Socle de départ (dépendances configurées, base de données amorcée, squelette applicatif prêt à l'emploi).
- **Fiche de Spécification de Sprint :** Objectifs incrémentaux, UAs mobilisées et critères d'acceptation observables définis en Phase 4 (`sprint-[N].md`).

---

## 2. Organisation Bipartite des Livrables Produits

La réalisation du sprint produit deux catégories étanches de livrables :

### 2.1. Livrables de Code Source
- **Code Applicatif Exécutable :** Situé directement dans les répertoires sources de l'application (`src/` : contrôleurs, modèles, services, vues, routes, tests, migrations).
- **Code à Apprendre (`code-a-apprendre/`) :** Ensemble du code final fonctionnel et recetté du sprint, servant d'étalon didactique pour la production des tutoriels aval (Phases 6 et 7).

### 2.2. Livrables Documentaires & Théoriques (`docs/`)
- Les artefacts de conception et d'ingénierie (documents sans code exécutable) sont hébergés dans le dossier **`docs/`** de réalisation du sprint.
- **Organisation par Phases du Processus :** Ces livrables sont classés selon les grandes étapes du cycle de développement logiciel :
  - `docs/analyse/` : Cadrage du besoin, personas, scénarios d'usage.
  - `docs/conception/` : Modélisation des données (MCD/MLD) et diagrammes de classes UML.
  - `docs/architecture/` : Décisions d'architecture traçables (ADR), diagrammes de séquence Mermaid.
  - `docs/recette/` : Plans de tests, grilles de validation et procès-verbaux de recette.
- Cette organisation privilégie la logique du cycle d'ingénierie logicielle plutôt qu'un découpage rigide par mini-codes de domaine.
- **Rapport Modulaire (`rapport/`) :** Numéroter les chapitres dans `rapport/chapitres/` (`01-...`, `02-...`) en plaçant la conclusion en dernier numéro afin que la concaténation (`concat-chapitres.js`) reste ordonnée ; citer les chemins de livrables en code inline dans les chapitres pour éviter les liens relatifs cassés après compilation.

---

## 3. Règle de Non-Substitution des Rôles

- **Agent de Phase 4 (`agent-concepteur-uas-sprints-nX`) :** Spécifie le carnet de sprint, calibre la charge cognitive sous validation du concepteur, structure les UAs et définit le cahier des charges des livrables attendus dans `docs/`.
- **Agent de Phase 5 (`agent-developpeur-sprint-nX`) :** Développe l'application de référence (`src/`), implémente la suite de tests (`tests/`), isole le code recetté dans `code-a-apprendre/` et produit les livrables documentaires associés dans `docs/`.
