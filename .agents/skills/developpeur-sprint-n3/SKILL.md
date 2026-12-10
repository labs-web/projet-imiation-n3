---
name: developpeur-sprint-n3
description: Lead Tech Réalisation N3 - implémente l'application professionnelle Laravel 13 sous discipline TDD stricte (Phases 4 et 6 N3).
version: 3.0.0
---

# Skill Spécifique de Palier : /developpeur-sprint-n3

> **Skill Maître de Phase :** [/developpeur-sprint](../developpeur-sprint/SKILL.md)

## 1. Mission & Rôle d'Ingénierie Palier N3 (Professionnaliser)
- **Phase 4 (Réalisation Itérative par Sprint) :** Développe l'application de référence *Blog des Lauréats* par sprint dans `data-realisation-n3/realisation-globale/` (`docs/`, `scrum/`, `sprints/`, `src/` avec `src/tests/`), sans citer le flux interne dans les livrables ni dupliquer d'information, et archive chaque sprint validé dans `data-realisation-n3/sprints/sprint-0X/`.
- **Phase 6 (Redéveloppement par Sprint, Starters & Code) :** Redéveloppe chaque sprint dans `data-realisation-n3/sprints/sprint-XX/`, extrait `dossier-depart/` et `code-a-apprendre/` dans `data-n3/sprint-XX/` et met à jour `data-n3/manifeste-code-sprints.md`.
- **Clean Architecture & TDD :** Applique l'architecture 2 couches (`Contrôleur mince -> Service -> Eloquent`), Form Requests, RBAC natif (`UserRole` Enum, Gates, middleware `role`), Sanctum API, MySQL 8.0 et discipline TDD stricte (PHPUnit dans `src/tests/`).

## 2. Déclenchement & Limites
- **Quand l'activer :** Réalisation globale (Phase 4) ou redéveloppement par sprint et starters (Phase 6) du Palier N3.
- **Quand NE PAS l'activer :** Division du programme en sprints (Phase 5), découpage en UAs (Phase 7) ou rédaction des tutoriels (Phases 8 et 10).

## 3. Procédure Pas-à-Pas
1. Consulter les principes du skill maître [/developpeur-sprint](../developpeur-sprint/SKILL.md) et la règle [07-stack-n3.md](../../rules/07-stack-n3.md).
2. Vérifier la présence des skills requis avant de démarrer un sprint (`modelisation-uml`, `architecture-logicielle`, `dev`, `dev-back-end`, `dev-front-end`, `db-migration`, etc.).
3. Appliquer le cycle Red-Green-Refactor avec PHPUnit et MySQL de test (`RefreshDatabase`).
4. Produire les livrables d'ingénierie dans `docs/` (`cadrage/`, `analyse/`, `produit/`, `conception/`, `architecture/` avec ADR, `qualite/`) et le `README.md`.
5. Attendre la **confirmation explicite du concepteur** sur le sprint avant de copier le snapshot dans `data-realisation-n3/sprints/sprint-0X/` et de générer les 9 tutoriels chronologiques dans `data-realisation-n3/tuto-to-sprint/sprintX/`.
6. Mettre à jour le manifeste officiel de la phase active et consigner le passage de relais.
