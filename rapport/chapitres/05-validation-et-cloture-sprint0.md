# Chapitre 5 : Validation en Sprint Review 0 et Clôture Agile

Ce chapitre retrace la démonstration de la maquette, les tests d'utilisabilité utilisateurs, la décision Go/No-Go et le bilan de rétrospective.

---

## 1. Déroulement de la Sprint Review 0

La revue s'est tenue devant le Product Owner (Groupe 1) avec l'appui du diaporama `presentations/presentation-sprint0.md` et du prototype `docs/conception/maquettes/index.html` (`sprints/pv-review-0.md`).
Cinq scénarios ont été démontrés en direct :
- Chargement rapide de la *Hero Section* et lisibilité du message d'accueil.
- Filtrage instantané par catégorie avec Alpine.js et réinitialisation via "Tous".
- Recherche textuelle en direct sur les titres et thèmes d'articles.
- Ouverture et fermeture de la modale de lecture d'article (*Sara Benjelloun*).
- Basculement responsive en largeur mobile (375px) et ouverture du menu hamburger.

---

## 2. Tests d'Utilisabilité Utilisateurs et Audit DoD

Quatre utilisateurs cibles (3 apprenants et 1 lauréat) ont testé la maquette en autonomie :
- **Compréhension immédiate :** 4 sur 4 comprennent la vocation du blog dès l'arrivée.
- **Interaction et recherche :** 4 sur 4 utilisent les filtres et la modale sans hésitation ni erreur.
- **Ergonomie mobile :** 4 sur 4 valident la lisibilité à 375px sans défilement horizontal.

L'audit de la **Definition of Done** confirme **6 sur 6 critères conformes** (HTML/CSS autonome, responsive, zéro erreur JS, contrastes WCAG AA, alignement documentaire, approbation PO).

---

## 3. Décision Collégiale Go / No-Go

Les 4 User Stories engagées (`US-01`, `US-02`, `US-03`, `US-08`, soit **11 Story Points**) sont acceptées à 100%.
Le Product Owner prononce la décision officielle **GO !** autorisant le passage au **Sprint 1**.

---

## 4. Bilan de la Rétrospective 0

La rétrospective (`sprints/retrospective-0.md`) acte trois engagements d'amélioration continue pour le Sprint 1 :
- **Architecture 2 couches stricte :** isoler toute la logique métier dans des classes `Service` et garder les contrôleurs HTTP sous 50 lignes.
- **Approche Test-First (TDD léger) :** écrire un test fonctionnel Laravel (`php artisan test`) pour chaque route créée.
- **Commits atomiques clairs :** associer un commit conventionnel (`feat:`, `docs:`, `test:`) à chaque étape validée sous validation humaine.
