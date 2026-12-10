---
trigger: always_on
---
 
# Règle de Collaboration par Artefacts & Fichiers Manifestes

## 1. Principe Fondamental : Collaboration Asynchrone et Rétro-Action
Les agents ne dialoguent pas en direct dans un fil unique. Ils collaborent de manière asynchrone via les sous-dossiers partagés canoniques (`data-projets/`, `data-global/`, `data-n1/`, `data-n2/`, `data-n3/`, `data-realisation-n3/`) et les fichiers manifestes nommés par slug de phase (`manifeste-<slug-phase>.md`, sans numéro).

## 2. Rôle des Dossiers Partagés Data-Hubs (Lecture et Écriture)
Les dossiers partagés (`data-projets/`, `data-global/`, `data-nX/`, `data-realisation-n3/`) sont des sous-modules Git connectés aux Data-Hubs correspondants. Un agent peut intégrer un ou plusieurs Data-Hubs selon sa mission (ex: `data-global/` pour le cadrage macro, `data-projets/` pour le pilotage PMO/Scrum, `data-n3/` pour la pédagogie et `data-realisation-n3/` pour la réalisation N3), sans aucun conflit de chemin :
- **Lecture des intrants :** L'agent y consomme les livrables validés par les étapes amont.
- **Écriture et consolidation :** L'agent y modifie le fichier manifeste de sa phase et y dépose ses livrables consolidés.
- **Boucle de rétro-action :** En cas d'analyse rétro (correction d'écart ou révision didactique), l'agent met à jour directement les données impactées dans le Data-Hub concerné.
- **Nommage canonique & Spécificité des hubs transversaux (`data-global/`, `data-projets/`) :** Chaque Data-Hub porte son nom canonique (`data-projets/`, `data-global/`, `data-nX/`, `data-realisation-n3/`). Les hubs transversaux `data-global/` et `data-projets/` sont extraits à 100% sans aucun Sparse-Checkout (mode complet natif direct) pour garantir une lecture et une écriture fluides des livrables stratégiques et PMO. Les hubs de niveau (`data-nX/`, `data-realisation-n3/`) sont également montés en mode complet direct chez les agents opérationnels.

## 3. Protocole du Fichier Manifeste (`manifeste-<slug-phase>.md`)
Chaque phase du workflow est balisée par son fichier manifeste officiel dans son Data-Hub de référence (sans numéro de phase, afin de permettre le réordonnancement ou l'ajout de phases). Un même agent réalisant plusieurs phases met à jour uniquement le manifeste de la phase active.
- **Relais PMO vers Factory (`data-projets/manifest-ai-spartel-workbench.md`) :** Lorsque `agent-gestion-projets` identifie un besoin de création de workspace, de mise à jour centrale de règle, de fiche de poste ou de registre global dans `ai-spartel-workbench`, il consigne la demande dans ce manifeste de phase Factory pour prise en charge par `agent-ai-spartel-workbench`.
- **Frontière Sparse-Checkout (`.agents/`) :** Le sous-module `.agents/` étant monté en sparse-checkout partiel chez les agents, il est interdit d'y créer un skill d'administration globale `ai-spartel-workbench`. Toute tâche hors `skills-dev` et `agent-dev` passe par `data-projets/manifest-ai-spartel-workbench.md`.
- **Amorçage Exceptionnel de Manifeste par le PMO :** Sur consigne explicite du Concepteur, `agent-gestion-projets` peut initialiser un manifeste de phase cible avec les jalons de départ (`J1..JN`), puis revient strictement en lecture seule pour suivre l'avancement dans `data-projets/suivi-avancement.md`.
- **Format obligatoire : 100% listes Markdown, ZÉRO tableau.**
- **Section 1 : État de Réalisation de la Phase**
  Indiquer le statut global (en cours, validé), l'agent assigné et l'horodatage.
- **Section 2 : Livrables Validés**
  Pour chaque livrable produit ou révisé, indiquer son chemin relatif, son statut et sa description synthétique.
- **Section 3 : Ce Qu'il Reste à Faire (Périmètre Strict de l'Agent Assigné)**
  - L'agent consigne uniquement les tâches restantes qui le concernent directement.
  - Interdiction formelle d'ajouter ou d'assigner des tâches pour d'autres agents.
  - Si toutes les tâches de l'agent sont terminées et validées, consigner : `*(Aucune tâche restante pour cet agent — phase validée)*`.

## 4. Confinement Territorial et Périmètre d'Écriture
- **Interdiction formelle d'accès externe :** L'agent ne doit jamais modifier de fichiers dans le répertoire `ai-spartel-workbench` ni dans les répertoires d'autres agents (`../`).
- **Périmètre exclusif d'écriture :** Toutes les écritures de livrables, mises à jour et rétro-actions s'effectuent exclusivement dans les sous-dossiers partagés déclarés (`data-projets/`, `data-global/`, `data-nX/`, `data-realisation-n3/`).
- **Unicité du Manifeste Modifié :** L'agent modifie exclusivement le fichier manifeste officiel de la phase en cours (`manifeste-<slug-phase>.md`). Il ne doit jamais modifier les manifestes des autres phases ou d'autres agents.
- **Passage de Relais dans le Manifeste (Travaux Aval) :**
  Pour passer le relais, l'agent consigne explicitement :
  - La tâche à accomplir.
  - L'agent opérationnel assigné.
  - Les livrables attendus.
  - Les intrants requis dans le Data-Hub de l'étape suivante.
