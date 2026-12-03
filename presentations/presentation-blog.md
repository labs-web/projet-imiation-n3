---
marp: true
theme: default
paginate: true
header: "Solicode N3 - Projet Imitation : Blog des lauréats"
footer: "Encadrant : ESSARRAJ Fouad | Solicode Tanger"
---

<!-- _class: lead -->
# Blog des Lauréats
### Présentation Générale du Projet

- **Apprenant :** Apprenant Solicode
- **Encadrant :** ESSARRAJ Fouad
- **Établissement :** Solicode Tanger
- **Domaine :** Développement Web
- **Compétence :** Développer une application web complète
- **Date :** 2026-12-03

---

# 1. Contexte et Problématique

- **Constat à Solicode Tanger :**
  - Les retours d'expérience des lauréats se perdent sur WhatsApp ou LinkedIn.
  - Les apprenants manquent de repères concrets sur les tests techniques et l'embauche au Maroc.
  - Les jeunes diplômés n'ont pas le temps de maintenir un blog personnel.
- **Réponse apportée :** créer un média communautaire officiel dédié aux promotions de l'établissement.

---

# 2. Vision Produit et Public Cible

- **Pour :** les lauréats diplômés et les apprenants en développement web et mobile.
- **Le produit :** une plateforme éditoriale centralisée, modérée et classée par catégories.
- **Trois Personas clés :**
  - **Youssef (Apprenant) :** cherche des conseils pratiques pour réussir son insertion.
  - **Sara (Lauréate) :** publie son vécu technique et valorise son profil professionnel.
  - **Karim (Formateur) :** garantit la qualité des articles et anime le réseau alumni.

---

# 3. Périmètre Fonctionnel du MVP

- **Consultation publique :** page d'accueil filtrable par catégorie, recherche en direct et lecture détaillée.
- **Publication encadrée :** rédaction d'articles avec états *Brouillon*, *Soumis* et *Publié*.
- **Valorisation des auteurs :** fiche profil avec biographie et liens GitHub / LinkedIn.
- **Administration :** gestion des catégories et modération éditoriale par rôles.

---

# 4. Stack Technique et Architecture Cible

- **Backend :** Laravel 13 (PHP 8.2+) avec patron **MVC + couche Service**.
- **Persistance :** MySQL via ORM Eloquent et migrations versionnées.
- **Frontend :** gabarits Blade, **Tailwind CSS**, composants **Preline UI** et **Alpine.js**.
- **Sécurité & Qualité :** Spatie Laravel-Permission (RBAC), Policies/Gates et tests automatisés PHPUnit.

---

# 5. Démarche Agile et Design Thinking

- **Design Thinking :** immersion terrain (10 entretiens), Carte d'Empathie, Personas, User Flow et UI Kit avant de coder.
- **Scrum Dual-Track :**
  - Piste **Delivery** : incrément fonctionnel testé à chaque sprint.
  - Piste **Discovery** : affinement du backlog et maquettage du sprint suivant.
- **Qualité :** Definition of Done stricte et jalon Go/No-Go en Sprint Review.

---

# 6. Feuille de Route et Avancement

- **Sprint 0 (Validé — GO) :** Cadrage, stack, rapport d'empathie, Personas, Backlog MoSCoW, UI Kit, User Flow et maquette HTML/CSS.
- **Sprint 1 (À venir) :** Socle Laravel, architecture en 2 couches et page de consultation d'un article.
- **Sprints suivants :** Accueil dynamique, CRUD articles et tags, workflow de modération, API REST / SPA et RBAC en TDD.
