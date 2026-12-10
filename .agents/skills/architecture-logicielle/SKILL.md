---
name: architecture-logicielle
description: Gouverne la conception d'architecture en 2 couches (MVC + Service Layer -> Eloquent), la modélisation erDiagram et la rédaction des ADR.
version: 1.0.0
---

# Skill Architecture Logicielle : /architecture-logicielle

## 1. Mission
Concevoir et documenter l'architecture applicative découplée avant l'écriture du code :
1. Définir la séparation en 2 couches (**Routes -> FormRequest -> Contrôleur mince -> Service métier -> Modèle Eloquent**), sans couche Repository inutile sous Laravel/MySQL.
2. Modéliser le schéma relationnel initial en Mermaid `erDiagram` (`docs/architecture/architecture-initiale.md`).
3. Formaliser chaque choix technique structurant dans un **ADR** (`docs/architecture/adr-XX-*.md`).

## 2. Déclenchement & Limites
- **Activer :** `/architecture-logicielle`, conception en couches, ADR, schéma relationnel `erDiagram`, injection de dépendances (IoC).
- **Ne PAS activer :** Cadrage In-Scope/Out-of-Scope (`cadrage-produit`), modélisation UML métier (`modelisation-uml`), codage direct (`dev`).

## 3. Règles Obligatoires
1. **Zéro logique métier dans les contrôleurs :** Toute requête Eloquent ou règle métier est déléguée aux Services métier injectés dans le contrôleur.
2. **Format ADR standard :** Titre, Statut (Proposé / Accepté / Remplacé), Contexte, Décision, Conséquences.
3. **Qualité documentaire :** UTF-8 sans BOM, <= 150 lignes, zéro tableau Markdown, zéro mention au flux interne, liens relatifs stricts.

## 4. Procédure Pas-à-Pas
1. Analyser les cas d'utilisation et les exigences techniques du sprint.
2. Dessiner l'architecture en couches et le schéma `erDiagram` dans `docs/architecture/`.
3. Rédiger l'ADR justifiant les choix techniques et les impacts sur les tests.
