# Chapitre 2 : Cadrage du Projet et Choix de la Stack Technique

Ce chapitre synthétise la planification du Sprint 0, la délimitation du périmètre fonctionnel et les choix technologiques retenus.

---

## 1. Planification du Sprint 0

La feuille d'engagement (`sprints/sprint-0.md`) fixe la gouvernance de l'itération initiale :
- **Sprint Goal :** cadrer le périmètre, comprendre les usagers, ordonner le backlog MoSCoW et livrer la maquette responsive de la page d'accueil.
- **Équipe Scrum :** Product Owner (Groupe 1), Scrum Master (Groupe 3) et Équipe de Développement Full-Stack.
- **Engagement Sprint 0 :** 4 User Stories prioritaires totalisant **11 Story Points** (`US-01`, `US-02`, `US-03`, `US-08`).

---

## 2. Note de Cadrage et Périmètre (In / Out-of-Scope)

La note de cadrage (`docs/cadrage/note-cadrage.md`) distingue strictement les fonctionnalités cibles des exclusions :
- **Fonctionnalités In-Scope (MVP) :**
  - Consultation publique de la page d'accueil avec articles récents et filtres par catégorie.
  - Lecture complète d'un article avec fiche profil du lauréat.
  - Rédaction d'articles par les lauréats avec workflow de modération (*Brouillon*, *Soumis*, *Publié*).
  - Administration des catégories, des utilisateurs et des rôles.
- **Exclusions Out-of-Scope :**
  - Messagerie instantanée ou forum communautaire temps réel.
  - Application mobile native lors des premiers sprints web.
  - Publicité, monétisation ou commentaires anonymes.
- **Contraintes clés :** conformité RGPD, sécurité OWASP, accessibilité WCAG AA et approche mobile-first.

---

## 3. Justification de la Stack Technique

Le dossier technique (`docs/cadrage/stack-technique.md`) valide cinq briques principales :
- **Backend — Laravel 13 (PHP 8.2+) :** architecture MVC découplée avec couche Service, ORM Eloquent et protection native contre les injections SQL et CSRF.
- **Base de données — MySQL :** moteur relationnel fiable pour gérer Articles, Catégories et Utilisateurs.
- **Interface — Tailwind CSS & Preline UI :** composants accessibles et cohérents permettant un prototypage rapide.
- **Réactivité client — Alpine.js :** interactions légères sans complexité SPA lourde (filtres en direct, menu mobile, modale).
- **Sécurité — Policies/Gates & Spatie RBAC :** gestion fine des permissions par rôle (*Administrateur*, *Lauréat*, *Apprenant*).
