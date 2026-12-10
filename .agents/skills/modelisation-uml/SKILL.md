---
name: modelisation-uml
description: Gouverne la modélisation UML déclarative en syntaxe Mermaid.js (contexte, cas d'utilisation, classes, états-transitions, séquences et RBAC).
version: 1.0.0
---

# Skill Modélisation UML : /modelisation-uml

## 1. Mission
Produire des modèles UML clairs, versionnables en Markdown avec **Mermaid.js**, sans redondance avec les autres livrables :
1. **Contexte & Cas d'utilisation :** Frontières du système, acteurs et cas d'usage macro (`docs/conception/uml-contexte-usecases.md`).
2. **Domaine & Relations :** Diagramme de classes et relations `1:N` / `N:N` (`docs/conception/uml-classes-*.md`).
3. **Dynamique & Sécurité :** Machines à états (`stateDiagram-v2`), séquences HTTP/API et matrice RBAC.

## 2. Déclenchement & Limites
- **Activer :** `/modelisation-uml`, modélisation UML, diagramme de contexte, cas d'utilisation, classes, états-transitions ou séquence.
- **Ne PAS activer :** Rédaction d'ADR ou choix d'architecture en couches (`architecture-logicielle`), écriture de code Laravel (`dev`).

## 3. Règles Obligatoires
1. **Syntaxe Mermaid pure :** Utiliser exclusivement des blocs ````mermaid` (`usecase-beta` pour les cas d'utilisation selon [diagramme-cas-utilisation-mermaid.md](./resources/diagramme-cas-utilisation-mermaid.md), `flowchart`, `classDiagram`, `stateDiagram-v2`, `sequenceDiagram`).
2. **Zéro tableau Markdown :** Privilégier les diagrammes et listes à puces simples (`- `).
3. **Traçabilité :** Relier les cas d'utilisation aux User Stories du backlog et utiliser des intitulés génériques clairs.
4. **Encodage & Compacité :** UTF-8 sans BOM, <= 150 lignes, chemins relatifs stricts et zéro mention au flux interne.

## 4. Procédure Pas-à-Pas
1. Lire les User Stories cibles (`scrum/product-backlog.md`) et les personas (`docs/analyse/personas.md`).
2. Identifier les acteurs, entités, relations ou transitions d'états concernés par le sprint.
3. Rédiger le document UML en Mermaid.js et vérifier la syntaxe sans balises HTML dans les labels.
