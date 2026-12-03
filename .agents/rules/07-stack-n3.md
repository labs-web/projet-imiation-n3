---
trigger: always_on
---

# Règle Technique : Stack Applicative Palier N3 (Professionnaliser)

## 1. Stack Technique Obligatoire
- **Framework & Runtime :** PHP 8.2+, Laravel.
- **Architecture :** Clean Architecture en couches découplées (Contrôleurs minces, Form Requests, Services).
- **Frontend :** Gabarits Blade, Alpine.js, Tailwind CSS.
- **Persistance :** MySQL, ORM Eloquent, Migrations déclaratives versionnées.
- **APIs :** RESTful normalisées, API Resources JSON, authentification Sanctum.
- **Qualité & Tests :** TDD strict (Red-Green-Refactor), PHPUnit / Pest (tests unitaires et feature).
- **Décisions Techniques :** Formalisation obligatoire par ADR (Architecture Decision Records).

## 2. Référence d'Architecture Détaillée
L'implémentation complète de l'architecture logicielle Laravel et la démarche TDD sont spécifiées dans :  
👉 [architecture-application-n3.md](../resources/architecture-application-n3.md)
