# Gabarit : Liste des Tâches de Réalisation de Sprint

## 1. Règles de Rédaction
- **Périmètre strict :** Lister uniquement les tâches d'ingénierie nécessaires à la réalisation du sprint (zéro référence à des tutoriels ou contenus pédagogiques).
- **Granularité :** 1 tâche = 1 livrable principal, classée selon l'ordre logique des dépendances.
- **Statut factuel :** Indiquer `Fait` ou `À faire` (cases à cocher interdites).
- **Qualité :** Moins de 150 lignes, zéro tableau Markdown, liens relatifs stricts (`../`), UTF-8 sans BOM.

## 2. Contrôle Réel Avant Validation du Sprint
- Vérifier la branche Git du sprint (`sprint[N]`) et la présence du `.gitignore`.
- Vérifier que les statuts internes de `sprints/sprint-[N].md` reflètent l'état réel des fichiers.
- Vérifier la complétude du contenu de chaque livrable (pas seulement l'existence du fichier).

## 3. Format Type par Tâche
- **Tâche [K] : [Verbe d'action + Livrable]**
  - **À faire :** [Actions techniques ou documentaires concrètes]
  - **Livrable :** [lien relatif ou référence Git]
  - **Statut :** Fait | À faire
