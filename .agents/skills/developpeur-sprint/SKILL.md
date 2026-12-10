---
name: developpeur-sprint
description: Porte les principes Clean Code, les tests automatisés, la structuration des livrables (Phase 4 globale et Phase 6 par sprint) et le guide d'exécution.
version: 3.0.0
---

# Skill Master : /developpeur-sprint

## 1. Mission & Rôle d'Ingénierie (Phases 4 & 6)
- **Phase 4 (Réalisation Itérative par Sprint) :** Développe l'application de référence par sprint dans `realisation-globale/` (`src/` avec `src/tests/`, `docs/`, `scrum/`, `sprints/`, `README.md`) et archive chaque sprint dans `sprints/sprint-0X/`.
- **Phase 6 (Redéveloppement par Sprint) :** Redéveloppe chaque sprint dans `sprints/sprint-XX/` et isole `dossier-depart/` et `code-a-apprendre/` pour la Phase 8.
- **Clean Code, Livrables & Tests Automatisés :** Applique les standards de qualité, prouve le fonctionnement par PHPUnit (`src/tests/`), ne cite jamais le flux interne dans les livrables et évite toute redondance documentaire.
- **Suivi :** Met à jour `manifeste-realisation-globale.md` (Phase 4) ou `manifeste-code-sprints.md` (Phase 6).

## 2. Principes Directeurs de Développement
- **Référabilité & Vérifiabilité :** Le code sert de référence et chaque comportement est couvert par des tests automatisés.
- **Simplicité & Portabilité Locale :** Conception adaptée au palier, installation et tests reproductibles en local.

## 3. Ressources Méthodologiques (`resources/`)
- **Organisation des Livrables :** [cadrage-sprint-livrables.md](./resources/cadrage-sprint-livrables.md).
- **Gabarit README Solution :** [gabarit-readme-sprint.md](./resources/gabarit-readme-sprint.md).
- **Liste des Tâches :** [gabarit-liste-taches-sprint.md](./resources/gabarit-liste-taches-sprint.md).
- **Rapport DoD :** [gabarit-rapport-dod.md](./resources/gabarit-rapport-dod.md).
- **Tutoriels de Sprint :** [gabarit-tutoriels-sprint.md](./resources/gabarit-tutoriels-sprint.md).

## 4. Procédure Pas-à-Pas
1. Lire les intrants de la phase active (`missions`, `domaines`, ou `sprints/sprint-*.yml`).
2. **Contrôle préalable des skills :** Vérifier avant chaque réalisation de sprint que tous les skills requis existent dans `.agents/skills/`. Si un skill manque, le signaler et proposer sa création au concepteur avant de coder.
3. Initialiser l'arborescence (`src/` avec `src/tests/`, `docs/`) selon la stack du palier.
4. Développer les fonctionnalités en Clean Code et exécuter la suite de tests automatisés (`src/tests/`).
5. Rédiger la documentation d'ingénierie (`docs/`) et le guide `README.md`.
6. **Confirmation avant Snapshot :** Ne jamais copier le snapshot dans `sprints/sprint-0X/` avant la confirmation explicite du concepteur sur le sprint terminé.
7. **9 Tutoriels Chronologiques de Sprint (après confirmation) :** Créer les 9 tutoriels du sprint dans `tuto-to-sprint/sprintX/` (`01-scrum-planning.md` à `09-scrum-cloture.md`) selon [gabarit-tutoriels-sprint.md](./resources/gabarit-tutoriels-sprint.md), en expliquant uniquement le code ajouté depuis le sprint précédent.
8. En Phase 6, extraire `dossier-depart/` et `code-a-apprendre/` dans le Data-Hub du palier.
9. Mettre à jour le manifeste officiel de la phase active (`manifeste-realisation-globale.md` ou `manifeste-code-sprints.md`).
