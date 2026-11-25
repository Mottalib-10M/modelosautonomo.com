# Rapport de construction — modelosautonomo.com (état au 2026-11-25)

## Fait
- Étapes 1-2 : volumes (313 065/mois, 18 requêtes) et SERP (GO) dans ~/Documents/GitHub/reports/es-autonomos-modelos-*.
- Étape 3 : _trame/_cfg-modelosautonomo.com.json (port 6240), site généré, npm install.
- Moteur src/lib/engine (31 tests verts), params-2026.json (2026 + 2027, RDL 43/2026), 18 minis.
- Charte espagnole (rouge #AA151B, jaune #F1BF00), favicon/logo M.
- Pages service es/en, MethodPage es/en.
- KP page par page (Espagne, 2026-11-25) : reports/volumes-pages.tsv, check-volumes-pages OK (313 065).
- Domaines : reports/DOMAINES.md (préféré modelosautonomo.com).

## En cours
- Contenu src/content/*.ts (4 agents : IVA, IRPF+censo, retenciones, accueil).

## Reste
- build + npm run check à 0, OG, commit local, testeurs naïfs (3 rounds max jusqu'à ≥ 7).
