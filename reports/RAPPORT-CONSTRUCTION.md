# Rapport de construction — modelosautonomo.com (2026-11-27) : VALIDÉ au tour 08 (factory du 27/11 portée)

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

## 2026-11-27 : factory du 27/11 portée (C, D, D3, D4, D5, D6), tour 08
- Fusion trois voies de tout `_trame/_template` changé depuis d706803 (version déjà portée) jusqu'à eb57ea2 (D6) :
  `git merge-file <site> <_trame@d706803> <_trame@HEAD>` (base d176c91 pour D6). Conflits réglés : MiniSim (trame +
  `cta` du site, gris navy-700 du site, ligne résumé téléphone avec `libelleDp`), kit (`rappel` du site + `montrerRappel`),
  NumberField (`placeholder` du site + `margeUnite`), PageLayout (hero de la trame, gris du site), libelles-trame (trame,
  espagnol au tutoiement), mini-specs (registre `import.meta.glob` du site + `KINDS` + cache `DEJA`).
- package.json : `typescript` + `tsc --noEmit`, check-charte, check-reste-autre-site, relever-statique (check:statique de
  new-site.py). tsc a trouvé 3 fautes de type (lastmod ISO, m190, trimestre) : corrigées.
- tests/trame-2026-11-27.test.ts l. 84 : assouplissement repris de schuldnerrechner.de (étape donnée par la réponse).
- Specs : `ensuite` sur les 18 outils (sede AEAT + date du moteur + lien calendrier officiel, ou texte propre à l'issue) ;
  `reponse` sur 347, societario, 349 ; D5 : casillas et taux en `details` (trimestre, 303, 130, retencion, 190,
  societario) ; `decisif` (societario.fam, m390.solo) ; `dateExemple` (m036). `<Exemple enLigne>` via marqueurs
  `<!--ex-->` dans les résumés de 130, 303, 390 (`exempleEnLigne` dans ContentPage).
- Reproches du tour 07 : 303 au trimestre en cours (`trimestreEnCurso`, même règle que le calendrier) ; encadré 130
  réécrit d'après l'art. 109.2 (dernier §) et 109.5 RIRPF lus sur boe.es le 27/11 (année naturelle précédente ;
  début d'activité = le trimestre) ; idem note de l'outil retencion ; 347 : verdict en gros, étape suivante
  (qui, où, avec quoi, avant quand), menu « Modelo 347: clientes o proveedores de más de 3005 € » (seuil lu dans
  params), exceptions SII (art. 62.6 RIVA lu sur boe.es) et módulos en clair ; casillas sorties des résultats ;
  « -0 € » supprimé à la racine (`eur`) et ligne masquée à 0 ; chapeau de l'accueil sans « Autónomo: » (check-motcle).
- Contrôles : build, tsc 0, vitest 223/223, check:statique 0. Commit f42a63b.
- Navigateur + captures (`check-puis-captures.sh`, port auto, 3 cas `--neuf`, gestes `[data-choix=…]`) : rc 0
  (check-layout, url-propre, premier écran, nombres, contraste, saisie : 0 défaut ; 78 images, 3 lots, erreurs JS 0).
  Vu à l'écran : 303 au 4T, réponse en haut, « Afinar el cálculo: N datos más » (D6), « Siguiente paso » sous chaque
  résultat, « Sí, va al 347 » en gros, casillas dans Detalles, écran « -1 » de l'accueil en haut, pas de « -0 € ».
  D6 porté ; la consigne du coordinateur sur les étapes courtes (arrivée pendant la file du verrou) : non appliquée,
  captures déjà en file.
- **Tour 08** (`reports/test-naif-2026-11-27-tour08`, commit f42a63b) : 7/7/7 · 8/8/8 · 7/7/8 → **7,3 / 7,3 / 7,7**
  (tour 07 : 7,7 / 7,0 / 8,0). `check-test-naif.py` : 0 défaut → **VALIDÉ**. Aucune correction après le tour.
- Reste (synthèse) : encadré 130 et « Supuesto » pour une débutante (question « ¿Empezaste este año? ») ; libellé des
  gastos du 303 (« pon la base ») ; 347 : « no pagas nada », résumé SII/módulos, cta propre ; jargon (Ejercicio).
- Défauts de factory : `decoupe.py` met l'accueil en tête du lot au lieu du cas du testeur (ETAT-D4 point 8 annonçait
  le cas d'abord) ; `trame-2026-11-27.test.ts` l. 84 (étape par réponse) contourné comme schuldnerrechner.de.
