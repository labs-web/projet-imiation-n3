# Chapitre 6 : Conclusion et Perspectives

Ce chapitre dresse le bilan global du Sprint 0 et présente les prochaines étapes pour la réalisation applicative.

---

## 1. Bilan du Sprint 0

Le Sprint 0 a atteint l'ensemble de ses objectifs dans la timebox prévue :
- **Cadrage solide :** périmètre *In/Out-of-Scope* verrouillé et stack technique justifiée (*Laravel 13*, *MySQL*, *Tailwind CSS / Preline UI*, *Alpine.js*).
- **Conception centrée utilisateur :** besoins validés sur le terrain auprès de 10 participants (*rapport d'empathie*), 3 Personas réalistes et un Product Backlog MoSCoW ordonné.
- **Incrément visuel éprouvé :** UI Kit complet, User Flow formalisé et maquette interactive HTML/CSS testée et validée à 100% (11/11 SP, décision **GO**).

---

## 2. Enseignements Clés

- **Prototyper tôt réduit les risques :** présenter une maquette HTML/CSS réelle a levé toute ambiguïté fonctionnelle avec le Product Owner dès le Sprint 0.
- **L'immersion terrain évite les suppositions :** les entretiens ont confirmé la priorité du mobile-first et la simplicité d'édition pour les lauréats.
- **La discipline documentaire structure le projet :** l'absence de redondance et les critères d'acceptation testables préparent directement l'écriture des tests automatisés.

---

## 3. Perspectives vers le Sprint 1

Avec le feu vert obtenu en Sprint Review 0, l'équipe engage le **Sprint 1** autour du socle applicatif Laravel :
- Initialiser le squelette Laravel et la connexion MySQL.
- Mettre en place l'architecture en deux couches (Contrôleur mince vers Classe Service).
- Implémenter la première tranche verticale de consultation d'un article (`/articles/{id}`) avec gestion de l'erreur 404 et tests automatisés.
