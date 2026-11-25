# Test naïf, testeur 2 : Hugo, 23 ans, dev freelance à Barcelone, autónomo depuis peu

Contexte : il a cherché « modelo 303 autonomo » sur Google.es, cliqué sur « Autónomo 2026: modelos de Hacienda, cuánto pagas y plazos ». Il sait seulement qu'il a « el 303 y el 130 » chaque trimestre. Il facture des startups.

## 1. Concept

**Après 5 s (01-accueil-1)** : « Ok, c'est un calculateur : je tape ce que j'ai facturé et mes frais, il me dit combien je paie pour le 303 et le 130 et jusqu'à quand. » Le titre « Autónomo en 2026: tus modelos, lo que pagas y cuándo » colle au résultat Google et la phrase d'accroche cite pile ses deux mots-clés (« el IVA del modelo 303, el pago a cuenta del IRPF del modelo 130 »). Il voit tout de suite qu'il est au bon endroit. C'est le gros point fort.

**Après 2 min** : « C'est une calculette + un guide de tous les modèles d'Hacienda pour autónomos, gratuit, indépendant ("no somos asesoría ni la Agencia Tributaria, sin comisiones"), qui calcule dans le téléphone. » Il a compris qu'il y a une page par modèle, chacune avec son petit calculateur.

- Clair ? Oui pour le « quoi ». Moins pour le « comment remplir mon cas à moi ».
- Pour qui ? Les autónomos en estimación directa, ce qui est son cas (« programadores » est cité noir sur blanc dans 01-accueil-suite9, ça le rassure).
- Bénéfice concret : savoir combien mettre de côté et la date limite (« Plazo de los dos: 1 de febrero de 2027 »). Les numéros de casillas lui serviront quand il remplira le formulaire.

## 2. « Tout le monde peut-il comprendre ? »

**Verdict : le haut de page oui, le résultat du calculateur non.** Hugo comprend l'idée en 5 s, mais il décroche à trois endroits :

1. **Le résultat de l'accueil** : « Restado: tus 130 anteriores de este año (estimados con los trimestres anteriores) 3192 € ». Il vient de s'inscrire, il n'a jamais payé de 130. D'où sortent ces 3192 € ? Il ne voit pas qu'ils viennent des hypothèses « Facturado en los trimestres anteriores del año, sin IVA: 27.000 € ».
2. **Le bloc « Cambiar otros datos (opcional, rellenos con valores de ejemplo) »** : il ressemble à un encadré de texte, pas à un bouton. Hugo ne voit pas qu'on peut l'ouvrir. Or c'est là que sont les champs qui changent le plus son résultat (trimestres d'avant, retenues).
3. **Les longs textes** sous les calculateurs (références au BOE, articles, « Orden HAC/1526/2024 », « art. 30.5 de la Ley 39/2015 »). Il ne les lit pas. Ça fait sérieux mais il zappe.

## 3. Parcours écran par écran

| Écran | Ce qu'il comprend | Où ça coince |
|---|---|---|
| 01-accueil-1 | Le titre, la promesse, le premier champ « Lo que has facturado este trimestre, sin IVA ». Aide utile : « Suma de las bases de tus facturas (antes de IVA y de retención) ». | Trois champs de dépenses d'affilée : « Gastos del trimestre con IVA… sin contar el IVA » puis « Otros gastos que no llevan IVA ». « Con IVA … sin contar el IVA » dans la même phrase l'embrouille une seconde. Les liens « ¿Otro caso? » se lisent bien. |
| 01-accueil-suite1 | « ¿A quién facturas? » : il comprend qu'il doit choisir. L'aide « Si facturas a empresas o autónomos como profesional, te retienen IRPF en cada factura » le concerne directement. | Par défaut « A particulares (sin retención) » alors qu'il facture des startups : s'il ne change pas, son 130 est faux. Le bloc « Cambiar otros datos » a l'air figé (pas de flèche visible). « Estimación directa simplificada: Sí » : il ne sait pas si c'est son cas. |
| 01-accueil-suite2 | « A pagar en el 4T (303 + 130) 2205 € », avec le détail 303 / 130, puis la date. Le bandeau jaune « Ejemplo, no son tus datos » évite la panique. « Todo se calcula en tu teléfono: no guardamos ni enviamos nada » le rassure. | « Restado: … 3192 € » affiché en positif sous « Modelo 130 840 € » : il ne sait pas si 840 est avant ou après la soustraction. Il ne comprend pas d'où viennent 3192 €. |
| 01-accueil-suite3 | Le paragraphe qui explique le 303 et le 130 et les dates. Mention « Radif Partners, independiente ». | Gros pavé, il le saute. Le bas montre un menu en liste (IVA, IRPF…), utile. |
| 01-accueil-suite4 | Les catégories de modèles avec un sous-titre en clair (« si pagas a profesionales », « si alquilas un local »). Très lisible. | « Modelo 037 (suprimido) » : pourquoi lister un modèle qui n'existe plus ? « Declaración trimestral » et « IVA de autónomos » à côté de « Modelo 303 » : il ne voit pas la différence. |
| 01-accueil-suite5/6 | « Qué hace la calculadora de arriba » : la phrase clé pour lui, « Si tus clientes son empresas y te retienen el 15 % (o el 7 % en tus primeros años), elige la retención: verás que muchas veces el 130 sale a cero. » Une info précieuse… | …mais elle arrive après 5 écrans de défilement, et il ne la lira pas. « abre las opciones avanzadas » : le mot « avanzadas » ne correspond à aucun libellé visible (le bloc s'appelle « Cambiar otros datos »). |
| 01-accueil-suite7 | « Real Decreto-ley 43/2026 … ya está aplicado » : rassurant (« c'est à jour »). | « el pago del 130 al 19 % en 2027 » alors que tout le reste dit 20 %. Il se demande quel taux s'applique à lui. |
| 01-accueil-suite8 à 10 | Section « según tu perfil » : il se reconnaît dans « programadores ». | Texte dense : ROI, recargo de equivalencia, módulos… Hors sujet pour lui, il décroche. |
| 01-accueil-suite11/12 | Calendrier 2026 : 1T 20 avril, 2T 20 juillet, 3T 20 octobre, 4T 1 février 2027. C'est exactement ce qu'il veut savoir. | Le calendrier est tout en bas, après des pavés. Il ne le trouvera probablement pas. |
| 02-menu-1 / suite1 | Menu clair, regroupé par thème, chaque modèle a une explication entre parenthèses. | Long (toutes les sections ouvertes). Pas d'entrée « Calendario » ni de recherche. |
| 03-es-modelo-303-1 | « Modelo 303: calcula el IVA de tu trimestre » : immédiat. « verás si pagas, compensas o pides la devolución ». | « Ventas del trimestre al 21 %, sin IVA (base imponible) » : le mot « Ventas » le surprend un peu (lui, il « facture » des services), mais ça passe. |
| 03-…-suite1 | « Resultado: a ingresar 1365 € », casillas 27 et 45 : utile pour remplir. Lien « Calcular el trimestre completo (303 y 130) → ». | Aucun champ pour les clients étrangers. La casilla 59 n'apparaît que plus bas, dans le texte. |
| 03-…-suite2 à 6 | Tableau casilla par casilla, exemple sur 3 trimestres, cas négatif reporté. Pédagogique. | « 1T del ejemplo » alors que le calculateur est sur 4T. « Seguimos con el mismo diseñador » : quel designer ? Il n'a pas été présenté dans ce qu'il voit. La phrase sur les clients UE (« van a la casilla 59 … modelo 349 ») l'intéresse s'il a une startup européenne, mais elle est noyée. |
| 04-es-modelo-130-1 | « Pagas el 20 % de lo que llevas ganado en el año, menos lo ya adelantado » : enfin une phrase simple. | « Acumulado del año: en el 3T, enero a septiembre » alors que le trimestre choisi est 4T. Petite incohérence. |
| 04-…-suite1/2 | « Pagado en los 130 anteriores de este año » est ici un vrai champ : clair. « Modelo 130: a ingresar 2580 € ». | Les retenues (son cas) sont cachées dans « Cambiar otros datos » à « 0 € », et il n'y a pas de « ¿A quién facturas? » comme sur l'accueil. « Incluye gastos de difícil justificación … 2100 € » apparaît *après* le 20 %, donc l'ordre du calcul est flou. Les « pagos anteriores » s'affichent « -1200 € » ici alors que l'accueil affiche « Restado … 3192 € » en positif. |
| 04-…-suite3 à 6 | Tableau des casillas 01 à 19 : utile au moment de remplir. | « Minoración del art. 110.3.c) RIRPF » : incompréhensible pour lui. |
| 05-es-modelo-111-1 | La phrase qui lui évite une erreur : « si son tus clientes quienes te retienen a ti, no presentas el 111 ». Parfait. | Rien de bloquant. |
| 05-…-suite1 à 6 | Calcul clair (225 €), tableau des taux : il découvre le « 7 % » pour un « Profesional en su año de inicio y los dos siguientes ». | Le 7 % est expliqué du point de vue de celui qui paie (« te lo comunique por escrito »). Il ne comprend pas que c'est *lui* qui doit l'envoyer à ses clients startups. Info utile mais mal orientée pour lui. |
| 06-es-modelo-036-1 | « El modelo 036 es tu ficha ante Hacienda » : excellent. | Le calculateur demande la date en 3 champs (jour à taper, mois, année). « Día del hecho » est du jargon. Le résultat se résume à « date + 1 mois ». |
| 06-…-suite1 à 6 | Le tableau « Qué decides / Qué obligación te crea » est très utile pour vérifier ce qu'il a coché à l'inscription. L'encadré 036 / RETA est clair. | « quedar sin encaje censal », « RGAT » : jargon. |
| 07-es-baja-autonomo-1 à 6 | Clair : deux démarches, deux délais, dates en gros. L'exemple de l'électricien suit des étapes numérotées. | Pas pour lui aujourd'hui. Toujours 3 champs pour une date. |
| 08-es-modelo-347-1 à 6 | « ¿Este cliente o proveedor va al 347? » → « Sí ». Question oui/non, réponse directe : très bien. L'aide « Sin las facturas con retención de IRPF ni las operaciones con la UE » le concerne. | Il ne fait pas le lien entre cette aide et « mes factures aux startups ont une retenue, donc elles ne vont pas au 347 ». Avec l'exemple par défaut (« Sí »), il risque de croire qu'il doit déclarer chaque startup qui dépasse 3005 €. |

## 4. Chaque fonction

| Fonction | Trouvée ? | Comprise ? | Utile pour lui ? | Évidence /5 |
|---|---|---|---|---|
| Calculateur 303 + 130 (accueil) | Oui, immédiatement | La saisie oui. Le résultat à moitié (« Restado 3192 € ») | Très, c'est sa question | 3/5 |
| Choix « ¿A quién facturas? » | Oui | Oui grâce à l'aide | Décisif pour lui (startups) | 3/5 (le défaut « particulares » le piège) |
| « Cambiar otros datos » | Vu, mais pas compris comme ouvrable | Non | Crucial (trimestres d'avant, retenues) | 1/5 |
| Calculateur 303 seul | Oui (menu) | Oui | Oui | 4/5 |
| Calculateur 130 seul | Oui | Oui, sauf les retenues cachées | Oui | 3/5 |
| Calculateur 111 | Oui | Oui | Surtout pour savoir qu'il n'est *pas* concerné | 4/5 |
| Calculateur 036 (délai) | Oui | Oui | Faible aujourd'hui | 3/5 |
| Calculateur baja | Oui | Oui | Pas pour lui | 4/5 |
| Calculateur 347 | Oui | Oui | Peut l'induire en erreur sur son cas | 4/5 |
| Calendrier des dates | Seulement en bas de l'accueil | Oui | Très | 2/5 (trop caché) |
| Tableaux de casillas | Oui, sous chaque calculateur | Oui | Oui le jour où il remplit | 4/5 |
| Menu ☰ | Oui | Oui | Oui | 4/5 |
| Lien « Calcular el trimestre completo (303 y 130) → » | Oui | Oui | Oui | 4/5 |

## 5. Enchaînement et navigation

- Bon : chaque page modèle renvoie vers le calcul complet. Le fil d'Ariane « Inicio / … » est présent, et le menu est structuré par thème avec un sous-titre humain.
- Les liens « ¿Otro caso? » en haut de l'accueil sont malins : il voit en 2 s que le site couvre aussi l'alta, la baja, etc.
- Problème : tout le contenu sous chaque calculateur se ressemble (pavé, « Leer todo el párrafo », bloc éditeur, puis sections juridiques). Il ne sait pas où s'arrêter, et les infos qui le concernent (retenue 7 %, calendrier) sont noyées.
- Il manque l'étape suivante : « j'ai mon chiffre, je le dépose où ? ». Aucun bouton visible vers la sede de l'AEAT à côté du résultat.
- La présentation n'est pas la même d'une page à l'autre : « Restado … 3192 € » en positif sur l'accueil, « -1200 € » sur la page 130. Les retenues sont un menu déroulant sur l'accueil mais cachées sur la page 130.

## 6. Difficultés classées

1. **Défaut « A particulares » + retenues cachées (01-accueil-suite1, 04-…-suite1)**. Hugo facture des startups. S'il ne change pas le choix, son 130 est surévalué. Sur la page 130, la retenue est cachée à 0 €.
   Recommandation : poser la question en premier, sans valeur par défaut, et l'ajouter aussi à la page 130.
   Texte : « ¿A quién facturas? — Elige: Empresas o autónomos (te retienen 15 %) · Empresas, en tus 3 primeros años (7 %) · Particulares (sin retención) ».

2. **« Restado: tus 130 anteriores… 3192 € » incompréhensible (01-accueil-suite2)**. Un nouvel autónomo croit qu'on lui attribue des paiements qu'il n'a jamais faits.
   Recommandation : sortir la question des trimestres précédents en champ visible.
   Texte : « ¿Es tu primer trimestre como autónomo? Sí / No ». Si « No », afficher « Facturado de enero al trimestre anterior ». Dans le résultat, écrire « Ya pagado en 130 anteriores: −3192 € » avec le signe moins.

3. **« Cambiar otros datos » ne ressemble pas à un bouton (01-accueil-suite1, 03, 04, 05, 08)**.
   Recommandation : ajouter un chevron et un verbe.
   Texte : « ▸ Ajustar a tu caso (trimestres anteriores, retenciones…) ». Dans le texte, remplacer « abre las opciones avanzadas » par le même libellé.

4. **Le 7 % de début d'activité est mal orienté (05-…-suite6, 01-accueil-suite6)**. L'info est la plus rentable pour lui, mais elle est écrite pour celui qui paie.
   Recommandation : un encadré court sur l'accueil près de « ¿A quién facturas? ».
   Texte : « ¿Empezaste hace menos de 3 años? Puedes facturar con retención del 7 % en vez del 15 %: díselo por escrito a tus clientes. »

5. **Taux 20 % vs 19 % (01-accueil-suite7)**. Il ne sait plus lequel s'applique.
   Texte : « En 2026 el 130 es el 20 %. Desde 2027 baja al 19 % si [condición]. »

6. **Le calendrier est enfoui (01-accueil-suite11/12)**. C'est la 2e info qu'il cherche après « combien ».
   Recommandation : un lien « Ver todas las fechas » sous « Plazo de los dos », et une entrée « Calendario » dans le menu.

7. **Pas d'étape suivante après le résultat (toutes les pages calculateur)**.
   Texte sous le résultat : « Siguiente paso: presenta el 303 y el 130 en la sede de la AEAT con estas cifras → ».

8. **Petites incohérences qui font douter (03-…-suite3, 04-…-1)** : « 1T del ejemplo » sous un calculateur réglé sur 4T, « en el 3T, enero a septiembre » avec 4T choisi, « Seguimos con el mismo diseñador » sans designer présenté, le 347 dont l'exemple dit « Sí » alors que ses factures avec retenue sont exclues.
   Recommandation : aligner l'aide sur le trimestre choisi.
   Texte : « Acumulado del año: de enero a diciembre » (dynamique). Pour le 347 : « ¿Tus facturas llevan retención de IRPF? Entonces ese cliente no va al 347. »

## 7. À garder

- Le titre et la phrase d'accroche de l'accueil, alignés mot pour mot sur sa recherche.
- Le calculateur 303 + 130 en tête de page, avec un total unique et une date limite.
- Le bandeau jaune « Ejemplo, no son tus datos — cambia cualquier cifra para ver tu resultado ».
- « Todo se calcula en tu teléfono: no guardamos ni enviamos nada » et « no somos asesoría ni la Agencia Tributaria, sin comisiones ».
- Les sous-titres humains des modèles (« si pagas a profesionales », « alta y cambios en Hacienda »).
- La phrase du 111 : « si son tus clientes quienes te retienen a ti, no presentas el 111 ».
- « El modelo 036 es tu ficha ante Hacienda » et le tableau « Qué decides / Qué obligación te crea ».
- Le 347 sous forme de question oui/non avec « Sí » en gros.
- Les tableaux casilla par casilla pour le jour où il remplit.

## 8. Notes

Clarté : 7/10
Facilité : 6/10
Utilité : 7/10
