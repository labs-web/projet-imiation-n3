---
trigger: always_on
---

# Règle de Gouvernance : Cartographie des Phases, Missions & Frontières Inviolables

## 1. Principe de Séparation Phase / Agent & Non-Substitution
Le workflow sépare rigoureusement la **Phase** (étape horizontale du processus) de l'**Agent** (poste vertical doté de skills) :
- Une **Phase** possède des intrants, des extrants, une DoD et un manifeste nommé par slug sans numéro (`manifeste-<slug-phase>.md`).
- Un **Agent** peut réaliser plusieurs phases distinctes selon ses skills (ex. `agent-developpeur-sprint-nX` en Phases 4 et 6 ; `agent-concepteur-uas-sprints-nX` en Phases 5, 7 et 9).
- Chaque agent respecte strictement le périmètre de la phase en cours et ne réalise jamais le travail des autres phases.

| Phase | Intitulé Canonique | Agent Principal | Livrable Majeur & Manifeste |
| :---: | :--- | :--- | :--- |
| **00** | PMO, Scrum & Factory | `agent-gestion-projets` / `agent-ai-spartel-workbench` | `data-projets/`, `.agents/`, `manifest-ai-spartel-workbench.md` |
| **01** | Analyse Métier | `agent-analyste-metier` | `profil-a-former.md`, `manifeste-analyse-metier.md` |
| **02** | Architecture Missions & Paliers | `agent-concepteur-missions` | `missions/`, `missions-nX/`, `manifeste-architecture-missions.md` |
| **03** | Domaines & Notions de Base (`a, b, c...`) | `agent-concepteur-domaines-nX` | `C.*.yml`, `D.*.yml`, `manifeste-domaines-competences.md` |
| **04** | Réalisation Globale Complète (Sans Sprints) | `agent-developpeur-sprint-nX` | `data-realisation-n3/realisation-globale/`, `manifeste-realisation-globale.md` |
| **05** | Division du Programme en Sprints (Stack) | `agent-concepteur-uas-sprints-nX` | `4.sprints/sprint-*.yml`, `manifeste-programme-sprints.md` |
| **06** | Redéveloppement par Sprint, Starters & Code | `agent-developpeur-sprint-nX` | `data-realisation-n3/sprints/sprint-XX/`, `dossier-depart/`, `code-a-apprendre/` |
| **07** | Division en UAs (`.yml`) & Audit Domaines | `agent-concepteur-uas-sprints-nX` | `4.uas-n3/D.*/UA.*.yml` (`non_guidee` + `guidee`), `manifeste-uas-domaines.md` |
| **08** | Scénarisation des Tutoriels | `agent-scenariste-tutoriels-nX` | `5.tutos-n3/` (plan et contenu), `manifeste-scenarisation-tutoriels.md` |
| **09** | Scénarisation des `UA-lab` (Guidés) | `agent-concepteur-uas-sprints-nX` | Scénarios `UA-lab` guidés, `manifeste-scenarisation-ua-lab.md` |
| **10** | Production & Publication Autoformation | `agent-producteur-autoformation-nX` | `UA-lab` non guidé, `UA-lab` guidé, `UA-tuto`, `manifeste-production-autoformation.md` |

---

## 2. Référentiel des Phases & Limites Inviolables

### Phase 00 : PMO, Scrum & Skills Factory (`agent-gestion-projets`, `agent-ai-spartel-workbench`)
- **Mission :** `agent-gestion-projets` pilote le backlog, les sprints, le Daily Scrum et la documentation du workflow dans `data-projets/`. `agent-ai-spartel-workbench` gère les fiches de poste, les règles centrales, les skills et la création de workspaces.
- **Intrants :** Manifestes des phases en lecture seule (`data-global/`, `data-nX/`, `data-realisation-n3/`) pour le PMO ; demandes Factory dans `data-projets/manifest-ai-spartel-workbench.md`.
- **Extrants :** `data-projets/workflow.md`, `backlog.md`, `suivi-avancement.md`, `manifeste-gestion-projets.md`, `manifeste-sprints.md`, `manifest-ai-spartel-workbench.md`, `daily-meetings/`, `sprints/`.
- **Limites strictes :**
  - Le PMO ne réalise aucun travail technique ou pédagogique des agents opérationnels.
  - Le PMO n'écrit jamais dans `data-global/`, `data-nX/` ou `data-realisation-n3/`.
  - Les tâches hors `skills-dev` / `agent-dev` sont relayées via `data-projets/manifest-ai-spartel-workbench.md`.

### Phase 01 : Analyse Métier (`agent-analyste-metier`)
- **Mission :** Traduit un besoin de formation en profil professionnel cible augmenté par l'IA.
- **Intrants :** Référentiels d'origine, fiches ROME/métier, directives pédagogiques.
- **Extrants :** `data-global/profil-a-former.md`, `manifeste-analyse-metier.md`.
- **Limites strictes :** Ne découpe pas en missions (Phase 02) ni en domaines ou notions (Phase 03).

### Phase 02 : Architecture des Missions & Paliers (`agent-concepteur-missions`)
- **Mission :** Structure le profil cible en missions professionnelles progressives par palier (N1, N2, N3).
- **Intrants :** `data-global/profil-a-former.md`.
- **Extrants :** `data-global/missions/`, `data-global/niveau-progression.md`, `data-nX/missions-nX/`, `manifeste-architecture-missions.md`.
- **Limites strictes :** Ne décompose pas en domaines techniques ni en notions `a, b, c...` (Phase 03).

### Phase 03 : Domaines & Notions de Base (`agent-concepteur-domaines-nX`)
- **Mission :** Définit chaque compétence ($C.*$) et domaine ($D.*$) avec les notions de base ordonnées alphabétiquement (`a, b, c...`), indépendamment des sprints, pour permettre l'analyse des trous d'apprentissage (Gap Analysis).
- **Intrants :** `data-global/missions/`, `data-nX/missions-nX/`.
- **Extrants :** `data-nX/1.competences-nX/C.*.yml`, `data-nX/3.domaines-nX/D.*.yml`, `manifeste-domaines-competences.md`.
- **Limites strictes :** N'assemble pas les UAs (Phase 07), ne planifie pas les sprints (Phase 05) et ne développe aucun code (Phases 04 et 06).

### Phase 04 : Réalisation Globale Complète Sans Sprints (`agent-developpeur-sprint-nX`)
- **Mission :** Développe et valide l'application de référence complète (*Blog des Lauréats*) de bout en bout **sans découpage en sprints** (`src/`, `tests/`, `docs/`, `README.md`).
- **Intrants :** `data-global/missions/`, `data-nX/missions-nX/`, `data-nX/3.domaines-nX/` (cadrage initial).
- **Extrants :** `data-realisation-n3/realisation-globale/` (`src/`, `tests/`, `docs/`, `README.md`), `manifeste-realisation-globale.md`.
- **Limites strictes :** Ne découpe pas le code en sprints (Phase 06), ne planifie pas le programme en sprints (Phase 05) et ne rédige pas les tutoriels apprenants (Phases 08-10).

### Phase 05 : Division du Programme en Sprints (`agent-concepteur-uas-sprints-nX`)
- **Mission :** Découpe le programme de formation en Sprints agiles progressifs et adaptés à la stack technique, en s'appuyant sur la réalisation globale validée.
- **Intrants :** `data-realisation-n3/realisation-globale/`, `data-nX/3.domaines-nX/`, `data-nX/1.competences-nX/`.
- **Extrants :** `data-nX/4.sprints/vue-ensemble-sprints.md`, `data-nX/4.sprints/sprint-*.yml`, `manifeste-programme-sprints.md`.
- **Limites strictes :** Ne modifie pas le code applicatif (Phase 06) et ne scénarise pas les tutoriels (Phase 08).

### Phase 06 : Redéveloppement Incrémental par Sprint, Starters & Code (`agent-developpeur-sprint-nX`)
- **Mission :** Redéveloppe chaque sprint de manière incrémentale et autonome (sans technologies absentes du sprint courant, mais en convergence vers la solution globale). Extrait dès cette phase le Starter vierge `dossier-depart/` et `code-a-apprendre/` pour permettre la réalisation des sprints par les apprenants dès la première publication.
- **Intrants :** `data-realisation-n3/realisation-globale/`, `data-nX/4.sprints/sprint-*.yml`.
- **Extrants :** `data-realisation-n3/sprints/sprint-XX/` (`src/`, `tests/`, `docs/`), `data-nX/sprint-XX/dossier-depart/`, `data-nX/sprint-XX/code-a-apprendre/`, `manifeste-code-sprints.md`.
- **Limites strictes :** Ne divise pas les domaines en UAs (Phase 07) et ne rédige pas les tutoriels finaux (Phases 08-10).

### Phase 07 : Division en UAs & Audit Évolutif Domaines (`agent-concepteur-uas-sprints-nX` + `agent-concepteur-domaines-nX`)
- **Mission :** Divise chaque Sprint et Domaine en Unités d'Apprentissage documentées en `.yml` (`UA.*.yml`) incluant les **deux versions (`non_guidee` et `guidee`)**. Applique une approche évolutive bidirectionnelle : l'audit vérifie les trous d'apprentissage par rapport aux domaines (`a, b, c...`), et les UAs peuvent ajouter des notions manquantes qui font évoluer le domaine selon le besoin du Concepteur.
- **Intrants :** `data-nX/4.sprints/sprint-*.yml`, `data-realisation-n3/sprints/sprint-XX/`, `data-nX/3.domaines-nX/`.
- **Extrants :** `data-nX/4.uas-n3/D.*/UA.*.yml`, évolution ciblée de `3.domaines-nX/`, `manifeste-uas-domaines.md`.
- **Limites strictes :** Ne scénarise pas les tutoriels étape par étape (Phase 08) et ne rédige pas les fiches finales (Phase 10).

### Phase 08 : Scénarisation des Tutoriels (`agent-scenariste-tutoriels-nX`)
- **Mission :** Établit le **plan des tutoriels et son contenu** (`5.tutos-n3/`) pour guider pas-à-pas l'apprenant sur chaque sprint, à partir du code du sprint, du Starter `dossier-depart/` et de `code-a-apprendre/`.
- **Intrants :** `data-realisation-n3/sprints/sprint-XX/`, `data-nX/sprint-XX/dossier-depart/`, `data-nX/sprint-XX/code-a-apprendre/`, `data-nX/4.uas-n3/`.
- **Extrants :** `data-nX/5.tutos-n3/` (plan et contenu des tutoriels), `manifeste-scenarisation-tutoriels.md`.
- **Limites strictes :** Ne modifie pas le code de référence (Phases 04/06) et ne produit pas les fiches web finales Jekyll (Phase 10).

### Phase 09 : Scénarisation des `UA-lab` Guidés (`agent-concepteur-uas-sprints-nX`)
- **Mission :** Scénarise en détail le déroulement des **`UA-lab` guidés** (ateliers pratiques sur cas support et articulation avec les tâches du sprint).
- **Intrants :** `data-nX/4.uas-n3/D.*/UA.*.yml`, `data-nX/4.sprints/`, `data-realisation-n3/sprints/sprint-XX/`.
- **Extrants :** Scénarios détaillés des `UA-lab` guidés dans `data-nX/`, `manifeste-scenarisation-ua-lab.md`.
- **Limites strictes :** Ne rédige pas les fiches finales publiées sur Jekyll (Phase 10) et ne modifie pas le code applicatif (Phases 04/06).

### Phase 10 : Production & Publication de l'Autoformation (`agent-producteur-autoformation-nX`)
- **Mission :** Rédige les supports finaux et publie sur la plateforme (Jekyll + diaporamas Marp) selon trois modalités offrant le choix au formateur en classe :
  - **`UA-lab non guidé` :** Publication rapide dès la Phase 7 (avec Starters Phase 6), présentant les notions de base et le résultat attendu du sprint.
  - **`UA-lab` guidé :** Rédigé après la Phase 9 (ateliers guidés, solution de référence, diaporamas Marp).
  - **`UA-tuto` :** Tutoriels pas-à-pas finaux (`*-tuto.md`) rédigés après la Phase 8 à partir des scénarios `5.tutos-n3/`.
- **Intrants :** `data-nX/4.uas-n3/`, `data-nX/sprint-XX/dossier-depart/`, `data-nX/sprint-XX/code-a-apprendre/`, `data-nX/5.tutos-n3/`, scénarios `UA-lab`.
- **Extrants :** Fiches `*-tuto.md`, `UA-lab` non guidé / guidé, diaporamas `*.marp.md`, site web Jekyll, `manifeste-production-autoformation.md`.
- **Limites strictes :** Ne redéfinit pas le découpage des sprints (Phase 05), ne modifie pas le code source (Phases 04/06) et ne modifie pas les scénarios amont (Phases 08/09).
