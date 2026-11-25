# Rapport de construction — modelosautonomo.com (état au 2026-11-25, en cours)

## Fait
- Volumes (313 065/mois, 18 requêtes) et SERP (GO) : ~/Documents/GitHub/reports/es-autonomos-modelos-*.
- KP page par page (Espagne, 2026-11-25) : reports/volumes-pages.tsv, check-volumes-pages OK.
- Site : 18 pages de contenu es/en (accueil pilier + 17), 36 pages à simulateur, moteur testé (31 tests), params 2026 + 2027 (RDL 43/2026).
- `npm run check` : 0 défaut (dernier passage, commit 741b9e0).
- Domaines : reports/DOMAINES.md (préféré modelosautonomo.com ; .es libre).
- Testeurs naïfs :
  - tour 1 (d939cef) : 6/6/7 · 6/5/8 · 4/4/6
  - tour 2 (b681a43) : 7/6/8 · 7/6/7 · 5/5/6
  - tour 3 (87fcc11) : 7/6/8 · 8/7/8 · 6/5/7
  - tour 4 (741b9e0) : en cours.

## Reste
- Tour 4 jusqu'au seuil (`check-test-naif.py --moyenne-min=7`).
- Avant mise en ligne : SERP géolocalisée dans Chrome ; achat domaine (lot de 15) ; vérifier casillas 27/45 du 303 sur le formulaire 2026 ; RDL 43/2026 à suivre (convalidation).
