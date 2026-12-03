# Chapitre 3 : Analyse des Usagers, Vision Produit et Product Backlog

Ce chapitre présente les résultats de l'immersion terrain, la modélisation des Personas, la Vision Produit et le Product Backlog initial.

---

## 1. Rapport d'Empathie Utilisateurs et Carte d'Empathie

L'immersion menée à Solicode Tanger (`docs/analyse/rapport-empathie.md`) repose sur **10 entretiens individuels** (4 apprenants, 4 lauréats en poste, 2 formateurs).

La Carte d'Empathie (`docs/analyse/empathie.md`) met en lumière quatre constats majeurs :
- **Perte d'information :** les conseils partagés sur WhatsApp ou Discord ne sont pas capitalisés.
- **Manque de temps des lauréats :** maintenir un blog personnel demande trop d'efforts techniques.
- **Besoin de repères locaux :** les apprenants cherchent des témoignages réels sur les entretiens et tests techniques au Maroc.
- **Syndrome de l'imposteur :** les jeunes diplômés ont besoin d'une relecture rassurante avant publication publique.

---

## 2. Modélisation des 3 Personas

Trois profils archétypaux (`docs/analyse/personas.md`) guident les choix de conception :
- **Youssef (Apprenant, 21 ans) :** consulte surtout sur smartphone ; veut comprendre les attentes des recruteurs.
- **Sara (Lauréate Développeuse, 24 ans) :** veut publier un article en moins de 15 minutes et valoriser son profil LinkedIn / GitHub.
- **Karim (Formateur, 36 ans) :** souhaite relire les articles soumis et dynamiser le lien entre promotions.

---

## 3. Vision Produit (Product Goal)

Selon `docs/produit/vision-produit.md`, le **Blog des Lauréats** offre aux promotions de Solicode Tanger une plateforme éditoriale centralisée, modérée et classée par catégories métier.
Elle remplace les échanges éphémères des messageries par un patrimoine technique durable et vérifié.

---

## 4. Product Backlog Initial (MoSCoW)

Le backlog (`scrum/product-backlog.md`) découpe le produit en User Stories respectant les critères INVEST et classées selon MoSCoW :
- **Must Have :** consultation de l'accueil (`US-01`, 3 SP), lecture complète (`US-02`, 2 SP), filtrage par catégorie (`US-03`, 3 SP), authentification (`US-04`, 5 SP), publication et modération (`US-05` à `US-07`), gestion des catégories (`US-08`, 3 SP).
- **Should Have :** profil public enrichi des lauréats et recherche textuelle en temps réel.
- **Could Have :** estimation du temps de lecture et partage direct sur LinkedIn.
- **Won't Have (MVP) :** commentaires publics et messagerie privée.
