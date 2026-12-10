# Spécification d'Architecture Applicative : Palier N1 (Programmer)

Ce document constitue la ressource de référence décrivant l'organisation technique et les patrons de conception logicielle du Palier N1.

---

## 1. Style Architectural & Découpage Modulaire
- **Paradigme :** Programmation modulaire, impérative et événementielle.
- **Séparation Stricte des Préoccupations (SoC) :**
  - **Structure (HTML5) :** Balises sémantiques pures (`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, `<footer>`).
  - **Présentation (CSS3) :** Feuilles de style isolées, design responsive mobile-first via Flexbox et CSS Grid.
  - **Comportement (JavaScript ES6+) :** Logique applicative découpée en modules fonctionnels indépendants.

---

## 2. Organisation du Code & Manipulation du DOM
1. **Accès et Écouteurs DOM :**
   - Sélection ciblée d'éléments via `document.querySelector` et `document.querySelectorAll`.
   - Attachement d'événements exclusivement par `element.addEventListener('click', handler)`.
   - Proscription stricte du code JavaScript injecté dans les attributs HTML (aucun `onclick`, `onchange`, etc.).
   - Proscription stricte des styles en ligne (`style="..."`).
2. **Gestion Asynchrone & APIs :**
   - Utilisation systématique de l'API native `Fetch` combinée aux mots-clés `async` / `await`.
   - Traitement des données structurées au format JSON.
   - Encapsulation des requêtes HTTP dans des fonctions de service réutilisables avec blocs `try` / `catch`.
3. **Persistance des Données :**
   - Modélisation relationnelle élémentaire (tables relationnelles avec clés primaires et étrangères).
   - Requêtes SQL standardisées (opérations CRUD : `SELECT`, `INSERT`, `UPDATE`, `DELETE`).

---

## 3. Standards de Robustesse & Hygiène de Développement
- **Validation Côté Client :** Vérification systématique de la conformité des formulaires avant soumission.
- **Gestion des Retours Utilisateur :** États d'attente (loaders), gestion visuelle des erreurs réseau et messages de confirmation explicites.
- **Portabilité Universelle Pure :** 100% des imports et liens de fichiers en chemins relatifs stricts (`./`, `../`). Encodage UTF-8 sans BOM.
