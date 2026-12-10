# Guide : Diagramme de Cas d'Utilisation en Mermaid.js (12.0.0+)

Depuis **Mermaid 12.0.0**, les diagrammes de cas d'utilisation natifs utilisent le mot-clé **`usecase-beta`**.
Référence officielle : `https://mermaid.js.org/syntax/usecase.html`

## 1. Structure de Base
- Commencer le bloc par `usecase-beta` sur la première ligne.
- Définir éventuellement l'orientation avec `direction LR` (gauche à droite) ou `direction TB` (haut en bas).
- Écrire chaque instruction sur sa propre ligne.

## 2. Acteurs (`actor`) et Frontière Système (`systemBoundary`)
- Déclarer un acteur : `actor NomId("Libellé affiché")`.
- Regrouper les cas d'utilisation du système dans un bloc `systemBoundary "Nom du Système" ... end`.
- Déclarer chaque cas d'utilisation : `UC1("Libellé du cas d'utilisation")`.

## 3. Relations UML Standard
- **Association acteur → cas d'utilisation :** `NomActeur --> UC1`
- **Inclusion obligatoire (`<<include>>`) :** `UC1 ..> UC2 : <<include>>`
- **Extension optionnelle (`<<extend>>`) :** `UC3 ..> UC1 : <<extend>>`
- **Généralisation (héritage entre acteurs ou cas) :** `ActeurParent <|-- ActeurEnfant : Generalization`

## 4. Exemple Appliqué (*Blog des Lauréats*)
```mermaid
usecase-beta
direction LR

actor Visiteur("Visiteur / Apprenant")
actor Laureat("Lauréat")
actor Admin("Modérateur / Admin")

Visiteur <|-- Laureat : Generalization
Visiteur <|-- Admin : Generalization

systemBoundary "Blog des Lauréats"
    UC1("Consulter et filtrer les articles")
    UC2("Lire un article complet")
    UC3("S'authentifier")
    UC4("Rédiger un article avec tags")
    UC5("Gérer les catégories (/admin/categories)")
end

Visiteur --> UC1
Visiteur --> UC2
Laureat --> UC4
Admin --> UC5

UC4 ..> UC3 : <<include>>
UC5 ..> UC3 : <<include>>
```

## 5. Règles Qualité
- Ne jamais mettre de balises HTML (`<br/>`, `<b>`) dans les libellés.
- Garder des intitulés génériques orientés besoin utilisateur.
- Relier chaque `UC` aux User Stories du backlog dans une liste à puces sous le diagramme.
