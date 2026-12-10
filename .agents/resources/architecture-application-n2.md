# Spécification d'Architecture Applicative : Palier N2 (Structurer)

Ce document constitue la ressource de référence décrivant le patron d'architecture 3-Tiers découplé en POO pure pour le Palier N2.

---

## 1. Patron d'Architecture 3-Tiers Découplé (MVC)
L'application est structurée en trois couches horizontales étanches, reliées par des contrats d'interfaces formels :

```mermaid
flowchart LR
    Browser["Client / Navigateur"] -->|Requête HTTP| Controller["Couche Présentation<br/>(Contrôleurs minces)"]
    Controller -->|Appel métier| Service["Couche Métier<br/>(Services & Modèles POO)"]
    Service -->|DAO Interface| DAO["Couche Persistance<br/>(DAO / PDO préparé)"]
    DAO -->|SQL préparé| DB[(Base de Données MySQL)]
    Controller -->|Données de vue| View["Vues Dynamiques (HTML/PHP)"]
```

---

## 2. Découpage et Responsabilités des Couches

### A. Couche Présentation (Vues & Contrôleurs)
- **Contrôleurs HTTP Minces :**
  - Rôle unique : réception de la requête, extraction et validation des données d'entrée, appel du service métier adéquat, sélection et rendu de la vue avec les données préparées.
  - Interdiction formelle : les contrôleurs ne réalisent aucun calcul métier direct ni aucune requête SQL.
- **Vues Dynamiques :**
  - Gabarits d'affichage modulaires (HTML / PHP).
  - Aucune logique décisionnelle complexe ni appel à la base de données dans la vue.

### B. Couche Métier (Modèles de Domaine & Services)
- **Programmation Orientée Objet Pure :**
  - Encapsulation stricte : attributs en visibilité `private` ou `protected`, accesseurs (`getters`/`setters`) explicites.
  - Typage fort des paramètres et des valeurs de retour des méthodes.
  - Modélisation du domaine d'activité sous forme de classes d'entités métier.
- **Classes Service :**
  - Portent 100% des règles de gestion, algorithmes de traitement et flux fonctionnels.
  - Respectent le principe de responsabilité unique (SRP).

### C. Couche Persistance (DAO & DTO)
- **Data Access Objects (DAO) :**
  - Classes spécialisées dans la communication avec le moteur de base de données.
  - Implémentent une interface formelle (`DAOInterface`) pour découpler le service métier de l'infrastructure de stockage.
- **Data Transfer Objects (DTO) :**
  - Objets légers transportant les données entre la persistance, le métier et la présentation.
- **Sécurité PDO Stricte :**
  - Utilisation obligatoire de requêtes préparées (`$pdo->prepare(...)`) avec liaison de paramètres (`bindParam` / `bindValue`).
  - Proscription absolue de toute concaténation de variables dans les chaînes SQL.

---

## 3. Contrats d'Interface & Injection de Dépendances
- **Interfaces Abstraites :** Les services métier dépendent d'interfaces et non d'implémentations concrètes de DAO.
- **Injection par Constructeur :** Les dépendances sont obligatoirement injectées via le constructeur de classe pour garantir l'indépendance et la testabilité.

---

## 4. Stratégie de Tests Automatisés
- **Tests Unitaires Métier :** Écrits avec **PHPUnit**, ils vérifient isolément les calculs et règles de gestion des classes Service et Modèles sans dépendance externe à la base de données.
- **Portabilité :** 100% des liens inter-documents en chemins relatifs stricts (`./`, `../`). Encodage UTF-8 sans BOM.
