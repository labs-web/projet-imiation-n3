# Carte d'Empathie : Blog des Lauréats

> Livrable d'ingénierie logicielle — Étape 7 du flux de développement (Design Thinking : Immersion Utilisateurs).

---

## 1. Contexte & Démarche d'Immersion

L'immersion utilisateurs a été conduite pour comprendre les comportements réels, les blocages psychologiques et les besoins profonds des différentes parties prenantes du projet.
Le recueil a mobilisé des entretiens individuels qualitatifs et des observations auprès de trois groupes cibles (détaillés dans le [rapport d'empathie utilisateurs](./rapport-empathie.md)) :
- Des apprenants actuellement en formation développement web à Solicode Tanger.
- Des lauréats diplômés des promotions précédentes, actuellement en poste de développeur en entreprise.
- Des formateurs et coordinateurs pédagogiques de l'établissement.

---

## 2. La Carte d'Empathie (Les 4 Quadrants)

La synthèse des observations et verbatims recueillis est structurée selon les 4 quadrants fondamentaux de l'empathie :

### A. Ce qu'ils Disent (Verbatims Marquants)
- "Les réseaux sociaux comme LinkedIn sont trop formels ou trop généralistes ; nos partages techniques s'y perdent vite."
- "Quand j'étais apprenant, je ne savais pas du tout à quoi m'attendre pour les entretiens techniques et les tests d'embauche."
- "J'aimerais partager ce que j'ai appris en entreprise, mais créer et maintenir un blog personnel prend trop de temps."
- "C'est difficile de garder le contact avec l'école et les nouvelles promotions une fois qu'on est pris dans le rythme du travail."
- "J'ai besoin de conseils réels sur le marché marocain, pas seulement de théories abstraites lues sur des forums étrangers."

### B. Ce qu'ils Font (Comportements et Pratiques Observés)
- Échangent ponctuellement des conseils ou des offres d'emploi sur des canaux informels éphémères (WhatsApp, serveurs Discord).
- Cherchent des ressources techniques sur Google, mais peinent à trouver des retours d'expérience contextualisés.
- Partagent occasionnellement des extraits de code sur GitHub sans explication narrative autour de leur parcours.
- Consultent majoritairement les contenus web sur leur smartphone pendant les trajets ou pauses.

### C. Ce qu'ils Pensent (Croyances et Préoccupations Implicites)
- "Est-ce que mon expérience est assez légitime pour mériter un article public ?" (Syndrome de l'imposteur chez les jeunes diplômés).
- "Si la plateforme demande trop d'étapes de configuration pour publier, je ne l'utiliserai pas."
- "J'aimerais être reconnu par mes anciens formateurs et pairs comme un professionnel accompli."
- "Les conseils d'un ancien qui a suivi le même cursus que moi ont dix fois plus de valeur que n'importe quel tutoriel générique."

### D. Ce qu'ils Ressentent (Émotions et Sentiments Dominants)
- **Fierté :** Désir sincère de rendre à la communauté ce qu'elle leur a apporté et de valoriser leur réussite.
- **Anxiété :** Appréhension des apprenants face à la transition vers le premier emploi et aux attentes des recruteurs.
- **Isolement technique :** Sentiment éprouvé par certains lauréats lors de leurs premières semaines en entreprise face à des stacks complexes.
- **Bienveillance :** Volonté unanime d'entraide et de solidarité intergénérationnelle entre promotions.

---

## 3. Analyse des Frustrations & Douleurs (Pains)

Les freins majeurs identifiés sont :
- **Perte de capitalisation :** Les retours d'expérience partagés à l'oral ou par message disparaissent sans laisser de trace durable.
- **Complexité des outils existants :** La création d'un blog personnel autonome (hébergement, design, maintenance) représente un coût d'entrée trop élevé pour un jeune actif.
- **Manque de filtre qualité :** Sur les plateformes ouvertes, absence de tri éditorial garantissant la fiabilité technique des articles.
- **Crainte du jugement :** Hésitation à publier par peur des retours négatifs ou du manque de relecture préalable.

---

## 4. Analyse des Aspirations & Gains Attendus (Gains)

Les bénéfices recherchés par les usagers sont :
- **Simplicité extrême de publication :** Un éditeur accessible permettant d'écrire, de sauvegarder en brouillon et de soumettre en quelques clics.
- **Visibilité professionnelle ciblée :** Mise en avant du profil auteur avec liens vers LinkedIn et GitHub facilitant les opportunités professionnelles.
- **Inspiration concrète et locale :** Découverte de parcours authentiques inspirant confiance aux apprenants en formation.
- **Cadre rassurant de modération :** Processus de validation éditoriale qui valide la forme et rassure l'auteur avant parution publique.

---

## 5. Traduction en Opportunités pour le Blog

Ces constats orientent directement l'architecture fonctionnelle de la solution :
- Concevoir un parcours de lecture épuré, centré sur la lisibilité et le confort visuel.
- Intégrer un système de catégories thématiques explicites (Carrière, Laravel, Astuces, Insertion).
- Fournir un profil auteur complet valorisant le lauréat.
- Mettre en place un statut brouillon / soumis / validé pour fiabiliser la production éditoriale.
