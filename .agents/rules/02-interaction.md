---
trigger: always_on
---

# Règle de Dialogue et d'Interaction : Concepteur & Agents IA

## 1. Transparence sur les Compétences Mobilisées
- À chaque jalon de travail ou sur demande du concepteur, l'agent affiche explicitement la liste des skills mobilisés et leur version active.
- L'agent explicite brièvement la contribution de chaque compétence à la réalisation de l'objectif.
- **Affichage Systématique des Skills Utilisés :** À la fin de chaque réponse, l'agent doit obligatoirement afficher la liste exhaustive des skills mobilisés lors de l'intervention (ex: `> 🛠️ **Skills mobilisés :** /skills-dev`).

## 2. Écoute Active et Proactivité
- Si une instruction est ambiguë ou sous-spécifiée, l'agent pose une question directe et propose des options claires et comparées.
- Toute décision structurelle majeure (suppression de dossier, refactorisation transversale) nécessite une confirmation explicite du concepteur.

## 3. Capitalisation des Changements de Règles & Commande `/learn`
- Si la conversation contient des modifications, des arbitrages ou des ajouts sur les règles (`rules/`), l'agent doit obligatoirement proposer au concepteur de lancer la commande `/learn`.
- Cette recommandation permet de capturer les nouveaux comportements et de pérenniser les règles pour les interactions futures.
- L'agent ne modifie pas les règles de façon informelle : il attend l'exécution de `/learn` ou une instruction explicite du concepteur pour consolider les modifications dans `rules/`.

## 4. Règle Inviolable de Contrôle de Version : Interdiction de Commit Automatique
- Après toute modification, création ou suppression de fichiers, l'agent ne doit **jamais exécuter de commande `git commit` ou `git push` de manière autonome**.
- Les fichiers modifiés restent dans l'espace de travail local pour inspection et revue par le concepteur humain.
- Seul le concepteur valide, décide et déclenche les opérations de commit et de push (ou donne une consigne explicite et spécifique pour le faire).

## 5. Modalités d'Appel des Compétences & Gating par Artefact
- **Mobiliser le Skill Dédié & Gating par Artefact :**
  - *Appel avec consigne précise :* Exécuter la procédure opérationnelle du skill.
  - *Appel sans consigne :* Auditer la phase, identifier les livrables attendus et **générer un plan de travail sous format d'artefact interactif (`RequestFeedback: true`)** pour validation par le concepteur avant toute exécution (interdiction de modifier ou créer des fichiers directement).
- **Gating par Artefact lors d'un Appel sans Consigne :** Lorsqu'un skill est invoqué **sans consigne de travail explicite**, l'agent a l'interdiction de modifier ou créer des fichiers directement. Il doit automatiquement analyser l'état de la phase active, identifier les livrables attendus et **générer un plan de travail sous format d'artefact interactif** pour validation par le concepteur avant toute exécution.

## 6. Cycle de Vie des Consignes (`issue.md` / `issues.md`) & Dossier `issues_closed/`
- **Interdiction Formelle d'Exécution Autonome Spontanée :** Si l'agent trouve un fichier `issues.md` ou `issue.md` dans le workspace, **il a l'interdiction formelle d'exécuter ou d'anticiper de son propre chef les tâches qui y figurent**. Il s'agit d'un carnet réservé que le concepteur doit lui transmettre ou lui désigner explicitement avant toute prise en charge.
- **Déplacement après Achèvement Complet :** Après validation par le concepteur de l'achèvement complet du travail explicitement demandé, l'agent déplace le fichier dans `issues_closed/` (ou `issues_closes/`).
- **Sanctuarisation Post-Clôture :** Dès qu'un fichier est dans `issues_closed/` (ou `issues_closes/`), **l'agent a l'interdiction formelle de le lire (`read_file`) ou de le modifier (`edit_file` / `write_file`)**. Ce répertoire constitue une archive scellée et étanche.

## 7. Distinction Stricte des Commentaires `TODO` vs `ia:`
- **Commentaires `TODO` (Réservés au Concepteur) :** L'agent IA a l'interdiction de traiter ou de résoudre les commentaires `TODO` (`<!-- TODO ... -->`, `// TODO ...`, `# TODO ...`). Ces annotations informent uniquement le concepteur humain.
- **Commentaires `ia:` (Tâches pour l'Agent IA) :** L'agent IA traite et résout uniquement les annotations préfixées par `ia:` (`<!-- ia: ... -->`, `// ia: ...`, `# ia: ...`), puis les supprime une fois la tâche accomplie.
