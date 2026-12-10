---
name: db-migration
description: Spécialiste persistance MySQL 8.0 et Eloquent Laravel 13 : migrations versionnées, clés étrangères, index, modèles Eloquent, Enums PHP, factories et seeders.
version: 1.0.0
---

# Skill Base de Données & Migrations : /db-migration

> **Skill Master :** [/dev](../dev/SKILL.md)

## 1. Mission
Concevoir et maintenir le schéma relationnel **MySQL 8.0** et la couche **Eloquent ORM** sous Laravel 13.

## 2. Déclenchement & Limites
- **Activer :** `/db-migration`, migrations, tables pivots, index, modèles Eloquent, relations, scopes, Enums de statut, factories, seeders.
- **Ne PAS activer :** Contrôleurs, routes ou validation HTTP (`dev-back-end`).

## 3. Règles Obligatoires
1. **MySQL 8.0 exclusif :** Aucune dépendance SQLite ; compatibilité vérifiée sur `blog_laureats` et `blog_laureats_test`.
2. **Intégrité référentielle stricte :** Clés étrangères explicites (`cascadeOnDelete()` ou `restrictOnDelete()` selon les règles métier) et index sur colonnes filtrées (`slug`, `status`, `published_at`).
3. **Modèles Laravel 13 :** Attributs `#[Fillable([...])]` / `#[Hidden([...])]`, méthode `casts()`, relations typées (`belongsTo`, `hasMany`, `belongsToMany`) et scopes locaux (`published()`, `search()`).
4. **Factories & Seeders :** Fournir des états (`published()`, `draft()`) et des données réalistes reproductibles.

## 4. Procédure Pas-à-Pas
1. Vérifier le modèle de données (`docs/architecture/` ou `docs/conception/`).
2. Créer les migrations, Enums (`app/Enums/`), modèles (`app/Models/`), factories et seeders.
3. Exécuter `php artisan migrate:fresh --seed` et `php artisan migrate:fresh --seed --env=testing`.
