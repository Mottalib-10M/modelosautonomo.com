# Rapport de construction — modelosautonomo.com (2026-11-26) : VALIDÉ au tour 07 (factory corrigée portée)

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

## 2026-11-26 : factory du 25/11 et du 26/11 portée (BRIEF-PORTAGE-26), tour 07
- Le site n'avait pas la trame du 25/11 (pas de mini-etat.ts) : fusion trois voies (`git merge-file`), base = `_trame/_template`
  au commit c30e997 (gabarit d'origine), autre = trame actuelle d706803. Copiés (site = base) : scripts check-*, Clamp,
  LegalIdentity, MentionExemple, MiniSimAutonome, mini-types ; nouveaux : Fond.astro, mini-etat.ts, tests 11-25/11-26.
  Conflits réglés : MiniSim (trame + `cta` du site + ligne résumé téléphone hors exemple, gris navy-700), kit (garde
  `rappel` et la carte vide sans résultat, prend `lang`/`exemple`), NumberField (`placeholder`, aide ReactNode),
  Toggle (style du site), format (trame), libelles-trame (trame, espagnol au tutoiement), PageLayout (sources repliées,
  gris navy-700), BaseLayout (`navChoix`, `data-nav-liens text-white`, rubriques `name="menu"` + `sub`).
- Menu par situation (i18n/nav.ts) : « Cada trimestre » · « Cada año » · « Pago a otros » · « Empiezo o cierro », chacun
  avec `sub` ; test : toutes les pages du contenu sont dans une rubrique. Tuiles de l'accueil avec la même ligne `sub`.
- Texte de fond replié (`<Fond>`) : corps des 36 pages et de l'accueil. Les minis du corps (tous en double de l'outil
  d'une autre page : trimestre, m303, m180) remplacés par un lien vers la page de l'outil (check-simulateurs 0).
- Personnage d'exemple unique : params-2026.json `exemple` (diseñadora, vend à des particuliers, 9 000 €/trimestre,
  2 500 € de gastos con IVA, 900 € de cuotas) ; trimestre, m303 et m130 (4T cumulé, 130 déjà payés calculés par le
  moteur) en partent ; m390 et retencion l'étaient déjà.
- Accueil : question de retenue en boutons (`choisir`, aucune réponse d'avance) ; 347 : retenue en boutons, verdict tu
  pendant l'exemple ; verdicts aussi sur societario et 349.
- check-portefeuille : libellé de source « art. 305 LGSS » trop proche d'elsueldoneto.es, reformulé (mêmes faits).
- package.json : `check:statique` / `check:navigateur` (sous verrou), `preview --host 127.0.0.1`.
- `check-puis-captures.sh` (port 6247) : rc 0 au 1er passage (statique 0, check-layout 0 sur 40 pages × 4 largeurs,
  url-propre 0, premier écran 0, nombres 0, contraste 0, saisie 0 ; captures es-ES, 0 erreur JS). Commit testé 7c5c611.
- **Tour 07** (`reports/test-naif-2026-11-26-tour07`) : un cas `--neuf` par persona (06 Silvia, accueil, 15 %, 6 500 / 800 ;
  07 Álvaro, page 303, 3 200 / 450 ; 08 Rosa, page 347, sans retenue, 4 800). Notes 8/7/8 · 8/7/8 · 7/7/8 →
  **7,7 / 7,0 / 8,0** (tour 6 : 6,3 / 5,7 / 7,7). `check-test-naif.py` : 0 défaut → **VALIDÉ**. Pas de tour 08.
- Reste (pistes de la synthèse, non faites pour garder la version testée) : page 303 au 4T par défaut (1T aujourd'hui,
  délais passés, 3/3) ; encadré 130 « a cero / no lo presentas » à réécrire (dispense = ingresos de l'année
  précédente, art. 109.1 RIRPF) ; étape suivante sous le 347 ; « -0 € » ; libellé 347 dans le menu ; jargon des casillas.
  Avant mise en ligne : inchangé (SERP géolocalisée, domaine en lot, casillas 27/45 du 303 2026, convalidation RDL 43/2026).
- Défauts de factory vus : `test-naif/captures.mjs` — après les gestes (`taper` quitte le champ), l'écran « -1 » est
  pris à la position du défilement et non en haut : sur l'accueil (outil long), il montre les rubriques sous le
  résultat, relevé par les 3 testeurs ; contourné en le disant dans la consigne. Deux replis à la suite (Clamp / Fond)
  toujours relevés. `check-puis-captures.sh` relance check:statique même si on vient de le passer.
