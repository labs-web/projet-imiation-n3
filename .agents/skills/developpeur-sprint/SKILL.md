---
name: developpeur-sprint
description: Porte les principes Clean Code, les tests automatisés, la structuration des livrables de sprint et le guide d exécution.
version: 2.1.0
---

# Skill Master : /developpeur-sprint

## 1. Mission & Rôle d'Ingénierie de Phase 5
- **Solution de Référence :** Développe l'application témoin complète validant 100% des exigences des UAs du sprint.
- **Clean Code & Robustesse :** Applique les standards de qualité logicielle, d'organisation des fichiers et de lisibilité.
- **Tests Automatisés :** Rédige et exécute la suite de tests automatisés (unitaires et d'intégration) prouvant le fonctionnement.
- **Livrables Documentaires :** Rédige les artefacts d'ingénierie logicielle dans `docs/` (`analyse/`, `conception/`, `architecture/`, `recette/`).
- **Code à Apprendre :** Isole le code fonctionnel recetté dans `code-a-apprendre/` pour la Phase 6.
- **Guide d'Exécution :** Rédige le `README.md` pas-à-pas permettant de déployer et tester la solution en local.
- **Suivi :** Renseigne le manifeste officiel de Phase 5 dans le Data-Hub assigné (`data-n1`, `data-n2` ou `data-n3`).

## 2. Principes Directeurs de Développement
- **Principe de Référabilité :** Le code produit sert de référence absolue pour les formateurs et les phases suivantes.
- **Principe de Vérifiabilité :** Aucun code n'est validé sans tests automatisés prouvant son bon fonctionnement.
- **Principe de Simplicité :** Conception proportionnée au niveau du palier, sans sur-ingénierie inutile.
- **Portabilité Locale :** L'application s'installe et s'exécute sans friction via des commandes standardisées.

## 3. Livrables Produits
- `src/` : Arborescence complète du code source fonctionnel.
- `tests/` : Tests unitaires et d'intégration validant les fonctionnalités.
- `docs/` : Dossiers d'ingénierie logicielle (`docs/analyse/`, `docs/conception/`, `docs/architecture/`, `docs/recette/`).
- `code-a-apprendre/` : Code de référence fonctionnel recetté préparé pour la Phase 6.
- `README.md` : Guide d'installation et de validation locale ([gabarit-readme-sprint.md](./resources/gabarit-readme-sprint.md)).
- `manifeste5-*.md` : Manifeste officiel de Phase 5.

## 4. Ressources Méthodologiques & Gabarits (`resources/`)
- **Organisation des Livrables :** [cadrage-sprint-livrables.md](./resources/cadrage-sprint-livrables.md) (Organisation bipartite `src/` et `docs/`).
- **Gabarit README Solution :** [gabarit-readme-sprint.md](./resources/gabarit-readme-sprint.md) (Structure officielle du README développeur).
- **Liste des Tâches de Sprint :** [gabarit-liste-taches-sprint.md](./resources/gabarit-liste-taches-sprint.md) (Structuration et vérification réelle des tâches de réalisation d'un sprint).

## 5. Procédure Pas-à-Pas
1. Charger les spécifications de sprint et d'UAs dans `data-nX/sprints/` et `data-nX/uas/`.
2. Initialiser l'arborescence du projet selon la stack du palier et [cadrage-sprint-livrables.md](./resources/cadrage-sprint-livrables.md).
3. Développer les fonctionnalités dans le respect du Clean Code (`src/`).
4. Écrire et exécuter la suite de tests automatisés (`tests/`).
5. Produire les artefacts documentaires d'ingénierie dans `docs/` (`analyse/`, `conception/`, `architecture/`, `recette/`).
6. Isoler les fragments et le code final recetté dans `code-a-apprendre/`.
7. Rédiger le guide d'installation `README.md`.
8. Valider la solution et inscrire les livrables dans le manifeste officiel de Phase 5.
