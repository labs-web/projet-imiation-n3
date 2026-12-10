---
trigger: always_on
---

# Règle Technique : Stack Applicative Palier N3 (Professionnaliser)

## 1. Stack Technique Obligatoire
- **Framework & Runtime :** PHP 8.3+ (PHP 8.5 local pour pédagogie), Laravel 13.
- **Architecture :** Clean Architecture en couches découplées (Contrôleurs minces, Form Requests, Services).
- **Frontend :** Gabarits Blade, Alpine.js, Tailwind CSS.
- **Persistance :** MySQL 8.0 exclusivement (dev et tests via `.env.testing`), ORM Eloquent, Migrations déclaratives versionnées.
- **Coexistence Multi-PHP :** Isoler PHP 8.5 par session terminal (`use-php85.ps1`) sans modifier Apache PHP 8.2.
- **APIs :** RESTful normalisées, API Resources JSON, authentification Sanctum.
- **Contrôle d'accès :** 100 % Laravel natif (Policies, Gates, Enum `UserRole` et middleware `role`), sans package RBAC externe.
- **Qualité & Tests :** TDD strict (Red-Green-Refactor), PHPUnit / Pest (tests unitaires et feature).
- **Décisions Techniques :** Formalisation obligatoire par ADR (Architecture Decision Records).

## 2. Référence d'Architecture Détaillée
L'implémentation complète de l'architecture logicielle Laravel et la démarche TDD sont spécifiées dans :  
👉 [architecture-application-n3.md](../resources/architecture-application-n3.md)
