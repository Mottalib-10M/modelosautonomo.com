# Rapport de construction — modelosautonomo.com (état au 2026-11-25, en pause)

Pause demandée par le coordinateur (refonte de trame à porter) : pas de nouveau tour de testeurs.

## Fait
- Volumes 313 065/mois (18 requêtes) et SERP (GO) : ~/Documents/GitHub/reports/es-autonomos-modelos-*.
- KP page par page (Espagne) : reports/volumes-pages.tsv, check-volumes-pages OK (313 065).
- Site es/en : accueil pilier + 17 pages, 36 pages à simulateur, moteur testé, params 2026 + 2027 (RDL 43/2026), aucun chiffre en dur dans les minis.
- `npm run check` : 0 défaut au dernier commit.
- Domaines (reports/DOMAINES.md) : préféré modelosautonomo.com ; alternatives modelosautonomo.es (libre sur nic.es), modelosautonomos.com, modeloautonomo.com.
- Icône à lister pour icones-propres (non copiée) : public/favicon.svg (carré rouge #AA151B, coin jaune, M blanc).

## Testeurs naïfs (Clarté/Facilité/Utilité) — NON validé
- tour 1 (d939cef) : 6/6/7 · 6/5/8 · 4/4/6
- tour 2 (b681a43) : 7/6/8 · 7/6/7 · 5/5/6
- tour 3 (87fcc11) : 7/6/8 · 8/7/8 · 6/5/7
- tour 4 (741b9e0) : 7/6/6 · 7/7/8 · 6/6/7
- tour 5 (b2d85f6) : 7/6/8 · 7/6/7 · 6/5/7
- tour 6 (6394a70) : 6/5/8 · 7/7/8 · 6/5/7 (synthèse : reports/test-naif-2026-11-25-tour6/synthese.md)

Ce que les testeurs reprochent encore (tour 6) :
- Accueil : 130 calculé sur des trimestres antérieurs supposés, réglage caché dans « Cambiar otros datos » ; total visible avant la réponse sur la retenue.
- Jargon (casillas, sigles AEAT/RETA/IAE, articles de loi) dans les résultats et les textes sous les calculatrices ; pages longues de type article.
- Pas de « ce qui me concerne » visible ; menu de 17 modèles à plat.
- Incohérences : exemple du 036 (mars vs décembre), page 130 (cumul + retenue en €) vs accueil (trimestre + %), 347 qui répond « Sí » malgré la retenue.

Corrigé après le tour 6 (dernier commit, non testé) : question visible sur les trimestres antérieurs (lo mismo / nada / mi cifra), question de retenue en premier et total masqué sans réponse, exemple 036 lié aux champs, question retenue dans le 347, exemple 130 « acumulado », 303 au 1T par défaut, ligne « Lo normal si eres profesional… » sur l'accueil, aide IVA 4 % / droits d'auteur (art. 20.Uno.26 LIVA).
La refonte de trame annoncée (menu court, texte de fond et sources repliés sous le résultat) répond directement aux reproches de jargon et de longueur.

## Reste
- Porter la refonte de trame, puis un tour 7 jusqu'à `check-test-naif.py --moyenne-min=7`.
- Avant mise en ligne : SERP géolocalisée dans Chrome ; achat domaine (lot de 15) ; vérifier casillas 27/45 du 303 sur le formulaire 2026 ; suivre la convalidation du RDL 43/2026 ; doutes d'agents (115 bureau à domicile, casillas 111/115 de mémoire, taux écrits à la main dans cartes/descriptions).

## Défauts de trame relevés
- Template modifié en cours de construction (clamp.ts) : test trame cassé jusqu'à resynchro.
- MiniSim : `!touched` toujours faux (objet) → mention d'exemple jamais affichée ; corrigé localement (Object.keys(...).length), à corriger dans la trame.
- check-seo : regex SERVICE sans « quienes-somos » (espagnol).
- check-trame : regex de disclaimer sans « estimaci » (espagnol).
- new-site.py écrit icones-drapeau.txt quand « flag » est défini.
- Pas d'échafaudage contenu/tests pour le framework guides dans le template.
- File d'attente du verrou Playwright : attentes longues (lockf -t 600 insuffisant).
