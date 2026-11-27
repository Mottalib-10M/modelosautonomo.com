import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

// Año de una fotógrafa, todo al tipo general (hipótesis del ejemplo).
const VENTAS = [6_000, 7_500, 5_000, 8_000] as const; // bases facturadas por trimestre
const GASTOS = [1_200, 1_500, 9e2, 2_000] as const; // bases de gastos con IVA por trimestre
const OLVIDO = 1_000; // base de una factura emitida que no se incluyó en el 303 del 3T

const ej = (H: Helpers) => {
  const ts = VENTAS.map((v, i) => H.M.liquidar303({ ventas: { general: v }, compras: { general: GASTOS[i] }, trimestre: (i + 1) as 1 | 2 | 3 | 4 }));
  const r = H.M.resumen390(ts);
  const volumen = VENTAS.reduce((s, v) => s + v, 0);
  return { ts, r, volumen, olvidoIva: OLVIDO * H.M.J(2026).iva.general, gen: H.pct(H.M.J(2026).iva.general, 0) };
};
const f = (H: Helpers, a: 2026 | 2027) => H.date(H.M.plazo('390', 0, a).fin);

export default defineGuide({
  id: 'modelo-390',
  group: 'iva',
  order: 40,
  mini: 'm390',
  tool: 'mini',
  related: ['modelo-303', 'modelo-347', 'declaracion-trimestral-iva', 'home'],
  sources: ['aeat390', 'riva', 'liva', 'ley39', 'rdl43'],
  es: {
    slug: 'modelo-390',
    nav: 'Modelo 390 (resumen anual del IVA)',
    card: 'Resumen anual del IVA: quién lo presenta y cómo cuadrarlo.',
    title: 'Modelo 390 2026: resumen anual del IVA, plazo y exentos',
    description: 'Modelo 390 del ejercicio 2026: quién está exonerado, cómo debe cuadrar con tus cuatro modelos 303, plazo hasta el 1 de febrero de 2027 y qué hacer si falla.',
    h1: 'Modelo 390: el resumen anual de tu IVA',
    intro: 'El modelo 390 recoge en una sola declaración todo el IVA, el impuesto sobre el valor añadido, que has declarado en el año. No se paga nada con él, pero tiene que coincidir con tus modelos 303. Compruébalo con la herramienta.',
    resume: (H) => {
      const e = ej(H);
      return `<p>El modelo 390 es la declaración-resumen anual del IVA. No es una liquidación: no ingresas ni te devuelven nada con él. Suma lo que ya declaraste en los modelos 303 del año y añade datos que la Agencia Tributaria (AEAT) usa para cruzar información, como tu volumen de operaciones. Por eso tiene que cuadrar: el IVA devengado del 390 es la suma de las casillas 27 de tus cuatro 303, y el deducible la suma de las casillas 45. <!--ex-->En el ejemplo de una fotógrafa, ${H.eur(e.r.devengado)} de devengado menos ${H.eur(e.r.deducible)} de deducible dan ${H.eur(e.r.diferencia)}, lo mismo que ingresó en sus cuatro trimestres.<!--/ex--> El plazo va del 1 al 30 de enero; para el ejercicio 2026 termina el ${f(H, 2026)} porque el 30 cae en sábado. No lo presentan quienes declaran trimestralmente y solo tienen el régimen simplificado o alquileres de locales, ni quienes llevan los libros por el SII, el suministro inmediato de información.</p>`;
    },
    body: (H) => {
      const e = ej(H);
      return `<h2>Qué es el 390 y por qué se presenta en enero</h2>
<p>Durante el año presentas cuatro autoliquidaciones del ${H.a('modelo-303', 'modelo 303')}. Cada una liquida su trimestre. En enero, junto con el 303 del cuarto trimestre, presentas el 390, que cuenta la historia completa del año en un único documento: bases e IVA por tipo, IVA deducible por clase de gasto, operaciones intracomunitarias, operaciones exentas, prorrata si la tienes y volumen total de operaciones.</p>
<p>La obligación viene del artículo 71.7 del ${H.src('riva', 'Reglamento del IVA')}. El plazo es del 1 al 30 de enero del año siguiente. Si el último día es inhábil, se corre al siguiente día hábil (${H.src('ley39', 'art. 30.5 de la Ley 39/2015')}).</p>
${H.table(['Ejercicio', 'Último día para el 390', 'Último día para el 303 del 4T'], [
  ['2026', f(H, 2026), H.date(H.M.plazo('303', 4, 2026).fin)],
  ['2027', f(H, 2027), H.date(H.M.plazo('303', 4, 2027).fin)],
], 'Plazos del resumen anual; las fechas de 2027 aplican la regla, sin calendario oficial publicado aún', ['l', 'r', 'r'])}
<h2>Quién no presenta el modelo 390</h2>
<p>Según el ${H.src('aeat390', 'Manual práctico de IVA 2026 de la AEAT')}, están exonerados:</p>
<ul>
<li>Quienes presentan el 303 trimestralmente en territorio común y su única actividad es el régimen simplificado (módulos de IVA), el arrendamiento de inmuebles urbanos, o ambas cosas. Ellos rellenan, en su lugar, el apartado de información anual del 303 del cuarto trimestre.</li>
<li>Quienes llevan los libros registro a través del SII, que ya envía cada factura a la AEAT en pocos días.</li>
</ul>
<p>Tampoco lo presenta quien no tiene que presentar 303: un médico con actividad totalmente exenta o un comerciante minorista en recargo de equivalencia. En cambio, un autónomo en régimen general con una sola factura en el año sí debe presentarlo.</p>
<h2>Cómo cuadrar el 390 con tus cuatro 303</h2>
<p>El 390 no admite cifras nuevas: todo lo que aparece en él tiene que haber pasado antes por un 303. Toma el ejemplo de una fotógrafa que factura todo al ${e.gen}:</p>
${H.table(['Trimestre', 'Base facturada', 'IVA devengado (27)', 'IVA deducible (45)', 'Resultado'], [
  ...e.ts.map((t, i) => [`${i + 1}T`, H.eur(VENTAS[i]), H.eur(t.devengado), H.eur(t.deducible), H.eur(t.resultado)]),
  ['Año (390)', H.eur(e.volumen), H.eur(e.r.devengado), H.eur(e.r.deducible), H.eur(e.r.diferencia)],
], 'La fila del año es la suma de los cuatro trimestres, calculada con el motor del simulador', ['l', 'r', 'r', 'r', 'r'])}
<p>Antes de enviar, comprueba tres sumas. La del IVA devengado, que debe coincidir con la suma de las casillas 27. La del IVA deducible, con la de las casillas 45. Y el resultado, que debe explicarse con lo ingresado, lo compensado y lo que pidas a devolver en el cuarto trimestre. Si tuviste saldos a compensar, el 390 recoge lo pendiente al empezar el año y lo que queda al cerrarlo.</p>
<p>Fíjate también en el volumen de operaciones, en el ejemplo ${H.eur(e.volumen)}. Es la cifra que la AEAT tomará como referencia para otras reglas: por ejemplo, para saber si puedes optar en 2027 por el régimen anual de IVA del ${H.src('rdl43', 'Real Decreto-ley 43/2026')}, reservado a quienes no pasaron de ${H.eur(H.M.J(2027).iva.regimen_anual_limite!)} el año anterior.</p>
<h2>Qué hacer si el 390 no cuadra</h2>
<p>Un descuadre casi siempre significa que un 303 está mal, no el 390. Supón que la fotógrafa olvidó en el tercer trimestre una factura de ${H.eur(OLVIDO)}. Su 390, hecho con los libros completos, mostraría ${H.eur(e.olvidoIva)} más de IVA devengado que la suma de sus 303. La solución correcta es:</p>
<ol>
<li>Presentar una autoliquidación rectificativa del 303 del tercer trimestre, que incluya la factura e ingrese la diferencia.</li>
<li>Asumir el recargo por presentación fuera de plazo, sin sanción, por haberlo hecho antes de que la AEAT lo requiera (art. 27 de la Ley General Tributaria).</li>
<li>Presentar el 390 con las cifras correctas, que ya coincidirán con la suma de los 303.</li>
</ol>
<p>Lo que no debes hacer es «arreglar» la diferencia en el 303 del cuarto trimestre. Cada trimestre tiene su devengo y mezclarlo puede acabar en intereses y recargos mal calculados. Si el error está en el propio 390 ya presentado, se corrige con una declaración complementaria o sustitutiva del mismo modelo.</p>
<h2>Qué pasa si no lo presentas</h2>
<p>No presentar el 390 en plazo es una infracción por no presentar una declaración sin perjuicio económico, porque el IVA ya se pagó con los 303. Lleva una multa fija, que se reduce si lo presentas tarde por tu cuenta antes de cualquier requerimiento (art. 198 de la Ley General Tributaria). Además, la falta del 390 activa los cruces de datos de la AEAT, que compara tus cifras con el ${H.a('modelo-347', 'modelo 347')} de tus clientes y proveedores y con tu renta.</p>
<p>Lo puedes preparar con el programa de ayuda de la AEAT, que importa los datos de tus 303 presentados. Revisa siempre la importación: no detecta un 303 equivocado. El calendario completo del cierre de año está en ${H.a('declaracion-trimestral-iva', 'la declaración trimestral')}.</p>`;
    },
    faqs: (H) => [
      { q: '¿El modelo 390 se paga?', a: 'No. Es una declaración-resumen informativa: no lleva ingreso ni devolución. Lo que pagas o te devuelven sale del 303 del cuarto trimestre, que se presenta en el mismo plazo de enero. Si al hacer el 390 descubres que debes más IVA, lo ingresas con una autoliquidación rectificativa del 303 del trimestre en el que estaba el error.' },
      { q: '¿El modelo 390 lo presenta quien se dio de alta en noviembre?', a: 'Sí, si estás en el régimen general del IVA y has presentado al menos un 303 en el año. El 390 resume los periodos en los que estuviste de alta, aunque sea uno solo. Si te diste de alta y no facturaste nada, el resumen anual también se presenta, con los importes a cero o solo con el IVA de tus gastos.' },
      { q: '¿El modelo 390 lo presenta quien solo alquila un local?', a: 'No, si presenta el 303 trimestralmente en territorio común y el arrendamiento de inmuebles urbanos es su única actividad. Está exonerado y, a cambio, completa la información anual en el 303 del cuarto trimestre. Si además tiene otra actividad en régimen general, por ejemplo una consultoría, deja de estar exonerado y presenta el 390.' },
      { q: '¿El modelo 390 cambia si en 2027 opto por el régimen anual?', a: `El Real Decreto-ley 43/2026 crea para 2027 una declaración anual de IVA para quienes no superan ${H.eur(H.M.J(2027).iva.regimen_anual_limite!)} de volumen de operaciones. Cómo se coordina con el 390 lo concretará la orden ministerial que desarrolle el régimen. El 390 del ejercicio 2026 no cambia: se presenta en enero de 2027 como siempre.` },
      { q: '¿Qué casillas del modelo 390 deben coincidir con los 303?', a: 'El total de IVA devengado del 390 debe ser la suma de las casillas 27 de los cuatro 303, y el total deducible la suma de las casillas 45. El resultado anual se explica con lo ingresado, lo compensado y lo pedido a devolver. La AEAT cruza estas cifras automáticamente y un descuadre suele traer una carta de comprobación.' },
    ],
  },
  en: {
    slug: 'modelo-390-annual-vat-summary',
    nav: 'Modelo 390 (annual VAT summary)',
    card: 'Annual VAT summary: who files it and how to reconcile it.',
    title: 'Modelo 390 2026: annual VAT summary, deadline, exemptions',
    description: 'Modelo 390 for tax year 2026: who is exempt, how it must match your four modelo 303 returns, deadline of 1 February 2027 and what to do if it does not.',
    h1: 'Modelo 390: your annual VAT summary',
    intro: 'Modelo 390 gathers in a single return all the VAT (IVA) you declared during the year. Nothing is paid with it, but it has to match your modelo 303 returns. Check it with the tool.',
    resume: (H) => {
      const e = ej(H);
      return `<p>Modelo 390 is the annual VAT summary return. It is not a settlement: you neither pay nor receive anything with it. It adds up what you already declared on the year’s modelo 303 returns and includes data the tax agency (AEAT, Agencia Tributaria) uses to cross-check, such as your turnover (volumen de operaciones). That is why it has to reconcile: output VAT on the 390 is the sum of box 27 on your four 303 returns, and input VAT the sum of box 45. <!--ex-->In the example of a photographer, ${H.eur(e.r.devengado)} of output VAT minus ${H.eur(e.r.deducible)} of input VAT gives ${H.eur(e.r.diferencia)}, exactly what she paid over the four quarters.<!--/ex--> The window runs from 1 to 30 January; for tax year 2026 it ends on ${f(H, 2026)} because the 30th is a Saturday. It is not filed by quarterly filers whose only activity is the simplified scheme or renting out premises, nor by businesses keeping their books through SII, the immediate supply of information system.</p>`;
    },
    body: (H) => {
      const e = ej(H);
      return `<h2>What the 390 is and why it is filed in January</h2>
<p>During the year you file four ${H.a('modelo-303', 'modelo 303')} returns. Each one settles its quarter. In January, along with the Q4 303, you file the 390, which tells the whole story of the year in one document: bases and VAT by rate, input VAT by type of expense, intra-EU transactions, exempt transactions, pro rata if any, and total turnover.</p>
<p>The obligation comes from article 71.7 of the ${H.src('riva', 'VAT Regulation')}. The window is 1 to 30 January of the following year. If the last day is not a working day, it moves to the next working day (${H.src('ley39', 'article 30.5 of Act 39/2015')}).</p>
${H.table(['Tax year', 'Last day for the 390', 'Last day for the Q4 303'], [
  ['2026', f(H, 2026), H.date(H.M.plazo('303', 4, 2026).fin)],
  ['2027', f(H, 2027), H.date(H.M.plazo('303', 4, 2027).fin)],
], 'Annual summary deadlines; 2027 dates apply the rule, as no official calendar is out yet', ['l', 'r', 'r'])}
<h2>Who does not file modelo 390</h2>
<p>According to the ${H.src('aeat390', 'AEAT 2026 VAT manual')}, these are exempt:</p>
<ul>
<li>Quarterly 303 filers in the common tax territory whose only activity is the simplified VAT scheme (módulos), letting urban property, or both. Instead, they complete the annual information section of their Q4 303.</li>
<li>Businesses keeping their record books through SII, which already sends each invoice to the AEAT within days.</li>
</ul>
<p>Nor does anyone who files no 303 at all: a doctor with a fully exempt activity or a retailer under the equivalence surcharge (recargo de equivalencia). By contrast, an autónomo under the general scheme with a single invoice in the year must file it.</p>
<h2>How to reconcile the 390 with your four 303 returns</h2>
<p>The 390 allows no new figures: everything in it must already have gone through a 303. Take the example of a photographer who invoices everything at ${e.gen}:</p>
${H.table(['Quarter', 'Base invoiced', 'Output VAT (27)', 'Input VAT (45)', 'Result'], [
  ...e.ts.map((t, i) => [`Q${i + 1}`, H.eur(VENTAS[i]), H.eur(t.devengado), H.eur(t.deducible), H.eur(t.resultado)]),
  ['Year (390)', H.eur(e.volumen), H.eur(e.r.devengado), H.eur(e.r.deducible), H.eur(e.r.diferencia)],
], 'The year row is the sum of the four quarters, worked out with the calculator engine', ['l', 'r', 'r', 'r', 'r'])}
<p>Before you file, check three totals. Output VAT, which must equal the sum of the box 27 figures. Input VAT, against the sum of the box 45 figures. And the result, which must be explained by what you paid, what you offset and any refund claimed in Q4. If you had balances carried forward, the 390 shows what was pending at the start of the year and what is left at the end.</p>
<p>Look at the turnover figure too, ${H.eur(e.volumen)} in the example. The AEAT uses it as a reference for other rules: for instance, to decide whether you can opt in 2027 for the annual VAT scheme of ${H.src('rdl43', 'Royal Decree-law 43/2026')}, reserved for those who did not exceed ${H.eur(H.M.J(2027).iva.regimen_anual_limite!)} the year before.</p>
<h2>What to do if the 390 does not match</h2>
<p>A mismatch almost always means a 303 is wrong, not the 390. Say the photographer left out a ${H.eur(OLVIDO)} invoice in Q3. Her 390, prepared from complete books, would show ${H.eur(e.olvidoIva)} more output VAT than the sum of her 303 returns. The right fix is:</p>
<ol>
<li>File a corrective return (autoliquidación rectificativa) for the Q3 303 that includes the invoice and pays the difference.</li>
<li>Accept the late-filing surcharge, with no penalty, because you acted before the AEAT asked (article 27 of the General Tax Act).</li>
<li>File the 390 with the correct figures, which will now match the sum of the 303 returns.</li>
</ol>
<p>What you should not do is «fix» the difference in the Q4 303. Each quarter has its own tax point, and mixing them can lead to wrongly calculated interest and surcharges. If the error is in a 390 already filed, you correct it with a supplementary or replacement return on the same form.</p>
<h2>What happens if you do not file it</h2>
<p>Not filing the 390 on time is an offence of failing to file a return without financial loss, since the VAT was already paid through the 303 returns. It carries a fixed fine, reduced if you file late of your own accord before any request (article 198 of the General Tax Act). A missing 390 also triggers the AEAT’s data matching, which compares your figures with your clients’ and suppliers’ ${H.a('modelo-347', 'modelo 347')} and with your income tax return.</p>
<p>You can prepare it with the AEAT’s help program, which imports data from the 303 returns you filed. Always check the import: it does not catch a wrong 303. The full year-end calendar is in ${H.a('declaracion-trimestral-iva', 'the quarterly return guide')}.</p>`;
    },
    faqs: (H) => [
      { q: 'Do I pay anything with modelo 390?', a: 'No. It is an informative summary return: no payment and no refund. What you pay or get back comes from the Q4 303, filed in the same January window. If while preparing the 390 you find you owe more VAT, you pay it through a corrective return for the 303 of the quarter where the error was.' },
      { q: 'Does someone who registered in November file modelo 390?', a: 'Yes, if you are under the general VAT scheme and filed at least one 303 in the year. The 390 summarises the periods in which you were registered, even if there was only one. If you registered and invoiced nothing, the annual summary is still filed, with zero amounts or only the VAT on your expenses.' },
      { q: 'Does a landlord who only rents out premises file modelo 390?', a: 'No, if they file the 303 quarterly in the common tax territory and letting urban property is their only activity. They are exempt and instead complete the annual information on the Q4 303. If they also run another activity under the general scheme, such as consulting, the exemption no longer applies and they file the 390.' },
      { q: 'Does modelo 390 change if I opt for the 2027 annual scheme?', a: `Royal Decree-law 43/2026 creates an annual VAT return for 2027 for those with turnover of no more than ${H.eur(H.M.J(2027).iva.regimen_anual_limite!)}. How it fits with the 390 will be set out in the ministerial order implementing the scheme. The 390 for tax year 2026 does not change: it is filed in January 2027 as usual.` },
      { q: 'Which modelo 390 figures must match the 303 returns?', a: 'Total output VAT on the 390 must equal the sum of box 27 on the four 303 returns, and total input VAT the sum of box 45. The annual result is explained by what you paid, offset and claimed as a refund. The AEAT cross-checks these figures automatically, and a mismatch usually brings a letter asking for an explanation.' },
    ],
  },
});
