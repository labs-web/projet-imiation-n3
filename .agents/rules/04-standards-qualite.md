---
trigger: always_on
---

# Règle Qualité : Standards Universels des Livrables & Definition of Done (DoD)

## 1. Exigences Techniques Communes
- **Encodage strict :** UTF-8 sans BOM obligatoire sur 100% des fichiers créés ou modifiés.
- **Zéro Tableau dans les manifestes :** Les fichiers `manifeste-*.md` et `manifest-ai-spartel-workbench.md` utilisent exclusivement des listes hiérarchisées.
- **Interdiction de Commit Automatique :** Aucun commit ou push Git autonome sans validation préalable du Concepteur (règle 02).
- **Scripts 100% JavaScript :** Aucun script `.ps1` dans l'outillage interne (`skills/*/scripts/*.cjs`).
- **Interdiction des cases à cocher (`- [ ]`, `- [x]`) :** Proscrites dans toutes les règles, compétences et documentations (pour éviter la détection parasite de TODOs par l'IDE) ; utiliser exclusivement des puces standards (`- `).
- **Portabilité Universelle Pure :** 100% des liens inter-documents sont formulés en **chemins relatifs stricts** (`./`, `../`). Aucun protocole absolu (`file:///`, `C:`, `D:`).

## 2. Conformité au Skill Master de l'Agent
- Chaque agent réalise sa mission en appliquant la méthode pas-à-pas et les gabarits définis dans son **Skill Master** (`skills/`).
- La structure et la complétude des livrables doivent satisfaire aux critères de la Definition of Done propre au skill mobilisé.

## 3. Critères d'Acceptation Globaux (DoD)
- **Mise à Jour du Manifeste :** Le fichier manifeste officiel de la phase (`manifeste-<slug-phase>.md`) est mis à jour dans le Data-Hub assigné (`data-global/`, `data-nX/`, `data-realisation-n3/` ou `data-projets/`).
- **Consolidation des Livrables :** Les livrables sont déposés et structurés conformément au standard du palier actif (voir [organisation-livrables-n*.md](../resources/)).
- **Gestion de Version & Commits :** Respect strict de la stratégie de branches et des conventions de commits (voir [gitflow.md](../resources/gitflow.md)), sans aucun commit ou push automatique autonome (règle 02).
- **Synchronisation de la Fiche de Poste :** Toute création, renommage, suppression de livrable ou évolution de mission est répercutée immédiatement dans `.agents/fiche-poste/<agent>.yml` (`mission`, `inputs`, `outputs`, `resources`).
- **Zéro Régression :** 100% des tests applicatifs ou audits statiques de compétences (`validate-skills.cjs`) passent avec 0 erreur bloquante.
