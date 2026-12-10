---
name: docs
description: Gouverne, audite, structure et maintient la documentation du workspace (docs/ et README). Contrôle la compacité, l absence de duplication et la portabilité relative.
version: 3.0.0
---

# Skill Universel : /docs

## 1. Mission Principale
Gouverne, audite, crée et maintient la documentation interne et externe de l'espace de travail d'un agent (`README.md`, `docs/`, fiches techniques et guides d'utilisation).  
Garantit la clarté conceptuelle, le respect des standards de compacité ($\le 150$ lignes par document), la portabilité universelle pure et la non-duplication (SSOT & DRY).

## 2. Déclenchement & Usages
- `/docs` : Audit documentaire global du workspace (fraîcheur du `README.md`, intégrité des liens, compacité).
- `/docs audit` : Contrôle statique de l'absence de liens morts, de l'absence de chemins absolus et du respect des règles SSOT.
- `/docs update` : Création ou mise à jour de la documentation du workspace et synchronisation du `README.md` avec la fiche de poste de l'agent.

## 3. Contraintes & Règles Inviolables
1. **Standard de Compacité :** Tout document documentaire doit rester synthétique, structuré et inférieur à **150 lignes**.
2. **Portabilité Universelle Pure :** 100% des liens inter-documents sont rédigés en **chemins relatifs stricts** (`./`, `../`). Tout chemin absolu (`file:///`, `C:`, `D:`) est formellement interdit.
3. **Zéro Duplication avec les Règles (SSOT) :** Interdiction de recopier le contenu des règles `.agents/rules/` ou des compétences `.agents/skills/`. Référencer les règles applicables par des liens relatifs.
4. **Français Niveau A2 Technique :** Phrases courtes (< 20 mots), syntaxe directe (Sujet + Verbe + Complément) et préservation stricte des termes techniques du génie logiciel.
5. **Zéro Bandeau Administratif :** Interdiction des en-têtes administratives superflues ou citations de normes décontextualisées.
6. **Encodage & Formatage :** UTF-8 sans BOM strict, zéro case à cocher markdown (`- [ ]`, `- [x]`). Utiliser exclusivement des listes à puces simples.
7. **Zéro Arborescence dans `README.md` :** Ne jamais inclure de section « Structure du Répertoire » ou d'arbre de dossiers dans `README.md`, car ces schémas deviennent vite obsolètes.
8. **Zéro Mention au Flux Interne :** Ne jamais citer le flux de développement interne ni ses numéros d'étapes dans les livrables projet ou apprenants.
9. **Livrables Sans Redondance :** Produire uniquement les livrables obligatoires sans dupliquer l'information entre plusieurs documents.

## 4. Procédure Opérationnelle d'Intervention
1. **Audit d'Inventaire :** Vérifier la présence et la fraîcheur du `README.md` à la racine du workspace et des documents associés dans `docs/`.
2. **Contrôle de Compacité :** Vérifier que chaque document respecte le plafond de 150 lignes.
3. **Vérification des Liens :** Scanner l'intégralité des hyperliens relatifs et corriger tout lien rompu ou chemin absolu.
4. **Vérification de Non-Duplication & Structure :** S'assurer qu'aucune règle de gouvernance n'est dupliquée et que `README.md` ne contient aucune arborescence de répertoires.
