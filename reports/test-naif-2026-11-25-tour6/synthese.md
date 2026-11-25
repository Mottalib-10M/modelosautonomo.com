# Synthèse tour 6 (6394a70)

| Testeur | Clarté | Facilité | Utilité |
|---|---|---|---|
| 1 Silvia, 44, formatrice | 6 | 5 | 8 |
| 2 Álvaro, 24, illustrateur | 7 | 7 | 8 |
| 3 Rosa, 61, traductrice | 6 | 5 | 7 |

Non validé (Facilité 5 chez deux testeurs).

Reproches communs :
- Accueil : le 130 repose sur des trimestres antérieurs supposés, cachés dans « Cambiar otros datos » (lu comme optionnel ou non ouvrable) ; total affiché avant la réponse à la question de retenue.
- 036 : l'exemple dit « 10 de marzo », les champs « 10 de diciembre » (bug).
- 347 : « Sí » alors que les factures avec retenue sont exclues (exclusion en petit).
- Page 130 : cumul et retenue en euros, contre trimestre et % à l'accueil.
- Jargon (casillas, sigles, articles de loi) dans les résultats et sous les calculatrices ; aucun « ce qui me concerne ».

Corrigé après ce tour (commit suivant, non testé par pause demandée) : question visible « ¿Y en los trimestres anteriores? » (lo mismo / nada / mi cifra), question de retenue en premier et total masqué tant qu'elle est sans réponse, exemple du 036 lié aux champs, question retenue dans le 347, exemple de la 130 qui dit « acumulado », 303 par défaut au 1T comme le texte, ligne « Lo normal si eres profesional… » sur l'accueil, aide IVA 4 % / droits d'auteur.
