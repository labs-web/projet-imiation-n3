# Spécification d'Architecture Applicative : Palier N3 (Professionnaliser)

Ce document constitue la ressource de référence décrivant l'architecture en couches Clean Architecture et la discipline TDD sous **Laravel 11** pour le Palier N3.

---

## 1. Architecture en Couches Découplées sous Laravel 11

```mermaid
flowchart TD
    Client["Client HTTP / SPA"] -->|Requête HTTP| Routing["Routage Laravel (routes/web.php, api.php)"]
    Routing --> FormRequest["Form Request (Validation & Autorisation)"]
    FormRequest --> Controller["Contrôleur Mince (Presentation Layer)"]
    Controller -->|Appel Service| Service["Service Métier (Application Layer)"]
    Service -->|Injection IoC / Contrat| Repository["Contrat / Interface de Dépôt"]
    Repository --> EloquentModel["Modèle Eloquent & Migrations (Domain/Infrastructure)"]
    EloquentModel --> DB[(Base de Données Relationnelle)]
    Controller -->|API Resource / Blade| Response["Réponse JSON ou Vue Blade/Alpine"]
```

---

## 2. Découpage et Responsabilités des Couches

### A. Couche Présentation & Transport
- **Contrôleurs HTTP Minces :**
  - Rôle strict : orchestration des flux. Délégation immédiate de l'exécution vers la couche Service métier.
  - Zéro calcul métier lourd ni requêtes Eloquent directes au sein des contrôleurs.
- **Form Requests Dédiées :**
  - Isolation de 100% des règles de validation d'entrée (`rules()`) et des permissions (`authorize()`).
  - Les contrôleurs reçoivent des données déjà validées et typées (`$request->validated()`).
- **Frontend & Composants :**
  - Gabarits modulaires Blade avec directives d'héritage et composants réutilisables.
  - Réactivité et dynamisme léger via Alpine.js et styles utilitaires Tailwind CSS.

### B. Couche Métier (Domain & Application Services)
- **Classes Service Métier :**
  - Encapsulent 100% de la logique métier, calculs, orchestration transactionnelle et événements métier.
  - Découplées de toute adhérence directe au framework lorsque possible.
- **Conteneur IoC & Injection de Dépendances :**
  - Résolution automatique des classes Service injectées par constructeur dans les contrôleurs via le conteneur IoC de Laravel.
  - Définition d'interfaces contractuelles enregistrées dans les Service Providers (`AppServiceProvider`).

### C. Couche Persistance & Données
- **ORM Eloquent & Modèles de Domaine :**
  - Typage strict des attributs (`casts`), définition explicite des relations (`hasMany`, `belongsTo`, `belongsToMany`).
  - Définition de Scopes locaux pour les filtres récurrents.
- **Migrations & Schémas Versionnés :**
  - Définition déclarative et versionnée des tables, colonnes, contraintes et index.
  - Seeders et Model Factories systématiques pour l'alimentation et les environnements de test.

### D. APIs RESTful & Sécurité
- **Endpoints Standardisés :** Respect des verbes HTTP et codes de statut RFC (200, 201, 204, 400, 401, 403, 404, 422).
- **API Resources JSON :** Transformation, formatage et masquage des données sensibles avant sérialisation.
- **Authentification & Autorisation :** Tokens d'accès sécurisés via Laravel Sanctum et Gates / Policies d'autorisation.

---

## 3. Discipline TDD Stricte (Test-Driven Development)
- **Cycle Canonique Red-Green-Refactor :**
  1. *Red :* Écriture d'un cas de test unitaire ou feature échouant formalisant le comportement attendu.
  2. *Green :* Écriture du code de production minimal permettant le passage du test au vert.
  3. *Refactor :* Nettoyage, allègement et factorisation du code sans casser la suite de tests.
- **Typologie des Tests :**
  - **Tests Unitaires :** Vérification des méthodes pures et calculs des classes Service isolées.
  - **Tests de Fonctionnalités (Feature Tests) :** Simulation d'appels API ou web (`$this->getJson(...)`, `$this->postJson(...)`), contrôle du code HTTP retourné, validation de la structure du payload JSON.
  - **Isolation des Données :** Utilisation systématique du trait `RefreshDatabase` pour réinitialiser la base de test à chaque exécution.

---

## 4. Formalisation des Choix Techniques : ADR (Architecture Decision Records)
Toute décision technique structurante (choix de librairie, découpage de couche, stratégie de cache, schéma de persistance) doit faire l'objet d'un fichier ADR documenté :
- **Titre & Statut :** Proposé, Accepté, Remplacé.
- **Contexte :** Problème rencontré et contraintes d'exploitation.
- **Décision :** Choix architectural retenu et justification technique.
- **Conséquences :** Avantages, compromis et dette technique assumée.

---

## 5. Portabilité Universelle Pure
- 100% des liens inter-documents sont formulés en **chemins relatifs stricts** (`./`, `../`). Encodage UTF-8 sans BOM.
