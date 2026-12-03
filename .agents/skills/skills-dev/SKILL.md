---
name: skills-dev
description: Conçoit, crée, teste et audite les compétences IA dans le Hub central (skills/).
version: 4.2.0
---

# 1. Mission Principale
Usine centrale et gouverneur qualité des compétences IA de Spartel Academy. Conçoit, structure, documente et audite statiquement (`validate-skills.cjs`) l'ensemble des compétences mutualisées dans le Hub central (`skills/`). Lors de la création d'un skill pour un agent, relaie automatiquement vers `agent-dev` pour enregistrement dans la fiche de poste et configuration du Sparse-Checkout.

# 2. Déclenchement & Limites
- **Activer :** `/skills-dev`, "créer un skill dans le hub", "auditer les compétences", "valider la conformité des skills", "lister les skills du hub".
- **Ne PAS activer :** Amorçage initial d'un workspace ➔ `ai-workbench`. Synchronisation et équipement de l'agent en cours ➔ `agent-dev`.

# 3. Structure Canonique d'une Compétence
Toute compétence réside sous `skills/<nom>/` :
1. **`SKILL.md` :** Spécification technique directe ($\le 150$ lignes), frontmatter YAML (`name`, `description`, `version`), mission, règles et commandes. **Source unique et exclusive de documentation.**
2. **`resources/` (recommandé et permanent) :** Gabarits, modèles, guides méthodologiques ou ressources dédiées.
3. **`capacites/` (optionnel) :** Fiches unitaires de capacités (`capacites/<nom>.md`) décrivant règles spécifiques et workflow si le skill dépasse les seuils de complexité.
4. **Interdiction de `README.md` :** Aucun fichier `README.md` n'est autorisé au sein des répertoires de compétences (zéro duplication).

# 4. Règles Inviolables de Gouvernance
1. **Validation Statique Obligatoire :** Tout skill créé ou modifié doit passer l'audit sans erreur : `node skills/skills-dev/scripts/validate-skills.cjs` (DoD : 0 erreur bloquante).
2. **Interdiction Formelle de `README.md` dans les Compétences :** Le fichier `SKILL.md` est la source unique et exclusive de documentation d'une compétence. La présence de tout fichier `README.md` dans `skills/<nom>/` est strictement interdite et sanctionnée par l'audit statique.
3. **Responsabilité Unique & Emplacement Unique (SRP & SSOT) :** Une règle de gouvernance ou de méthode doit posséder un **emplacement unique**. Interdiction formelle de dupliquer une règle dans plusieurs compétences ou entre règles et compétences.
4. **Héritage Épuré & Non-Duplication Skill Fils vs Skill Maître :** Le skill maître porte l'intégralité des règles génériques, des procédures et des gabarits. Un skill fils (spécifique à un palier ou une spécialité) ne doit jamais répéter les règles ou méthodes déjà formulées dans son maître. Il consigne exclusivement ses surcharges et paramètres contextuels stricts (stack, chemins locaux) et peut être ultra-minimal s'il n'a aucune information spécifique à ajouter.
5. **Utilisation Permanente des Fichiers Ressources (`resources/`) :** Même si un skill comporte $\le 150$ lignes, l'ingénierie des compétences doit toujours prévoir et exploiter la création de fichiers dans `resources/` (guides méthodologiques détaillés, gabarits, matrices de conformité, modèles) pour maintenir `SKILL.md` compact, percutant et centré sur ses commandes.
6. **Règle Structurelle de Modularisation par `/capacites/` :**
   - Si une mission comporte un workflow pas-à-pas complexe, dépasse 10 règles spécifiques, ou si le fichier dépasse 150 lignes, `skills-dev` crée un sous-dossier `capacites/` contenant une fiche dédiée par capacité.
7. **Non-Substitution des Compétences :** Un skill master ne doit jamais exécuter les missions d'autres compétences (ex: `ai-workbench` pour l'amorçage brut, `agent-dev` pour l'ingénierie de poste).
8. **Encodage & Outillage :** UTF-8 sans BOM strict, 100% JavaScript (Node.js, zéro script `.ps1`).
9. **Interdiction des Cases à Cocher Markdown (`- [ ]`, `- [x]`) :** Les cases à cocher markdown (`- [ ]`, `- [x]`, `[ ]`) sont formellement proscrites dans l'ensemble des fichiers de compétences (`SKILL.md`, `capacites/`, `resources/`) pour éviter la détection parasite de TODOs par les IDE. Utiliser exclusivement des listes à puces simples (`- `).
10. **Chaîne Automatique de Déclaration (`skills-dev` ➔ `agent-dev`) :** Dès qu'un nouveau skill est créé pour un agent (`create-skill.cjs`), `skills-dev` enclenche automatiquement `install-skill.cjs` d'`agent-dev` pour l'inscrire dans le tableau `skills:` de sa fiche de poste YAML, configurer le Sparse-Checkout et synchroniser vers le Hub.

# 5. Commandes Opérationnelles (Hub `ai-workbench`)

### Créer un nouveau skill dans le Hub :
```powershell
node skills/skills-dev/scripts/create-skill.cjs <nom-du-skill> --hub
```

### Auditer et valider statiquement toutes les compétences :
```powershell
node skills/skills-dev/scripts/validate-skills.cjs
```

### Lister les compétences disponibles :
```powershell
node skills/skills-dev/scripts/list-skills.cjs
```
