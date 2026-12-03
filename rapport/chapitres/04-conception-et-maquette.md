# Chapitre 4 : Conception Graphique, User Flow et Maquette

Ce chapitre décrit l'UI Kit, le parcours utilisateur modélisé et le prototype interactif livré à l'issue du Sprint 0.

---

## 1. UI Kit et Charte Graphique (Preline UI)

La spécification visuelle (`docs/conception/ui-kit.md`) définit un Design System sobre basé sur **Tailwind CSS** et **Preline UI** :
- **Couleur primaire :** `indigo-600` (`#4f46e5`) pour les actions principales et états actifs, avec survol `indigo-700`.
- **Couleurs de catégories :** Émeraude (*Carrière & Insertion*), Ambre (*Technique & Laravel*), Ciel (*Architecture & Méthodologie*), Violet (*Veille & Outils*).
- **Neutres et lisibilité :** fond général `slate-50`, cartes `white` bordées en `slate-200`, texte principal `slate-900`.
- **Accessibilité :** contrastes conformes à la norme **WCAG AA** (ratio supérieur à 4.5:1) et focus clavier visible.

---

## 2. User Flow de la Page d'Accueil

Le parcours utilisateur (`docs/conception/user-flow.md`) structure la navigation en cinq étapes fluides :
- **Atterrissage :** découverte immédiate de la proposition de valeur dans la *Hero Section*.
- **Filtrage et recherche :** sélection d'une catégorie ou saisie d'un mot-clé sans rechargement de page.
- **Sélection :** lecture de l'extrait sur une carte d'article.
- **Consultation :** ouverture de la modale de lecture complète avec profil de l'auteur.
- **États d'erreur :** message clair lorsqu'aucun article ne correspond au filtre actif.

---

## 3. Prototype Interactif de la Page d'Accueil

La maquette a été développée en HTML5, Tailwind CSS, Preline UI et Alpine.js (`docs/conception/maquettes/index.html`, spécifiée dans `docs/conception/maquettes-sprint-1.md`).
Elle intègre six zones fonctionnelles :
- **Zone 1 :** barre de navigation fixe avec recherche temps réel et menu hamburger mobile.
- **Zone 2 :** *Hero Section* avec accroche claire et 4 indicateurs clés (*30+ Lauréats*, *50+ Articles*, *100% Retours réels*, *< 300 ms*).
- **Zone 3 :** barre de filtres interactifs par catégorie gérée par Alpine.js.
- **Zone 4 :** grille responsive de cartes d'articles (1 colonne sur mobile, 2 sur tablette, 3 sur desktop).
- **Zone 5 :** modale de lecture complète présentant l'article et la biographie de l'auteur.
- **Zone 6 :** pied de page institutionnel structuré.
