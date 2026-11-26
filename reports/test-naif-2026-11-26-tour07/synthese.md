# Tour 07 : synthèse (commit testé 7c5c611, factory du 25/11 et du 26/11 portée)

| Testeur | Clarté | Facilité | Utilité |
|---|---|---|---|
| 1 Silvia, 45, formatrice (accueil, 15 %, 6 500 / 800) | 8 | 7 | 8 |
| 2 Álvaro, 24, illustrateur (303, 3 200 / 450) | 8 | 7 | 8 |
| 3 Rosa, 61, couturière (347, sans retenue, 4 800) | 7 | 7 | 8 |
| Moyenne | 7,7 | 7,0 | 8,0 |

Avant le portage (tour 6, 6394a70) : 6,3 / 5,7 / 7,7. Aucune note sous 6, chaque moyenne ≥ 7.
Acquis (3/3) : promesse du premier écran, question de retenue en boutons, résultat en haut des outils 303 et 347,
aide « 1210 € con IVA → 1000 € », menu par situation, « no guardamos ni enviamos nada », site indépendant.

## Difficultés

| Difficulté | Testeurs | Décision |
|---|---|---|
| Page 303 : trimestre par défaut 1T, délais d'avril 2026 déjà passés (l'accueil et le 130 sont au 4T) | 1, 2, 3 | non retenu pour ce tour (site validé, toute retouche invaliderait la version testée) ; piste simple : `trimestreFeld(l)` (4T) dans m303, comme le reste du site |
| Après la saisie sur l'accueil, l'écran « -1 » montre les rubriques et non le résultat | 1, 2, 3 | non retenu : dispositif de capture (`captures.mjs` garde la position du dernier champ quitté), défaut de factory noté ; le résultat est dans les captures suite1/suite2 |
| Encadré « Tus retenciones ya cubren el 130: lo presentas a cero. Si el 70 % … no lo presentas » jugé contradictoire | 1 | non retenu pour ce tour ; à réécrire avec rigueur (la dispense vise les ingresos de l'année précédente, art. 109.1 RIRPF) : deux phrases selon le cas |
| « Exento (sanidad, formación…) » dans le calendrier fait douter une formatrice | 1 | non retenu : fait exact sous conditions (art. 20.Uno.9 et 10 LIVA : enseignement et formation professionnelle par entité autorisée, cours particuliers sur des matières des plans officiels) ; piste : aide « mira si tus facturas llevan IVA » dans l'outil de l'accueil |
| Phrase « artistas que ceden derechos de autor … sin IVA » qui inquiète un illustrateur | 2 | non retenu : fait exact et sourcé (art. 20.Uno.26 LIVA) ; piste : la mettre en repli conditionnel |
| Valeurs d'exemple dans les champs (9000 / 2500 / 900) non reconnues comme exemple | 1, 2, 3 | non retenu : personnage d'exemple unique imposé par la factory ; la mention d'exemple est posée par la trame |
| 347 : pas d'étape suivante (« qui le présente, avec quoi ») ; bouton de sortie 303/130 hors sujet | 3 | non retenu pour ce tour ; piste : ligne « tú o tu gestoría, NIF y desglose por trimestres » et CTA propre au 347 |
| Exception « módulos / SII » du texte replié du 347 qui sème le doute | 3 | non retenu : texte de fond replié, exact ; réécriture en langage simple au prochain lot |
| 347 introuvable sans son numéro (« operaciones con terceros ») | 3 | non retenu pour ce tour ; piste : libellé « clientes o proveedores de más de 3005 € al año » dans le menu |
| Jargon des résultats (casillas, devengado, rendimiento neto, Ejercicio, umbral) | 1, 2, 3 | non retenu : les casillas servent à vérifier le travail de la gestoría ; piste : casilla en second plan |
| Ligne « Menos lo ya pagado… -0 € » | 1, 3 | non retenu pour ce tour ; piste : afficher la ligne seulement si le montant est non nul |
| Date limite loin du gros chiffre sur l'accueil ; pas de ligne résumé en haut de l'outil de l'accueil | 1 | non retenu pour ce tour ; piste : date dans `sub` du résultat |
| Trois entrées TVA voisines dans le menu (303, Declaración trimestral, IVA de autónomos) | 2 | non retenu pour ce tour : libellés à revoir au prochain lot |
| Format des nombres (« 9000 » / « 36.000 ») | 2 | non retenu : norme es-ES (pas de séparateur sous 10 000) |
| Deux replis à la suite (« Leer el resto » / « Leer la explicación completa ») | 2 | non retenu : libellés de trame (Clamp, Fond), défaut de factory déjà noté |
| « ¿Y en los trimestres anteriores? » par défaut « lo mismo » pour une débutante | 1 | non retenu : l'hypothèse est affichée dans le résultat (« Supuesto… cámbialo arriba ») et l'option « Nada: empecé este trimestre » existe |
