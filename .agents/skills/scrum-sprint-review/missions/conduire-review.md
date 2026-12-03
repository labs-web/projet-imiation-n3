# Mission : Conduite de la Sprint Review & Procès-Verbal Go/No-Go (`conduire-review.md`)

## 1. Contexte & Rôle
Cette mission produit le **Procès-Verbal unique de Sprint Review** (`sprints/pv-review-[N].md`) et s'appuie sur un diaporama Marp concis (`presentations/presentation-sprint[N].md`) axé sur le Sprint Goal, la démo live, l'audit DoD et la décision Go/No-Go (aucun fichier de rapport doublon).

---

## 2. Structure Normative du Procès-Verbal de Review

Le document est rédigé sans aucun tableau Markdown :

1. **Fiche d'Identification de la Séance :**
   - Numéro du sprint évalué et intitulé de l'incrément.
   - Date, lieu / modalité de tenue et liste des participants (Product Owner, Scrum Master, Développeurs, parties prenantes).
   - Rappel du Sprint Goal formulé dans la feuille d'engagement.

2. **Démonstration Contradictoire de l'Incrément :**
   - Scénarios de test déroulés en direct devant le Product Owner.
   - Présentation des fonctionnalités ou maquettes réelles soumises à examen.
   - **Tests d'Utilisabilité Utilisateurs :** Scénarios évalués par des usagers cibles, taux de réussite et ajustements ergonomiques (obligatoire pour les maquettes et écrans UI).
   - Verbatims, retours d'ergonomie et observations formulés par le Product Owner et les utilisateurs.

3. **Audit de Conformité à la Definition of Done (DoD) :**
   - Évaluation point par point de chaque critère de la DoD du sprint.
   - Vérification de la non-régression et de la qualité des livrables produits.

4. **Bilan d'Acceptation des User Stories du Sprint Backlog :**
   Pour chaque User Story engagée :
   - Identifiant, titre et Story Points.
   - Statut d'acceptation formel : **Acceptée** (critères d'acceptation validés à 100%) ou **Rejetée / À réajuster**.
   - Calcul de la vélocité réelle acquise lors du sprint.

5. **Décision Collégiale du Jalon (Arbitrage Go / No-Go) :**
   - Prononcé officiel de la décision :
     - **GO :** L'incrément satisfait la DoD et les objectifs ; le passage au sprint suivant est formellement autorisé.
     - **NO-GO :** Bloquants identifiés ; plan de remédiation immédiat exigé avant bascule.
   - Recommandations et ajustements à reporter dans le Product Backlog.
