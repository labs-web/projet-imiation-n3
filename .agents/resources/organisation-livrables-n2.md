# Organisation des Livrables sur le Poste Apprenant : Palier N2 (Prototyper)

## 1. Portée Normative & Contexte Palier N2

Ce document définit la norme officielle d'organisation, de nommage et de stockage des livrables sur le poste de travail et le dépôt Git de l'apprenant pour le **Palier N2 (Prototyper)**.  
Il s'applique à l'apprenant et aux agents IA opérant sur son poste (notamment l'**`Agent Réalisation de Sprint N2`**).

### Spécificités du Palier N2
- **Projet d'Imitation de Référence :** *Blog de l'EFP*.
- **Code Applicatif (`src/`) :** Programmation Orientée Objet (POO PHP), Architecture 3-tiers / MVC (Modèle-Vue-Contrôleur), persistance relationnelle avec PDO, tests unitaires élémentaires.

---

## 2. Cartographie Globale du Dépôt Apprenant N2

```text
[racine-projet]/
├── tutoriels/              # Livrables d'apprentissage (fiches techniques, diaporamas, commandes)
│   ├── README.md           # Documentation d'accueil UNIQUE du dossier tutoriels
│   └── [slug-domaine]/
│       └── [slug-ua]/
│           └── [slug-tuto]/ # Dossier unitaire de tutoriel (aucun README.md ici)
├── src/                    # Code source applicatif MVC / POO PHP
│   ├── Controllers/        # Contrôleurs applicatifs
│   ├── Models/             # Modèles et entités métier
│   ├── Views/              # Vues et templates modulaires
│   └── Config/             # Configuration et connexion PDO
├── tests/                  # Tests automatisés unitaires POO
├── docs/                   # Documentation d'ingénierie logicielle et d'analyse :
│   ├── cadrage/            # Notes de cadrage, matrices de périmètre In-Scope / Out-of-Scope
│   ├── analyse/            # Personas, User Stories, cas d'utilisation
│   ├── produit/            # Manifestes de Vision Produit
│   ├── conception/         # UI Kit, maquettes, User Flow, diagrammes de classes UML
│   └── architecture/       # Dossiers d'architecture MVC, diagrammes de séquence, ADR
├── sprints/                # Gouvernance agile et cérémonies :
│   ├── sprints.md          # Feuille de route globale et historique des sprints N2
│   ├── sprint-[N].md       # Engagement de sprint (timebox, rôles, découpage technique)
│   ├── pv-review-[N].md    # Procès-verbaux contradictoires Go/No-Go et retours PO
│   └── retrospective-[N].md# Bilans réflexifs d'équipe et engagements d'amélioration continue
├── scrum/                  # Product Backlog vivant (product-backlog.md) et artéfacts agiles
├── rapport/                # Chapitres modulaires et script d'assemblage
├── presentations/          # Diaporamas de soutenance de projet et revues Marp
├── .agents/                # Configuration locale de l'Agent IA (rules/, resources/, skills/)
├── .sync/                  # Traçabilité sémantique inter-agents (fichiers version.yml miroirs)
├── README.md               # Vitrine d'accueil professionnelle du prototype MVC N2
└── .gitignore              # Fichier d'exclusions standardisées
```

---

## 3. Règles d'Exclusion et de Structuration Formelle

1. **Suppression formelle du dossier `issues/` :**  
   Les tâches techniques et le suivi opérationnel sont gérés directement sous `sprints/` (fichier `sprint-[N].md`).
2. **Règle Unique du fichier `README.md` dans `tutoriels/` :**  
   Le fichier `README.md` est requis **uniquement à la racine de `tutoriels/`** (`tutoriels/README.md`).  
   **Interdiction formelle** de créer des fichiers `README.md` dans les sous-dossiers de domaines (`[slug-domaine]/`), d'UAs (`[slug-ua]/`) ou de tutoriels (`[slug-tuto]/`). Le document principal porte directement son slug : `[slug-tuto].md`.
3. **Interdiction formelle du dossier racine `labs/` :**  
   Tout atelier pratique d'autoformation est obligatoirement déposé sous `tutoriels/[slug-domaine]/[slug-ua]/[slug-tuto]/`.
4. **Interdiction absolue des captures d'écran comme livrables :**  
   Un livrable est exclusivement constitué de fichiers texte, code source ou Markdown versionnés sous Git.

---

## 4. Spécification du Journal des Commandes CLI (`[slug-tuto].command.md`)

- **Définition :**  
  Rapport d'exécution technique du tutoriel du point de vue ligne de commande. Il consigne fidèlement les commandes terminal exécutées en N2 (Composer, autoloader PSR-4, exécution de scripts de test).
- **Règles d'application :**
  - Demandé uniquement pour les tutoriels d'apprentissage (`tuto-atelier`, `tuto-notion`, `tuto-code`) nécessitant des commandes CLI.
  - Formellement non demandé pour les tâches opérationnelles (`tuto-tache`) ni pour le travail purement rédactionnel.
- **Format de rédaction :**  
  Bloc de code bash brut (sans double encapsulation Markdown) :
  ````markdown
  ```bash
  composer dump-autoload
  php tests/ArticleTest.php
  ```
  ````
- **Interdiction formelle des commandes Git :**  
  Il est formellement interdit d'y inclure les commandes Git (`git add`, `git commit`, `git push`).

---

## 5. Traçabilité et Versioning Sémantique dans `.sync/`

- **Emplacement exclusif des fichiers `version.yml` :**  
  Les versions sémantiques sont maintenues exclusivement dans l'arborescence miroir du dossier `.sync/` :  
  `[racine-projet]/.sync/tutoriels/[slug-domaine]/[slug-ua]/[slug-tuto]/version.yml`
- **Format minimaliste :**
  ```yaml
  comprendre-mvc-poo.md: "1.0.0"
  presentation-comprendre-mvc-poo.md: "1.0.0"
  ```
- **Interdiction formelle :** Ne jamais créer de fichiers `version.yml` dans `tutoriels/`, `src/`, `docs/` ou `sprints/`.
