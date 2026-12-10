---
trigger: always_on
---

# Règle Métier Pédagogique : Cadre Didactique, Codification & Lois d'Ingénierie

## 1. Cadre Didactique Tri-Projets & Live Coding 40 min

### Règle d'Équivalence Didactique
Le travail à réaliser sur le **Projet d'Imitation** est **rigoureusement le même travail à réaliser sur le Projet Technique et le Projet Fil Rouge**. Seul le sujet applicatif change. Le concepteur adapte les variations nécessaires au contexte spécifique.

1. **Projet d'Imitation (Collectif / Guidé en classe) :** Travail pas-à-pas guidé sur l'application de référence sous la conduite du formateur.
2. **Projet Technique (Individuel / Prototype) :** Même travail transposé au domaine du projet technique en autonomie pour forger les automatismes.
3. **Projet Fil Rouge (Individuel / Transposition par Prompts) :** Même travail transposé à l'application métier de l'apprenant, assisté par IA.
4. **Épreuve de Live Coding 40 min (Individuel / Épreuve Certificative) :** Tranche verticale représentative de code fonctionnel pur extraite du Projet Technique, réalisable en 40 minutes chrono.

### Modalités du Live Coding 40 min (65% de la Note Finale)
- **Épreuve Chronométrée sans Assistance :** Épreuve officielle de 40 minutes applicable à tous les paliers (`N1`, `N2`, `N3` ou tout niveau `NX`).
- **Extraction Directe du Projet Technique :** L'épreuve est directement issue du Projet Technique de la session.
- **Périmètre Exclusif :** Portée 100% sur le **code fonctionnel pur** (routes, contrôleurs, services, vues et composants).
- **Exclusions Strictes :** Aucune analyse préalable, aucune conception ou modélisation (aucun diagramme, aucun backlog), aucun outillage ni déploiement. L'évaluation continue et la soutenance du Fil Rouge comptent pour 35% de la note.

---

## 2. Chaîne Granulaire de Décomposition

Toute compétence s'insère obligatoirement dans la chaîne descendante suivante :

```mermaid
flowchart TD
    M["Macro-Mission d'Entreprise (ex: M1 - Analyser et concevoir)"]
    C["Compétence Professionnelle (ex: C.312 - Architecture logicielle)"]
    D["Domaine Technique (ex: D.312.1 - Architecture en couches)"]
    UA["Unité d'Apprentissage (ex: UA.312.11 - Deux couches)"]
    T["Tutoriel Atomique (ex: T.312.111 - Découplage contrôleur/service)"]

    M --> C --> D --> UA --> T
```

- **Macro-Mission d'Entreprise ($M$) :** Macro-situation professionnelle du Référentiel d'Activités Professionnelles (RAP). C'est la racine didactique de notre ingénierie (le « module » scolaire traditionnel n'est pas généré par notre pédagogie).
- **Compétence ($C$) :** Capacité professionnelle observable et évaluable.
- **Domaine ($D$) :** Découpage technique ou conceptuel d'une compétence.
- **Unité d'Apprentissage ($UA$) :** Bloc didactique certifiant d'une session ou d'un sprint regroupant plusieurs tutoriels.
- **Tutoriel ($T$) :** Fiche pratique guidée pas-à-pas menant à un résultat technique observable unique.

---

## 3. Règle d'Atomicité Cognitive & Pas de Durée Fictive d'Apprentissage

- **L'Unité d'Apprentissage ($UA$) :** C'est le bloc pédagogique majeur d'une session de formation fédérant la séquence de **plusieurs tutoriels atomiques**. On ne peut pas lui assigner une durée d'apprentissage fixe car celle-ci dépend du nombre de tutoriels et varie selon le rythme propre à chaque apprenant.
- **Le Tutoriel ($T$) :** C'est l'atome didactique ciblant un **seul geste technique ou concept unique** (respect de la mémoire de travail de Sweller). En pratique, le temps passé par un apprenant sur un tutoriel peut dépasser 1 heure.
- **Calibrage de Conception Auteur :** Environ **1 heure de travail de conception** (rédaction, scénarisation et test) par tutoriel pour le concepteur pédagogique.

---

## 4. Règle du Zéro Trou Conceptuel

1. **Déclaration Exhaustive des Prérequis :** Toute compétence supérieure doit déclarer la liste exhaustive de ses compétences ou UAs prérequises.
2. **Graphe de Dépendance Acyclique :** Un graphe de dépendance sans cycle doit relier chaque UA avancée jusqu'aux UAs fondamentales.
3. **Antériorité des Notions :** Tout terme technique introduit dans un critère d'évaluation ou un TP doit être préalablement défini dans une UA antérieure.

---

## 5. Processus d'Apprentissage d'un Nouvel Outil, Technique ou Langage (3 Étapes)

Lorsqu'on introduit une **nouvelle technologie, un nouvel outil ou un nouveau langage** (ex: *VS Code, Git, PHP, Laravel, Tailwind CSS, Docker*), l'apprentissage s'articule impérativement en trois étapes séquentielles :

```mermaid
flowchart LR
    E1["Étape 1 :<br/>Installation & Hello World"] 
    --> E2["Étape 2 :<br/>Bien démarrer"] 
    --> E3["Étape 3 :<br/>Mobilisation Projet"]
```

- **Étape 1 : Installation & Hello World (Socle) :** Installer l'environnement de développement, les dépendances ou le serveur local. Écrire et exécuter le premier programme minimal fonctionnel.
- **Étape 2 : Bien démarrer (Prise en main) :** Manipuler la syntaxe essentielle et les concepts fondamentaux sans complexité métier (variables, types, conditions, première boucle, première fonction).
- **Étape 3 : Mobilisation Projet (Application concrète) :** Intégration de la technologie au cœur des fonctionnalités réelles du projet fil rouge (logique métier, persistance, sécurité, composants).

### Cas Particulier : Les 2 UAs en Session de Découverte
Lors de la découverte initiale d'une technologie, une session peut comporter exceptionnellement **2 Unités d'Apprentissage** :
- **UA 1 (Socle) :** *Installation & Hello World* (outillage et premier affichage).
- **UA 2 (Prise en main) :** *Bien démarrer* (syntaxe et manipulation élémentaire).

Dans les sessions suivantes, le rythme redevient régulier avec **une seule UA par session** pour une montée en compétences ciblée.

---

## 6. Lois Didactiques Fondamentales

1. **Causalité des Livrables :** Aucun livrable aval ne peut précéder ses intrants logiques validés (l'analyse métier précède les missions, les compétences précèdent les UAs, le code de référence précède les tutoriels).
2. **Interdiction de l'Hyper-Segmentation (Non-Saucissonnage) :** Interdiction de saucissonner une tâche consistante en micro-fiches artificielles. La cohésion de l'apprentissage prime sur un découpage rigide à la minute.
3. **Généricité Absolue des Intitulés :** Tout titre de concept, de notion ou de tutoriel est 100% générique et transférable (aucun nom de table, de base de données ou d'écran propre à un projet particulier dans le titre).

---

## 7. Grammaire Normative de Codification (SSOT)

| Composant | Format | Regex | Exemple | Définition & Rôle |
| :--- | :--- | :--- | :--- | :--- |
| **Niveau Métier** | `N[1-9]` | `^N[1-9]$` | `N1`, `N2`, `N3` | Palier de qualification générique. |
| **Phase Didactique** | `PH-[DPR]` | `^PH-[DPR]$` | `PH-D`, `PH-P`, `PH-R` | `PH-D` Découvrir (Tutos/Labs), `PH-P` Prototyper (Live Coding 40 min), `PH-R` Réaliser (Projet). |
| **Mission** | `M[1-9]` | `^M[1-9]$` | `M1`, `M2` | Macro-situation professionnelle du RAP (Phase 1 & Phase 2). |
| **Compétence** | `C.[N][M][C]` | `^C\.[1-9][1-9][1-9]$` | `C.111`, `C.312` | `[Niveau][Mission][OrdreCompétence]`. Capacité observable du RC (Phase 3). |
| **Domaine** | `D.[N][M][C].[D]` | `^D\.[1-9][1-9][1-9]\.[1-9]$` | `D.111.1`, `D.312.1` | `[Compétence].[OrdreDomaine]`. Découpage technique de la compétence (Phase 3). |
| **Unité d'Apprentissage** | `UA.[N][M][C].[D][U]` | `^UA\.[1-9][1-9][1-9]\.[1-9][0-9]$` | `UA.111.11`, `UA.351.12` | `[Compétence].[Domaine][NumUA]`. Bloc didactique certifiant (Phase 4). |
| **Tutoriel** | `T.[NMC].[DUT]` | `^T\.[1-9][1-9][1-9]\.[1-9][0-9][1-9]$` | `T.111.121`, `T.312.111` | Fiche atomique pas-à-pas (< 30 min, Phase 6 & Phase 7). |

---

## 8. Échelle de Maturité des UAs (Tâche ➔ Veille ➔ Lab ➔ Tutoriel)

Chaque Unité d'Apprentissage (UA) relève d'un des 4 niveaux de maturité didactique :

0. **Niveau 0 — Tâche (`[UA-tâche]`) :** Étape opérationnelle, cadrage ou rituel Scrum de sprint (sprint planning, daily, démonstration, rétrospective). Titre obligatoirement qualifié par le sprint : `[Intitulé] (Sprint [N])`.
1. **Niveau 1 — Veille (`[UA-veille]`) :** Fiche d'état de l'art, lecture critique, veille technologique et benchmark conceptuel (`*-veille.md`, sans TP).
2. **Niveau 2 — Lab (`[UA-lab]` — Niveau par défaut) :** Atelier pratique articulé en tâche(s) tuto-lab (théorie et pratique d'assimilation hors projet) puis en tâche(s) d'application directe sur le projet d'imitation (`*-lab.md`).
3. **Niveau 3 — Tutoriel (`[UA-tuto]`) :** Cursus complet d'autoformation méthodique 20/80 (`*-tuto.md`) articulé en tutoriels atomiques `T.[NMC].[DUT]`.

> [!IMPORTANT]
> **Règle d'Or Didactique (SSOT) :**  
> **Le code certifiant de chaque UA est rigoureusement immuable : `UA.[NMC].[DU]`.**  
> Le niveau de maturité est porté par son badge d'étape (`[UA-tâche]`, `[UA-veille]`, `[UA-lab]`, `[UA-tuto]`) et son attribut dans la fiche (`- **Maturité :**`). Les `UA-tuto` ne suivent pas le plan des `UA-lab` :
> - Les `UA-lab` sont formalisées en format YAML natif selon le gabarit officiel `gabarit-ua-lab.yml` (tâches tuto-lab d'assimilation et application directe sur le projet d'imitation, livrables documentaires dans `docs/` par phase de développement).
> - Les `UA-tuto` sont formalisées en format YAML natif selon le gabarit officiel `gabarit-ua-tuto.yml` (cadrage didactique d'autoformation 20/80 en Phase 4, starter `dossier-depart/` et code cible, dont la scénarisation séquentielle en tutoriels atomiques $T.[NMC].[DUT]$ relève exclusivement de la Phase 6).

---

## 9. Déclinaisons Opérationnelles & Références SSOT

- **Cartographie des Phases & Frontières Inviolables :** Les missions, livrables et limites strictes de chaque phase du workflow (Phases 00 à 07) sont régis par la règle officielle :  
  👉 [08-phases-missions-frontieres.md](./08-phases-missions-frontieres.md)
- **Typologie des Ateliers & Tutoriels (Phases 4, 6, 7) :** La formalisation des ateliers guidés (`tuto-atelier`, `tuto-atelier-notions`), les journaux CLI (`.command.md`) et les diaporamas Marp relèvent de la ressource normative :  
  👉 [maturation-et-typologie-ua-tuto.md](../resources/maturation-et-typologie-ua-tuto.md)
- **Organisation des Livrables sur le Poste Apprenant :** La cartographie des dossiers (`src/`, `docs/`, `sprints/`, etc.) relève des ressources spécifiques de chaque palier :  
  👉 [organisation-livrables-n1.md](../resources/organisation-livrables-n1.md)  
  👉 [organisation-livrables-n2.md](../resources/organisation-livrables-n2.md)  
  👉 [organisation-livrables-n3.md](../resources/organisation-livrables-n3.md)

---

## 10. Didactique de la Dette Méthodologique Émergente

Le constat d'irritant ou de dette technique et méthodologique en Sprint Retrospective sert de moteur naturel d'apprentissage :
- **Principe Fondamental :** Réalisation directe sans cadrage lourd $\rightarrow$ Choc didactique et constat de dette en rétrospective $\rightarrow$ Émergence de la nouvelle compétence méthodologique au sprint suivant.
- **Résolution Contextuelle par Palier :** L'agent consulte le guide conceptuel universel (`strategie-dette-didactique.md`) et la matrice spécialisée correspondant au palier déclaré dans son persona officiel :
  - Palier N1 : `strategie-dette-didactique-n1.md`
  - Palier N2 : `strategie-dette-didactique-n2.md`
  - Palier N3 : `strategie-dette-didactique-n3.md`
