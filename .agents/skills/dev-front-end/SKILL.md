---
name: dev-front-end
description: Spécialiste frontend Laravel 13 - gabarits Blade sémantiques, composants réutilisables, Tailwind CSS v4, Preline UI, Alpine.js et accessibilité WCAG AA.
version: 1.0.0
---

# Skill Développement Frontend : /dev-front-end

> **Skill Master :** [/dev](../dev/SKILL.md)

## 1. Mission
Intégrer des interfaces web responsives, accessibles et réactives avec **Blade**, **Tailwind CSS v4**, **Preline UI** et **Alpine.js**.

## 2. Déclenchement & Limites
- **Activer :** `/dev-front-end`, vues Blade, layouts, composants UI, Tailwind CSS, Preline UI, Alpine.js, pages d'erreurs (`404`, `403`).
- **Ne PAS activer :** Logique métier ou requêtes base de données (`dev-back-end`, `db-migration`).

## 3. Règles Obligatoires
1. **Respect du Design System :** Appliquer les tokens et composants définis dans `docs/conception/ui-kit.md`.
2. **Blade propre & sécurisé :** Utiliser un layout maître (`layouts/app.blade.php`), composants `<x-...>`, échappement `{{ }}` (anti-XSS) et directives `@csrf` / `@can`.
3. **Alpine.js modulaire & rendu hybride SSR/SPA :** Isoler `fetch()`/`URLSearchParams`/`X-CSRF-TOKEN` (`credentials: 'same-origin'`) dans `resources/js/services/`, l'état réactif dans `resources/js/components/` (`Alpine.data()` dans `app.js`, zéro JS métier en ligne dans Blade), et conserver le HTML Blade SSR initial (`x-show="!ready"` / `!hasLoadedSpa`).
4. **Accessibilité & Responsive :** Mobile-first (1 -> 2 -> 3 colonnes), contraste WCAG AA et `aria-label` sur les boutons icônes.

## 4. Procédure Pas-à-Pas
1. Vérifier les maquettes et l'UI Kit (`docs/conception/`).
2. Structurer le layout maître (`<meta name="csrf-token">`, directives `@can`) et les composants Blade/Alpine dans `src/resources/views/` et `src/resources/js/`.
3. Compiler avec `npm run build` et vérifier le rendu via les Feature Tests Blade (`assertSee`, `assertStatus`).
