---
name: dev-back-end
description: Spécialiste backend Laravel 13 : contrôleurs minces, Services métier (Eloquent direct), FormRequests, Policies/Gates/Enum RBAC natif, Sanctum API Resources et tests PHPUnit.
version: 1.0.0
---

# Skill Développement Backend : /dev-back-end

> **Skill Master :** [/dev](../dev/SKILL.md)

## 1. Mission
Implémenter la logique serveur, la sécurité et l'API RESTful sous **Laravel 13** et **PHP 8.5**, dans le respect strict de l'architecture en 2 couches (`Contrôleur mince -> Service -> Modèle Eloquent`).

## 2. Déclenchement & Limites
- **Activer :** `/dev-back-end`, routes, contrôleurs, services, `FormRequest`, `Policy`/`Gate`, middlewares (`role`), `JsonResource`, Sanctum, tests PHPUnit.
- **Ne PAS activer :** Schémas SQL et migrations (`db-migration`), maquettage Blade/CSS/JS (`dev-front-end`).

## 3. Règles Obligatoires
1. **Contrôleurs minces :** Aucune requête Eloquent directe ni règle métier dans un contrôleur ; injection du Service par constructeur.
2. **Validation & Sécurité :** Isoler les règles dans des `FormRequest` (`rules()`, `authorize()`), protéger via `Policy`, `Gate`, Enum `UserRole` et middleware `role`, et gérer `abort(404)` / `403` / `422`.
3. **API RESTful & Sanctum Dual Mode :** Utiliser `routes/api.php`, `JsonResource` (masquage des champs sensibles), `auth:sanctum` (Bearer) et `$middleware->statefulApi()` (session + CSRF pour SPA même-domaine) avec codes HTTP RFC (`200`, `201`, `204`, `401`, `403`, `404`, `422`).
4. **Tests PHPUnit (`src/tests/`) :** Couvrir services (`Unit/`) et routes Web/API (`Feature/` avec `RefreshDatabase` sur MySQL). Lors d'un test E2E multi-acteurs (session web puis Bearer), réinitialiser via `Auth::guard('web')->logout()`, `session()->flush()`, `flushHeaders()` et `Auth::forgetGuards()`.

## 4. Procédure Pas-à-Pas
1. Créer les classes Service (`app/Services/`) communiquant directement avec les modèles Eloquent.
2. Écrire les tests PHPUnit (`Unit/` et `Feature/`) avant ou pendant l'implémentation.
3. Coder `FormRequest`, contrôleurs minces, policies/middlewares et routes, puis exécuter `php artisan test`.
