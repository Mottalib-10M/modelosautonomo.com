import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

// Ejemplo de un año (hipótesis del ejemplo, no valores legales): importes acumulados desde el 1 de enero.
const ING = [7_000, 14_500, 18_000, 28_000];
const GAS = [2_800, 5_600, 9_900, 12_400];
const REND_ANT = 9_500; // rendimiento neto del año anterior (da derecho a minoración)
const CIFRA_ANT = 40_000; // cifra de negocios de la última renta presentada (2025), para el tipo de 2027

type Q = 1 | 2 | 3 | 4;
/** Los cuatro 130 del ejemplo, encadenados como en la sede: 05 = suma de los 07 positivos, 15 = negativos pendientes. */
function anio(H: Helpers) {
  let pag = 0, neg = 0;
  return ([1, 2, 3, 4] as Q[]).map((t) => {
    const r = H.M.pago130({ ingresos: ING[t - 1], gastos: GAS[t - 1], simplificada: true, pagosAnteriores: pag, negativosAnteriores: neg, rendAnterior: REND_ANT, trimestre: t });
    if (r.c07 > 0) pag += r.c07;
    neg = r.c19 < 0 ? neg - r.c19 : Math.max(0, neg - r.c15);
    return { t, r, fin: H.M.plazo('130', t, 2026).fin };
  });
}
const tabla = (H: Helpers, cab: string[], q: (t: number) => string, cap: string) =>
  H.table(cab, anio(H).map(({ t, r }) => [q(t), H.eur(r.c01), H.eur(r.c02), H.eur(r.c03), H.eur(r.c04), H.eur(r.c05), H.eur(r.c07), H.eur(r.c13), H.eur(r.c15), H.eur(r.c19)]), cap, ['l', 'r', 'r', 'r', 'r', 'r', 'r', 'r', 'r', 'r']);

export default defineGuide({
  id: 'modelo-130',
  group: 'irpf',
  order: 10,
  mini: 'm130',
  tool: 'mini',
  related: ['modelo-131', 'irpf-autonomos', 'modelo-303', 'home'],
  sources: ['aeat130', 'rirpf', 'lirpf', 'rdl43', 'convalida43', 'aeatCal'],
  es: {
    slug: 'modelo-130',
    nav: 'Modelo 130 (IRPF del trimestre)',
    card: 'El pago fraccionado del IRPF, casilla a casilla y con los cuatro trimestres.',
    title: 'Modelo 130 2026: casillas, ejemplo de 4 trimestres y plazos',
    description: 'Modelo 130 2026: cálculo acumulado casilla a casilla, minoración, gastos de difícil justificación en el 4T, resultado negativo, exención del 70 % y 2027.',
    h1: 'Modelo 130: el pago fraccionado del IRPF paso a paso',
    intro: (H) => `El modelo 130 es el adelanto trimestral del IRPF, el impuesto sobre la renta, que pagas si eres autónomo en estimación directa. Pagas el ${H.pct(H.M.J(2026).irpf130.tipo, 0)} de lo que llevas ganado en el año, menos lo ya adelantado. La calculadora te da el importe de tu trimestre.`,
    resume: (H) => {
      const j = H.M.J(2026), [q1, , , q4] = anio(H);
      return `<p>El modelo 130 es el pago fraccionado del IRPF que presentan los autónomos en estimación directa, normal o simplificada. Se calcula siempre en acumulado: sumas ingresos y gastos desde el 1 de enero hasta el último día del trimestre, aplicas el ${H.pct(j.irpf130.tipo, 0)} al rendimiento neto (casilla 04) y restas lo que ya ingresaste en los 130 anteriores del año (casilla 05) y las retenciones que te practicaron tus clientes (casilla 06). Si tu rendimiento del año anterior no pasó de ${H.eur(j.irpf130.minoracion[3][0])}, restas además una minoración fija cada trimestre (casilla 13). <!--ex-->En el ejemplo de esta página, con ${H.eur(ING[0])} de ingresos y ${H.eur(GAS[0])} de gastos en el primer trimestre, el 130 sale a ${H.eur(q1.r.resultado)}; el del cuarto trimestre, ya con los gastos de difícil justificación al ${H.pct(j.eds.dificil_t4, 0)} que fija el RDL 43/2026, sale a ${H.eur(q4.r.resultado)}.<!--/ex--> Los plazos de 2026 terminan el ${H.date(q1.fin)}, el ${H.date(anio(H)[1].fin)} y el ${H.date(anio(H)[2].fin)}; el del 4T, el ${H.date(q4.fin)}. No lo presentas si al menos el ${H.pct(j.irpf130.exencion_retencion, 0)} de tus ingresos del año anterior llevó retención.</p>`;
    },
    body: (H) => {
      const j = H.M.J(2026), j7 = H.M.J(2027), y = anio(H);
      const [q1, q2, q3, q4] = y;
      const dj3 = H.M.dificilJustificacion(ING[3] - GAS[3], 3), dj4 = q4.r.dificil;
      const min = j.irpf130.minoracion;
      return `<h2>Las casillas del modelo 130, de la 01 a la 19</h2>
<p>El 130 tiene tres secciones: la I para actividades económicas que no son agrícolas, la II para actividades agrícolas, ganaderas, forestales y pesqueras, y la III para el total. Si eres profesional o tienes un negocio, solo rellenas la sección I. Cada casilla tiene una función concreta:</p>
${H.table(['Casilla', 'Qué pones', 'De dónde sale'], [
  ['01', 'Ingresos computables', 'Todo lo facturado desde el 1 de enero, sin IVA'],
  ['02', 'Gastos fiscalmente deducibles', 'Gastos del año, con tu cuota de autónomo y, en simplificada, los gastos de difícil justificación'],
  ['03', 'Rendimiento neto', '01 menos 02'],
  ['04', `${H.pct(j.irpf130.tipo, 0)} de la casilla 03`, 'Cero si la 03 es negativa'],
  ['05', 'Pagos de trimestres anteriores', 'Suma de las casillas 07 positivas de los 130 del año'],
  ['06', 'Retenciones e ingresos a cuenta', 'Lo que te retuvieron tus clientes, acumulado'],
  ['07', 'Pago fraccionado previo', '04 menos 05 menos 06'],
  ['13', 'Minoración del art. 110.3.c) RIRPF', 'Según tu rendimiento del año anterior'],
  ['14', 'Diferencia', '07 menos 13'],
  ['15', 'Negativos de trimestres anteriores', 'Resultados negativos del año aún no restados'],
  ['16', 'Deducción por vivienda habitual', 'Solo régimen transitorio (adquisiciones anteriores a 2013)'],
  ['17', 'Total', '14 menos 15 menos 16'],
  ['19', 'Resultado', 'A ingresar, o negativo si sale por debajo de cero'],
], 'Sección I y liquidación del modelo 130 (instrucciones de la AEAT)', ['l', 'l', 'l'])}
<p>Las casillas 08 a 12 son de la sección II, agrícola, donde el pago es el ${H.pct(j.irpf130.agricola, 0)} de los ingresos del trimestre, sin restar gastos. La casilla 18 solo se usa en una declaración complementaria. Las instrucciones completas están en la ${H.src('aeat130', 'sede de la Agencia Tributaria')}.</p>
<h2>Un año completo: cuatro modelos 130 encadenados</h2>
<p>Tomamos un diseñador que tributa en estimación directa simplificada, sin retenciones porque factura a particulares, y que el año anterior tuvo un rendimiento neto de ${H.eur(REND_ANT)}. Le corresponde una minoración de ${H.eur(H.M.minoracion(REND_ANT))} por trimestre. Los importes son acumulados: los ${H.eur(ING[1])} del 2T son los ingresos de enero a junio, no solo los de abril a junio.</p>
${tabla(H, ['Trim.', '01', '02', '03', '04', '05', '07', '13', '15', '19'], (t) => `${t}T`, `Ejemplo 2026: ingresos y gastos acumulados, estimación directa simplificada (cálculo del motor de esta web)`)}
<p>Fíjate en tres cosas. En el 2T, la casilla 05 recoge los ${H.eur(q1.r.c07)} de la casilla 07 del 1T, no el resultado final: la minoración no reduce lo que se arrastra. En el 3T, el rendimiento acumulado baja porque el verano trajo gastos y pocos ingresos: el 130 sale negativo (${H.eur(q3.r.c19)}) y no pagas nada. En el 4T, ese negativo entra en la casilla 15 y reduce el pago a ${H.eur(q4.r.resultado)}. La casilla 05 del 4T sigue siendo ${H.eur(q4.r.c05)}: la 07 negativa del 3T no suma.</p>
<!--mini:trimestre-->
<h2>Gastos de difícil justificación: 2026 cambia en el cuarto trimestre</h2>
<p>En estimación directa simplificada sumas a la casilla 02 un porcentaje del rendimiento neto previo, sin factura. La regla general es el ${H.pct(j.eds.dificil_justificacion, 0)} con un tope de ${H.eur(j.eds.dificil_tope)} al año. Para 2026, el ${H.src('rdl43', 'Real Decreto-ley 43/2026')} sube el porcentaje al ${H.pct(j.eds.dificil_t4, 0)} con un tope de ${H.eur(j.eds.dificil_tope_t4)}, y lo aplica en el pago del cuarto trimestre. En los tres primeros 130 de 2026 sigues con el ${H.pct(j.eds.dificil_justificacion, 0)}.</p>
<p>En el ejemplo, con el rendimiento previo de todo el año, la regla antigua daría ${H.eur(dj3)}; la nueva da ${H.eur(dj4)}. Como el cálculo es acumulado, el 4T recoge de golpe la mejora de todo el año. El decreto-ley está en vigor desde el 26 de noviembre de 2026. La ${H.src('convalida43', 'Diputación Permanente del Congreso convalidó el decreto-ley')} el 22 de diciembre de 2026, así que la mejora es firme.</p>
<p>En estimación directa normal no hay gastos de difícil justificación: solo deduces lo que puedes justificar. Para saber qué régimen tienes, mira tu ${H.a('modelo-036', 'modelo 036')}.</p>
<h2>La minoración por rendimientos bajos</h2>
<p>Si tu rendimiento neto del año anterior fue bajo, restas cada trimestre una cantidad fija en la casilla 13 (art. 110.3.c del ${H.src('rirpf', 'Reglamento del IRPF')}):</p>
${H.table(['Rendimiento neto del año anterior', 'Minoración por trimestre'], min.map(([hasta, e], i) => [i === 0 ? `Hasta ${H.eur(hasta)}` : `Más de ${H.eur(min[i - 1][0])} y hasta ${H.eur(hasta)}`, H.eur(e)]), 'Casilla 13 del modelo 130', ['l', 'r'])}
<p>Por encima de ${H.eur(min[3][0])}, no hay minoración. El primer año de actividad no tienes rendimiento del año anterior: lee las instrucciones de la casilla 13 antes de aplicarla. La minoración se resta aunque el trimestre salga negativo, y ese negativo se arrastra como cualquier otro.</p>
<h2>Cuando el modelo 130 sale negativo</h2>
<p>Un 130 negativo se presenta igual, con resultado cero a ingresar. La AEAT no te devuelve nada en ese momento. El importe negativo se resta en la casilla 15 de los trimestres siguientes del mismo año, como en el 4T del ejemplo. Lo que no hayas podido restar al final del año se recupera en la ${H.a('irpf-autonomos', 'declaración de la renta')}, donde todos los pagos fraccionados cuentan como pagos a cuenta.</p>
<p>No confundas este negativo con el del ${H.a('modelo-303', 'modelo 303')}: en el IVA el saldo a compensar dura varios años; en el 130, el negativo no pasa de un ejercicio a otro dentro del propio modelo.</p>
<h2>Quién no presenta el modelo 130</h2>
<p>Los profesionales no lo presentan si en el año anterior al menos el ${H.pct(j.irpf130.exencion_retencion, 0)} de sus ingresos de la actividad llevó retención o ingreso a cuenta (art. 109 RIRPF). Si empiezas, el porcentaje se mira sobre el propio trimestre. Tampoco lo presentan los empresarios que tributan por módulos: ellos usan el ${H.a('modelo-131', 'modelo 131')}. Y no se presenta si no estás de alta en la actividad durante el trimestre.</p>
<p>Si tienes la exención del ${H.pct(j.irpf130.exencion_retencion, 0)} y un año cambian tus clientes, revisa la regla cada enero: se mide sobre el año anterior completo.</p>
<h2>Plazos del modelo 130 en 2026</h2>
${H.table(['Trimestre', 'Último día para presentar'], y.map(({ t, fin }) => [`${t}T 2026`, H.date(fin)]), 'Plazos según el calendario de la AEAT y el art. 30.5 de la Ley 39/2015', ['l', 'r'])}
<p>El plazo legal del 4T termina el ${H.date(H.M.plazo('130', 4, 2026).finLegal)}, pero ese día es sábado y pasa al lunes siguiente. Si domicilias el pago, el plazo acaba antes, el ${H.date(H.M.plazo('130', 4, 2026).domiciliacion!)}, según el ${H.src('aeatCal', 'calendario del contribuyente de 2027')}.</p>
<h2>Lo que cambia en el modelo 130 en 2027</h2>
<p>El RDL 43/2026 introduce dos cambios para los pagos fraccionados de 2027. Primero, el tipo baja al ${H.pct(j7.irpf130.tipo_reducido ?? 0, 0)} si la cifra de negocios de tu última renta presentada (la de 2025 para los pagos de 2027) fue inferior a ${H.eur(j7.irpf130.tipo_reducido_cifra ?? 0)}. Con ${H.eur(CIFRA_ANT)} de facturación en 2025, el tipo de 2027 sería el ${H.pct(H.M.tipo130(CIFRA_ANT, 2027), 0)}. Segundo, quedas dispensado de los pagos fraccionados de 2027 si la cifra de negocios de esa misma renta (la de 2025) es inferior a ${H.eur(j7.irpf130.exencion_cifra ?? 0)} y la cuota diferencial de tu última renta salió negativa por un importe al menos igual a los pagos fraccionados que hiciste. En lugar del ${H.pct(j7.irpf130.tipo_reducido ?? 0, 0)}, puedes optar por el tipo medio de gravamen estatal y autonómico de esa renta (art. 101.11.a LIRPF): si facturaste menos de ${H.eur(j7.irpf130.tipo_reducido_cifra ?? 0)} y tu cuota diferencial salió negativa, cada pago será el 25 % del rendimiento neto de ese año por ese tipo medio, domiciliado y sin presentar el 130 (art. 110.5 RIRPF). Para 2027 esta opción se ejerce en marzo de 2027 con una declaración censal (DT 22.ª RIRPF). El decreto-ley que fija estas medidas ya está convalidado. Los plazos de los tres primeros trimestres de 2027 son los del ${H.src('aeatCal', 'calendario del contribuyente de 2027')}; el del cuarto, en enero de 2028, aplica la misma regla.</p>`;
    },
    faqs: (H) => {
      const j = H.M.J(2026);
      return [
        { q: '¿El modelo 130 se calcula con los datos del trimestre o con los del año?', a: `Con los del año. En cada 130 pones ingresos y gastos desde el 1 de enero hasta el final del trimestre, aplicas el ${H.pct(j.irpf130.tipo, 0)} y restas lo pagado en los 130 anteriores. Por eso un trimestre flojo puede salir a cero aunque hayas facturado: los pagos de trimestres buenos ya cubren el acumulado.` },
        { q: '¿Qué pasa si el modelo 130 me sale negativo?', a: 'Lo presentas igual, sin pagar nada. El negativo se resta en la casilla 15 de los siguientes trimestres del mismo año. Si al llegar al cuarto trimestre aún queda importe sin restar, lo recuperas en la declaración de la renta, porque todos los pagos fraccionados cuentan como pagos a cuenta del impuesto anual.' },
        { q: '¿El modelo 130 hay que presentarlo si no he facturado nada?', a: 'Sí, si estás de alta en la actividad y obligado al 130. Presentas el trimestre con ceros, o con los gastos que hayas tenido. El resultado será cero o negativo y no pagas nada. No presentarlo puede traer un requerimiento y una sanción por presentación tardía aunque no hubiera cuota.' },
        { q: '¿Puedo dejar de presentar el modelo 130 si mis clientes me retienen?', a: `Sí, si en el año anterior al menos el ${H.pct(j.irpf130.exencion_retencion, 0)} de tus ingresos profesionales llevó retención. La exención es solo para profesionales, no para empresarios. Se revisa cada año: si el porcentaje baja, vuelves a presentar el 130 desde el primer trimestre del año siguiente.` },
        { q: '¿El modelo 130 incluye la cuota de autónomos como gasto?', a: 'Sí. La cuota del régimen de autónomos de la Seguridad Social es un gasto deducible de la actividad y va dentro de la casilla 02, junto con el resto de gastos acumulados del año. Cuenta en el trimestre en que la pagas. Si la omites, adelantas más impuesto del necesario y lo recuperas solo en la renta.' },
        { q: '¿El modelo 130 baja de tipo en 2027?', a: `Baja al ${H.pct(H.M.J(2027).irpf130.tipo_reducido ?? 0, 0)} solo si la cifra de negocios de tu última renta presentada, la de 2025, fue inferior a ${H.eur(H.M.J(2027).irpf130.tipo_reducido_cifra ?? 0)}, según el RDL 43/2026. Por encima, el tipo sigue siendo el ${H.pct(H.M.J(2027).irpf130.tipo, 0)}. La Diputación Permanente del Congreso convalidó el decreto-ley el 22 de diciembre de 2026. El tipo reducido se aplica desde el pago del primer trimestre de 2027.` },
      ];
    },
  },
  en: {
    slug: 'modelo-130-income-tax-prepayment',
    nav: 'Modelo 130 (quarterly income tax)',
    card: 'The quarterly income tax prepayment, box by box, across four quarters.',
    title: 'Modelo 130 2026: boxes, a four-quarter example, deadlines',
    description: 'Modelo 130 2026: year-to-date calculation box by box, low-income reduction, the Q4 hard-to-document allowance, negative results, the 70% exemption and 2027.',
    h1: 'Modelo 130: the quarterly income tax prepayment step by step',
    intro: (H) => `Modelo 130 is the quarterly prepayment of IRPF, Spanish income tax, for autónomos (self-employed people) taxed on actual income and expenses. You pay ${H.pct(H.M.J(2026).irpf130.tipo, 0)} of what you have earned so far this year, minus what you already prepaid. The calculator gives you your quarter's figure.`,
    resume: (H) => {
      const j = H.M.J(2026), [q1, q2, q3, q4] = anio(H);
      return `<p>Modelo 130 is the income tax (IRPF) prepayment filed by autónomos under estimación directa, the regime based on real income and expenses, in its normal or simplified form. It always works year to date: you add income and expenses from 1 January to the last day of the quarter, apply ${H.pct(j.irpf130.tipo, 0)} to the net figure (box 04), then subtract what you paid in the year's earlier 130s (box 05) and the withholding your clients kept back (box 06). If last year's net income was ${H.eur(j.irpf130.minoracion[3][0])} or less, you also take off a fixed reduction every quarter (box 13). <!--ex-->In the example on this page, ${H.eur(ING[0])} of income and ${H.eur(GAS[0])} of expenses in Q1 give a payment of ${H.eur(q1.r.resultado)}; in Q4, with the hard-to-document allowance raised to ${H.pct(j.eds.dificil_t4, 0)} by Royal Decree-law 43/2026, the payment is ${H.eur(q4.r.resultado)}.<!--/ex--> The 2026 deadlines are ${H.date(q1.fin)}, ${H.date(q2.fin)} and ${H.date(q3.fin)}, and ${H.date(q4.fin)} for Q4. You do not file it if at least ${H.pct(j.irpf130.exencion_retencion, 0)} of last year's income had tax withheld.</p>`;
    },
    body: (H) => {
      const j = H.M.J(2026), j7 = H.M.J(2027), y = anio(H);
      const [q1, , q3, q4] = y;
      const dj3 = H.M.dificilJustificacion(ING[3] - GAS[3], 3), dj4 = q4.r.dificil;
      const min = j.irpf130.minoracion;
      return `<h2>The boxes (casillas) of modelo 130, from 01 to 19</h2>
<p>The form has three sections: section I for business and professional activities other than farming, section II for farming, livestock, forestry and fishing, and section III for the total. A freelancer or shop owner only fills in section I. Each box (casilla) has one job:</p>
${H.table(['Box', 'What goes in', 'Where it comes from'], [
  ['01', 'Taxable income', 'Everything invoiced since 1 January, excluding VAT (IVA)'],
  ['02', 'Deductible expenses', 'Year-to-date expenses, including your autónomo social security fee and, in the simplified regime, the hard-to-document allowance'],
  ['03', 'Net income', '01 minus 02'],
  ['04', `${H.pct(j.irpf130.tipo, 0)} of box 03`, 'Zero if box 03 is negative'],
  ['05', 'Earlier quarters’ payments', 'Sum of the positive box 07 figures in this year’s 130s'],
  ['06', 'Withholding and payments on account', 'What clients withheld from your invoices, year to date'],
  ['07', 'Provisional payment', '04 minus 05 minus 06'],
  ['13', 'Reduction under art. 110.3.c) of the Income Tax Regulation', 'Based on last year’s net income'],
  ['14', 'Difference', '07 minus 13'],
  ['15', 'Earlier negative results', 'Negative results from this year not yet used'],
  ['16', 'Main home deduction', 'Transitional regime only (homes bought before 2013)'],
  ['17', 'Total', '14 minus 15 minus 16'],
  ['19', 'Result', 'To pay, or negative if below zero'],
], 'Section I and settlement of modelo 130 (AEAT instructions)', ['l', 'l', 'l'])}
<p>Boxes 08 to 12 belong to the farming section, where the payment is ${H.pct(j.irpf130.agricola, 0)} of the quarter's income with no expenses deducted. Box 18 is only used in a supplementary return. The full instructions are on the ${H.src('aeat130', 'tax agency (AEAT) website')}.</p>
<h2>A full year: four modelo 130 returns chained together</h2>
<p>Take a designer in the simplified direct regime (estimación directa simplificada), with no withholding because she bills private clients, and with net income of ${H.eur(REND_ANT)} last year. That gives her a reduction of ${H.eur(H.M.minoracion(REND_ANT))} per quarter. All figures are cumulative: the ${H.eur(ING[1])} shown for Q2 is income from January to June, not just April to June.</p>
${tabla(H, ['Qtr', '01', '02', '03', '04', '05', '07', '13', '15', '19'], (t) => `Q${t}`, 'Example for 2026: year-to-date income and expenses, simplified direct regime (worked out with this site’s engine)')}
<p>Three things stand out. In Q2, box 05 carries the ${H.eur(q1.r.c07)} from box 07 of Q1, not the final result: the reduction does not change what is carried forward. In Q3, year-to-date income drops because the summer brought expenses and little work: the return is negative (${H.eur(q3.r.c19)}) and nothing is paid. In Q4 that negative figure goes into box 15 and brings the payment down to ${H.eur(q4.r.resultado)}. Box 05 in Q4 is still ${H.eur(q4.r.c05)}: the negative box 07 from Q3 is not added.</p>
<!--mini:trimestre-->
<h2>The hard-to-document allowance: 2026 changes in the fourth quarter</h2>
<p>In the simplified regime you add to box 02 a percentage of your provisional net income as expenses you do not need to prove (gastos de difícil justificación). The standard rule is ${H.pct(j.eds.dificil_justificacion, 0)} with a yearly cap of ${H.eur(j.eds.dificil_tope)}. For 2026, ${H.src('rdl43', 'Royal Decree-law 43/2026')} raises it to ${H.pct(j.eds.dificil_t4, 0)} with a cap of ${H.eur(j.eds.dificil_tope_t4)}, applied in the Q4 payment. Your first three 130s of 2026 stay at ${H.pct(j.eds.dificil_justificacion, 0)}.</p>
<p>In the example, on the full year's provisional income, the old rule would give ${H.eur(dj3)}; the new one gives ${H.eur(dj4)}. Because the calculation is cumulative, Q4 captures the whole year's gain in one go. The decree-law has been in force since 26 November 2026. The Standing Committee of Congress (Diputación Permanente) ${H.src('convalida43', 'ratified the decree-law')} on 22 December 2026, so the gain is final.</p>
<p>The normal direct regime has no such allowance: you deduct only what you can document. Your regime is shown on your ${H.a('modelo-036', 'modelo 036')} registration.</p>
<h2>The low-income reduction (minoración)</h2>
<p>If last year's net income was low, you subtract a fixed amount in box 13 every quarter (art. 110.3.c of the ${H.src('rirpf', 'Income Tax Regulation')}):</p>
${H.table(['Last year’s net income', 'Reduction per quarter'], min.map(([hasta, e], i) => [i === 0 ? `Up to ${H.eur(hasta)}` : `Over ${H.eur(min[i - 1][0])} and up to ${H.eur(hasta)}`, H.eur(e)]), 'Box 13 of modelo 130', ['l', 'r'])}
<p>Above ${H.eur(min[3][0])} there is no reduction. In your first year you have no previous year's income: read the instructions for box 13 before using it. The reduction applies even when the quarter is negative, and that negative figure is carried forward like any other.</p>
<h2>When modelo 130 comes out negative</h2>
<p>A negative 130 is still filed, with zero to pay. The tax agency refunds nothing at that point. The negative amount is deducted in box 15 of the following quarters of the same year, as in Q4 of the example. Anything left at year end is recovered in your ${H.a('irpf-autonomos', 'annual income tax return')}, where every prepayment counts as tax already paid.</p>
<p>Do not mix this up with a negative ${H.a('modelo-303', 'modelo 303')}: for VAT, a credit can be carried forward for years; on the 130, a negative result does not roll over into the next year's returns.</p>
<h2>Who does not file modelo 130</h2>
<p>Professionals do not file it if, in the previous year, at least ${H.pct(j.irpf130.exencion_retencion, 0)} of their business income had withholding or payments on account (art. 109 of the Income Tax Regulation). In your first year, the test is applied to the quarter itself. Businesses taxed under módulos (flat-rate indicators) do not file it either: they use ${H.a('modelo-131', 'modelo 131')}. Nor is it filed for a quarter in which you were not registered for the activity.</p>
<p>If you rely on the ${H.pct(j.irpf130.exencion_retencion, 0)} exemption and your client mix changes, check again every January: the test looks at the whole previous year.</p>
<h2>Modelo 130 deadlines in 2026</h2>
${H.table(['Quarter', 'Last day to file'], y.map(({ t, fin }) => [`Q${t} 2026`, H.date(fin)]), 'Deadlines per the AEAT calendar and art. 30.5 of Act 39/2015', ['l', 'r'])}
<p>The legal Q4 deadline is ${H.date(H.M.plazo('130', 4, 2026).finLegal)}, but that day is a Saturday, so it moves to the following Monday. Paying by direct debit means an earlier cut-off, ${H.date(H.M.plazo('130', 4, 2026).domiciliacion!)}, according to the ${H.src('aeatCal', '2027 taxpayer calendar')}.</p>
<h2>What changes in modelo 130 in 2027</h2>
<p>Royal Decree-law 43/2026 brings two changes to 2027 prepayments. First, the rate falls to ${H.pct(j7.irpf130.tipo_reducido ?? 0, 0)} if the turnover in your last filed return (2025 for the 2027 prepayments) was under ${H.eur(j7.irpf130.tipo_reducido_cifra ?? 0)}. With ${H.eur(CIFRA_ANT)} of turnover in 2025, the 2027 rate would be ${H.pct(H.M.tipo130(CIFRA_ANT, 2027), 0)}. Second, you are released from 2027 prepayments if the turnover in that same return (2025) is under ${H.eur(j7.irpf130.exencion_cifra ?? 0)} and the final balance (cuota diferencial) of your last income tax return was negative by at least the prepayments you made. Instead of ${H.pct(j7.irpf130.tipo_reducido ?? 0, 0)}, you may opt for the average state and regional tax rate of that return (article 101.11.a of the Income Tax Act): if your turnover was under ${H.eur(j7.irpf130.tipo_reducido_cifra ?? 0)} and your final balance was negative, each prepayment is 25% of that year’s net income times that average rate, paid by direct debit with no 130 to file (article 110.5 of the Income Tax Regulation). For 2027 this option is taken in March 2027 through a census declaration (transitional provision 22 of the Regulation). The decree-law behind these measures has now been ratified. The deadlines for the first three quarters of 2027 are those of the ${H.src('aeatCal', '2027 taxpayer calendar')}; the Q4 one, in January 2028, applies the same rule.</p>`;
    },
    faqs: (H) => {
      const j = H.M.J(2026);
      return [
        { q: 'Is modelo 130 based on the quarter’s figures or the year’s?', a: `The year's. Each 130 uses income and expenses from 1 January to the end of the quarter; you apply ${H.pct(j.irpf130.tipo, 0)} and subtract what earlier 130s already paid. That is why a quiet quarter can come out at zero even if you invoiced something: earlier payments already cover the year-to-date total.` },
        { q: 'What happens if my modelo 130 is negative?', a: 'You still file it and pay nothing. The negative amount is deducted in box 15 of the following quarters of the same year. If some of it is still unused after the fourth quarter, you get it back through the annual income tax return, because every prepayment counts as tax paid on account.' },
        { q: 'Do I file modelo 130 if I invoiced nothing?', a: 'Yes, as long as you are registered for the activity and required to file it. You submit the quarter with zeros, or with whatever expenses you had. The result is zero or negative and you pay nothing. Not filing can lead to a formal request from the tax agency and a late-filing penalty even when no tax was due.' },
        { q: 'Can withholding by my clients get me out of modelo 130?', a: `Yes, if at least ${H.pct(j.irpf130.exencion_retencion, 0)} of your professional income last year had tax withheld. The exemption is for professionals only, not for traders or other businesses. It is checked every year: if the share drops, you file the 130 again from the first quarter of the next year.` },
        { q: 'Does modelo 130 count the autónomo social security fee as an expense?', a: 'Yes. Your monthly fee to the self-employed social security scheme (RETA) is a deductible business expense and goes into box 02 with the rest of your year-to-date costs. It counts in the quarter you pay it. Leave it out and you prepay more tax than needed, which you only recover in the annual return.' },
        { q: 'Does the modelo 130 rate go down in 2027?', a: `It drops to ${H.pct(H.M.J(2027).irpf130.tipo_reducido ?? 0, 0)} only if the turnover in your last filed return, the 2025 one, was under ${H.eur(H.M.J(2027).irpf130.tipo_reducido_cifra ?? 0)}, under Royal Decree-law 43/2026. Above that, the rate stays at ${H.pct(H.M.J(2027).irpf130.tipo, 0)}. The Standing Committee of Congress (Diputación Permanente) ratified the decree-law on 22 December 2026. The reduced rate applies from the first quarter of 2027.` },
      ];
    },
  },
});
