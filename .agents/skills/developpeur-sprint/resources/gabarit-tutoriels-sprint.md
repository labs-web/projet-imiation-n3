# Gabarit : 9 Tutoriels Chronologiques d'un Sprint (`tuto-to-sprint/sprintX/`)

Après confirmation explicite du concepteur sur un sprint terminé, générer **9 tutoriels pédagogiques** dans l'**ordre réel d'exécution du sprint** (`data-realisation-n3/tuto-to-sprint/sprintX/`), destinés aux **apprenants débutants** :
1. `01-scrum-planning.md` : Début Scrum — Sprint Planning, Sprint Goal, sélection des User Stories, découpage en tâches et DoD.
2. `02-analyse.md` : Analyse — Cadrage/Empathie/Backlog (S0) ou critères d'acceptation et ajustements utilisateurs (S1+).
3. `03-architecture.md` : Architecture — Stack/environnement (S0) ou architecture 2 couches, `erDiagram` et ADR.
4. `04-conception.md` : Conception — UI Kit, User Flow, diagrammes UML (`usecase-beta`, `classDiagram`) et maquettes HTML.
5. `05-database-migration-seeder.md` : Base de données — Configuration MySQL, migrations, modèles Eloquent, factories et seeders.
6. `06-back-end.md` : Back-End — Services, Policies, `FormRequest`, contrôleurs minces et routes.
7. `07-front-end.md` : Front-End — Layouts Blade, vues, Tailwind CSS, Preline UI et Alpine.js.
8. `08-tests.md` : Tests — Tests Unit et Feature PHPUnit sur MySQL de test (`RefreshDatabase`).
9. `09-scrum-cloture.md` : Fin Scrum — Audit DoD, préparation Discovery `N+1`, tests Design Thinking, Sprint Review (`GO`/`NO-GO`) et Rétrospective.

## Structure Pédagogique de Chaque Tutoriel
1. **Prérequis & Objectif :** Ce qui existe déjà et ce que l'apprenant va construire.
2. **Notions Clés (Définitions pour débutants) :** Expliquer avec des mots simples chaque concept nouveau utilisé dans l'étape.
3. **Application Pas-à-Pas (Expliquée) :**
   - Montrer **uniquement les fichiers ajoutés ou modifiés** depuis le sprint précédent.
   - Avant chaque bloc de code, expliquer **pourquoi** on l'écrit et **comment** il fonctionne en interne (ex. stockage SHA-256 `ID|plainTextToken` dans `personal_access_tokens`, Bearer vs `statefulApi()` CSRF, Enum + `Gate` + middleware `role`).
   - Commenter les lignes importantes pour guider un débutant.
4. **Commandes & Vérification :** Commandes CLI exactes (`php artisan ...`, `npm run build`, `php artisan test`) et résultat attendu.

## Contraintes Qualité
- Français niveau A2 technique, UTF-8 sans BOM, <= 150 lignes par fiche, zéro tableau Markdown, zéro case à cocher, zéro mention au flux interne, liens relatifs stricts.
- Intégrer la recette E2E finale (`EndToEndJourneyTest`) et la vérification des caches Artisan dans le dernier sprint fonctionnel sans créer de jalon séparé artificiel.
