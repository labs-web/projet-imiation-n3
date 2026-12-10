---
name: dev
description: Skill Master de développement applicatif Laravel 13 : orchestre Clean Architecture, discipline TDD (PHPUnit), sécurité et délègue vers db-migration, dev-back-end et dev-front-end.
version: 1.0.0
---

# Skill Master Développement : /dev

## 1. Mission
Orchestrer l'implémentation complète d'un incrément applicatif Laravel 13 + MySQL 8.0 sous discipline **TDD (Red-Green-Refactor)** :
1. **Couche Données :** Déléguer à [/db-migration](../db-migration/SKILL.md) (migrations, modèles Eloquent, Enums, factories, seeders).
2. **Couche Backend & API :** Déléguer à [/dev-back-end](../dev-back-end/SKILL.md) (contrôleurs minces, services Eloquent directs, validation, sécurité, API REST, PHPUnit).
3. **Couche Frontend :** Déléguer à [/dev-front-end](../dev-front-end/SKILL.md) (vues Blade, Tailwind CSS v4, Preline UI, Alpine.js).

## 2. Déclenchement & Limites
- **Activer :** `/dev`, implémentation technique complète d'une User Story ou tranche verticale Laravel 13.
- **Ne PAS activer :** Cérémonies Scrum (`scrum-sprint-*`), conception UML/ADR amont (`modelisation-uml`, `architecture-logicielle`).

## 3. Règles Inviolables
1. **Environnement PHP 8.5 isolé :** Utiliser `C:\php_8.5` sans modifier Apache (`C:\php`), avec MySQL 8.0 (`blog_laureats` et `blog_laureats_test`).
2. **Dossier de tests natif :** Écrire tous les tests PHPUnit dans `src/tests/` (`Unit/` et `Feature/`) avec `RefreshDatabase`.
3. **Discipline TDD :** Rédiger le test (Red), implémenter le code minimal (Green), refactoriser sans régression (Refactor).
4. **Validation systématique :** Exécuter `php artisan test` et `npm run build` avant de déclarer une tâche terminée.

## 4. Procédure Pas-à-Pas
1. Lire les spécifications du sprint (`sprints/sprint-N.md`), les maquettes et l'architecture.
2. Exécuter dans l'ordre : `/db-migration` -> tests `/dev-back-end` (Red) -> code `/dev-back-end` & `/dev-front-end` (Green) -> Refactoring.
3. Vérifier `php artisan migrate:fresh --seed`, `php artisan test` et `npm run build`.
