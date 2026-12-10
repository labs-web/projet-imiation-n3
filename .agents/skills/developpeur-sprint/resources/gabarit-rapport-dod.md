# Gabarit : Rapport de Conformité DoD (`rapport-dod-sprint-N.md`)

## 1. Fiche d'Identification
- **Sprint :** Sprint [N] — [Intitulé]
- **Date :** [YYYY-MM-DD]
- **Responsable :** Lead Tech & Équipe de Développement

## 2. Contrôles Techniques & Qualité
- **Architecture :** Respect 2 couches (`Contrôleur mince -> Service -> Eloquent`), zéro logique SQL dans les contrôleurs.
- **Sécurité :** Validation `FormRequest`, CSRF/XSS, `Policy` / `Gate` / Enum `UserRole` et Sanctum vérifiés.
- **Tests Automatisés (`php artisan test`) :** Nombre de tests passés, 0 échec, 0 erreur (`RefreshDatabase` sur MySQL).
- **Frontend & Build (`npm run build`) :** Compilation Vite sans erreur et rendu responsive Tailwind / Preline UI.
- **Documentation & Liens :** UTF-8 sans BOM, <= 150 lignes, zéro tableau dans les docs Scrum, zéro mention au flux interne, liens relatifs valides.
