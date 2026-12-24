import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

// Año de ejemplo de un diseñador gráfico (hipótesis del ejemplo, no valores legales).
const V1 = 9_000, C1 = 2_500; // 1T: ventas y gastos al 21 %, sin IVA
const V2 = 4_000, C2 = 9_000; // 2T: trimestre flojo con compra de un ordenador y una cámara
const V3 = 9_000, C3 = 2_500; // 3T: vuelve el ritmo normal

const ej = (H: Helpers) => {
  const t1 = H.M.liquidar303({ ventas: { general: V1 }, compras: { general: C1 }, trimestre: 1 });
  const t2 = H.M.liquidar303({ ventas: { general: V2 }, compras: { general: C2 }, trimestre: 2 });
  const t3 = H.M.liquidar303({ ventas: { general: V3 }, compras: { general: C3 }, compensarAnterior: t2.pendiente, trimestre: 3 });
  return { t1, t2, t3, gen: H.pct(H.M.J(2026).iva.general, 0), red: H.pct(H.M.J(2026).iva.reducido, 0), sup: H.pct(H.M.J(2026).iva.superreducido, 0) };
};
const d = (H: Helpers, t: 1 | 2 | 3 | 4, a: 2026 | 2027) => H.date(H.M.plazo('303', t, a).fin);
const dom = (H: Helpers, t: 1 | 2 | 3, a: 2026 | 2027) => H.date(H.M.plazo('303', t, a).domiciliacion!);

export default defineGuide({
  id: 'modelo-303',
  group: 'iva',
  order: 10,
  mini: 'm303',
  tool: 'mini',
  related: ['modelo-390', 'declaracion-trimestral-iva', 'iva-autonomos', 'modelo-130', 'home'],
  sources: ['liva', 'riva', 'aeat303', 'aeatCal', 'rdl43', 'convalida43', 'ley39'],
  es: {
    slug: 'modelo-303',
    nav: 'Modelo 303 (IVA del trimestre)',
    card: 'IVA del trimestre: devengado menos deducible, casillas y plazos.',
    title: 'Modelo 303 2026: cálculo, casillas, plazos y devolución',
    description: 'Modelo 303 en 2026: cómo sale el resultado, casillas 27, 45, 71 y 110, a compensar o a devolver, plazos de 2026 y 2027, domiciliación y el nuevo régimen anual.',
    h1: 'Modelo 303: calcula el IVA de tu trimestre',
    intro: 'El modelo 303 es la autoliquidación del IVA, el impuesto sobre el valor añadido, que presentas cada trimestre ante la Agencia Tributaria (AEAT). Pon tus ventas y tus gastos y verás si pagas, compensas o pides la devolución.',
    resume: (H) => {
      const e = ej(H);
      return `<p>El modelo 303 resta al IVA que has cobrado en tus facturas (IVA devengado) el IVA que has pagado en tus gastos de la actividad (IVA deducible). <!--ex-->Si facturas ${H.eur(V1)} al ${e.gen} y tienes ${H.eur(C1)} de gastos con IVA, el devengado es ${H.eur(e.t1.devengado)}, el deducible ${H.eur(e.t1.deducible)} y pagas ${H.eur(e.t1.resultado)}.<!--/ex--> Lo presentas del 1 al 20 de abril, julio y octubre, y el cuarto trimestre hasta el 30 de enero; si el último día es sábado, domingo o festivo, pasa al siguiente hábil, así que el 4T de 2026 vence el ${d(H, 4, 2026)}. Si el resultado sale negativo en los tres primeros trimestres, no te devuelven nada: queda «a compensar» durante cuatro años. Solo en el último periodo del año puedes pedir la devolución. Desde 2027, si tu volumen de operaciones del año anterior no supera ${H.eur(H.M.J(2027).iva.regimen_anual_limite!)}, podrás optar por un régimen anual con pagos a cuenta automáticos, según el Real Decreto-ley 43/2026, convalidado el 22 de diciembre de 2026.</p>`;
    },
    body: (H) => {
      const e = ej(H);
      return `<h2>De dónde sale el resultado del 303</h2>
<p>El cálculo tiene tres pasos. Primero sumas el IVA de todas las facturas que has emitido en el trimestre, por tipo: ${e.gen} general, ${e.red} reducido y ${e.sup} superreducido. Es el IVA devengado, y su total va a la casilla 27. Después sumas el IVA de las facturas recibidas que puedes deducir, que va a la casilla 45. La resta da la casilla 46, el resultado del régimen general. Por último restas lo que tengas pendiente de trimestres anteriores y obtienes la casilla 71, el resultado de la liquidación.</p>
<p>Cuenta la fecha de la factura, no la del cobro. Si emites una factura el 28 de marzo y te la pagan en mayo, su IVA va al primer trimestre. La excepción es el régimen especial del criterio de caja, que se pide con el modelo 036 y retrasa el devengo hasta el cobro.</p>
${H.table(['Casilla', 'Qué contiene', 'Ejemplo del texto (1T)'], [
  ['27', 'Total de cuotas de IVA devengado', H.eur(e.t1.devengado, 2)],
  ['45', 'Total de cuotas de IVA a deducir', H.eur(e.t1.deducible, 2)],
  ['46', 'Resultado del régimen general (27 − 45)', H.eur(e.t1.regimenGeneral, 2)],
  ['110', 'Cuotas a compensar pendientes de periodos anteriores', H.eur(0, 2)],
  ['78', 'Cuotas a compensar aplicadas en este periodo', H.eur(0, 2)],
  ['87', 'Cuotas a compensar que quedan para después (110 − 78)', H.eur(0, 2)],
  ['71', 'Resultado de la liquidación', H.eur(e.t1.resultado, 2)],
], `Primer trimestre: ${H.eur(V1)} de ventas y ${H.eur(C1)} de gastos, todo al ${e.gen}`, ['l', 'l', 'r'])}
<p>Las ventas a empresas de otros países de la Unión Europea no llevan IVA español: van a la casilla 59 y además las declaras en el ${H.a('modelo-349', 'modelo 349')}. Las compras de servicios a proveedores de la UE, como un software facturado desde Irlanda, se autorrepercuten: apuntas el IVA en las casillas 10 y 11 y lo deduces en las casillas 36 y 37, de modo que el efecto suele ser cero. Qué gastos dan derecho a deducir lo explicamos en ${H.a('iva-autonomos', 'el IVA de los autónomos')}.</p>
<h2>A ingresar, a compensar o a devolver</h2>
<p>Seguimos con el mismo diseñador. En el segundo trimestre factura poco, ${H.eur(V2)}, y compra equipo por ${H.eur(C2)}. Su IVA devengado es ${H.eur(e.t2.devengado)} y el deducible ${H.eur(e.t2.deducible)}: el resultado es negativo, ${H.eur(e.t2.resultado)}. Como no es el último trimestre, Hacienda no devuelve nada. Esa cantidad queda a compensar (casilla 72) y la arrastra al siguiente 303 en la casilla 110.</p>
<p>En el tercer trimestre vuelve a facturar ${H.eur(V3)} con ${H.eur(C3)} de gastos. Antes de compensar saldría ${H.eur(e.t3.regimenGeneral)}. Aplica los ${H.eur(e.t3.compensado)} pendientes en la casilla 78 y solo ingresa ${H.eur(e.t3.resultado)}.</p>
${H.table(['Trimestre', 'Devengado', 'Deducible', 'Compensado', 'Resultado'], [
  ['1T', H.eur(e.t1.devengado), H.eur(e.t1.deducible), H.eur(e.t1.compensado), H.eur(e.t1.resultado)],
  ['2T', H.eur(e.t2.devengado), H.eur(e.t2.deducible), H.eur(e.t2.compensado), H.eur(e.t2.resultado)],
  ['3T', H.eur(e.t3.devengado), H.eur(e.t3.deducible), H.eur(e.t3.compensado), H.eur(e.t3.resultado)],
], 'Tres trimestres del ejemplo, calculados con el motor del simulador', ['l', 'r', 'r', 'r', 'r'])}
<p>El saldo a compensar se puede usar durante cuatro años desde la presentación de la autoliquidación en la que nació (art. 99.Cinco de la ${H.src('liva', 'Ley 37/1992 del IVA')}). En el 303 del cuarto trimestre eliges: pedir la devolución de todo el saldo o seguir compensando el año siguiente (art. 115 LIVA). La AEAT tiene seis meses para devolver; si tarda más, te debe intereses de demora. Quien quiere devolución cada mes se inscribe en el registro de devolución mensual (REDEME), pero entonces presenta el 303 mensualmente.</p>
<!--mini:trimestre-->
<h2>Plazos del modelo 303 en 2026 y 2027</h2>
<p>El artículo 71.4 del ${H.src('riva', 'Reglamento del IVA')} fija los veinte primeros días naturales del mes siguiente a cada trimestre, y los treinta primeros de enero para el cuarto. Si el último día cae en sábado, domingo o festivo nacional, se corre al primer día hábil (${H.src('ley39', 'art. 30.5 de la Ley 39/2015')}). Las fechas de los tres primeros trimestres de 2027 figuran en el ${H.src('aeatCal', 'calendario del contribuyente de 2027')}; la del cuarto, en enero de 2028, aplica esa regla.</p>
${H.table(['Trimestre', 'Ejercicio 2026', 'Ejercicio 2027', 'Domiciliación 2026'], [
  ['1T', d(H, 1, 2026), d(H, 1, 2027), dom(H, 1, 2026)],
  ['2T', d(H, 2, 2026), d(H, 2, 2027), dom(H, 2, 2026)],
  ['3T', d(H, 3, 2026), d(H, 3, 2027), dom(H, 3, 2026)],
  ['4T', d(H, 4, 2026), d(H, 4, 2027), H.date(H.M.plazo('303', 4, 2026).domiciliacion!)],
], 'Último día para presentar el modelo 303', ['l', 'r', 'r', 'r'])}
<p>La domiciliación bancaria es la forma más cómoda de pagar: presentas la declaración y la AEAT carga el importe en tu cuenta el último día del plazo. Para eso tienes que presentarla antes, del 1 al 15 del mes en los tres primeros trimestres. El día límite del cuarto trimestre lo fija cada año la AEAT: para el de 2026 es el ${H.date(H.M.plazo('303', 4, 2026).domiciliacion!)}, según el ${H.src('aeatCal', 'calendario del contribuyente de 2027')}. Si se te pasa, puedes pagar con NRC (número de referencia completo) en tu banco o con cargo en cuenta hasta el último día.</p>
<p>Presenta el 303 aunque no hayas facturado nada. Un trimestre sin actividad se declara «sin actividad», y uno con gastos pero sin ventas genera un saldo a compensar que te interesa conservar. Solo dejas de presentarlo si das de baja la actividad con el ${H.a('modelo-036', 'modelo 036')} o si todas tus operaciones están exentas.</p>
<h2>Quién presenta el 303 cada mes</h2>
<p>La regla general es trimestral. Lo presentan mensualmente las grandes empresas, cuyo volumen de operaciones del año anterior pasó de ${H.eur(H.M.J(2026).iva.gran_empresa, 2)}, los inscritos en el REDEME y los grupos de entidades. Un autónomo normal no entra en ninguno de esos casos salvo que pida el REDEME. Los minoristas en recargo de equivalencia no presentan 303 por esa actividad: el IVA ya se lo cobra el proveedor.</p>
<h2>El régimen anual opcional desde 2027</h2>
<p>El ${H.src('rdl43', 'Real Decreto-ley 43/2026')}, publicado en el BOE el 25 de noviembre de 2026, crea un régimen optativo para pequeños empresarios y profesionales. Pueden elegirlo quienes no superaron ${H.eur(H.M.J(2027).iva.regimen_anual_limite!)} de volumen de operaciones el año anterior. En lugar de cuatro modelos 303, presentan una declaración anual. Durante el año, la AEAT carga en cuenta tres pagos a cuenta el 20 de abril, el 20 de julio y el 20 de octubre, cada uno igual a la cuarta parte de la cuota del año anterior. La declaración anual ajusta la diferencia.</p>
<p>La opción para 2027 se ejerce en marzo de 2027 con el modelo 036. Quedan fuera el régimen simplificado (módulos), el criterio de caja y quienes declaran por meses. Antes de optar, compara: si tu facturación de 2027 va a bajar, los pagos fijos basados en 2026 te adelantan IVA que quizá no debas. El decreto-ley está en vigor desde el 26 de noviembre de 2026. La ${H.src('convalida43', 'Diputación Permanente del Congreso convalidó el decreto-ley')} el 22 de diciembre de 2026.</p>
<h2>Errores que más se repiten en el 303</h2>
<p>Deducir el IVA de tickets que no llevan tu NIF (número de identificación fiscal) ni la cuota desglosada. Meter el IVA de gastos personales. Olvidar la casilla 110 y perder saldos a compensar. Declarar en el trimestre del cobro en vez del de la factura. Y no cuadrar los cuatro 303 con el resumen anual del ${H.a('modelo-390', 'modelo 390')}. Para corregir un 303 ya presentado se usa una autoliquidación rectificativa del mismo modelo, marcando la casilla correspondiente.</p>
<p>El 303 suele ir acompañado del ${H.a('modelo-130', 'modelo 130')}, el pago fraccionado del IRPF (impuesto sobre la renta). Tienes el calendario de todo lo que se presenta junto en ${H.a('declaracion-trimestral-iva', 'la declaración trimestral')}. Las instrucciones oficiales de cada casilla están en la ${H.src('aeat303', 'sede de la AEAT')}.</p>`;
    },
    faqs: (H) => [
      { q: '¿El modelo 303 se presenta si no he facturado nada en el trimestre?', a: 'Sí. Mientras estés dado de alta en una actividad sujeta a IVA, presentas el 303 cada trimestre. Si no hay ventas ni gastos, marcas «sin actividad». Si hay gastos con IVA, el resultado sale negativo y queda a compensar, un saldo que te conviene guardar. No presentarlo puede traer un requerimiento y una sanción.' },
      { q: '¿El modelo 303 negativo me lo devuelven en el primer trimestre?', a: 'No. En los tres primeros trimestres un resultado negativo solo se puede compensar en los siguientes 303. La devolución se pide únicamente en la autoliquidación del último periodo del año, es decir, la del cuarto trimestre (art. 115 LIVA). La excepción son los inscritos en el REDEME, que la piden cada mes.' },
      { q: '¿Cuánto tiempo puedo arrastrar un saldo a compensar del modelo 303?', a: 'Cuatro años desde la presentación de la autoliquidación en la que se generó el saldo (art. 99.Cinco LIVA). Lo controlas con la casilla 110, que recoge lo pendiente, la 78, que recoge lo que aplicas, y la 87, que lleva lo que queda para después. Si se agota el plazo sin usarlo, lo pierdes.' },
      { q: '¿Qué pasa si presento el modelo 303 fuera de plazo?', a: 'Si lo presentas tarde sin que la AEAT te lo haya pedido, no hay sanción, pero sí un recargo que crece con el retraso, más intereses de demora a partir de cierto tiempo (art. 27 de la Ley General Tributaria). Si esperas a que te llegue un requerimiento, ya puede haber sanción. Cuanto antes lo regularices, menos pagas.' },
      { q: '¿Puedo domiciliar el pago del modelo 303 del cuarto trimestre?', a: 'Sí. Para el cuarto trimestre de 2026, el último día para presentar con domiciliación es el 27 de enero de 2027, según el calendario del contribuyente de la AEAT. La fecha cambia cada año. En los tres primeros trimestres el límite es el día 15 del mes de presentación.' },
      { q: '¿El modelo 303 cambia con el régimen anual de 2027?', a: `Solo si optas. Con el régimen anual del Real Decreto-ley 43/2026 dejas los 303 trimestrales y presentas una declaración anual, con tres pagos a cuenta cargados en abril, julio y octubre. Pueden optar quienes no pasaron de ${H.eur(H.M.J(2027).iva.regimen_anual_limite!)} de volumen de operaciones el año anterior, salvo módulos, criterio de caja y declarantes mensuales.` },
    ],
  },
  en: {
    slug: 'modelo-303-vat-return',
    nav: 'Modelo 303 (Quarterly VAT)',
    card: 'Quarterly VAT: output minus input VAT, boxes and deadlines.',
    title: 'Modelo 303 2026: VAT return boxes, deadlines and refunds',
    description: 'Modelo 303 in 2026: how the result is worked out, boxes 27, 45, 71 and 110, carry forward or refund, 2026 and 2027 deadlines, direct debit, new annual option.',
    h1: 'Modelo 303: work out your quarterly VAT',
    intro: 'Modelo 303 is the VAT return (IVA, impuesto sobre el valor añadido) that self-employed people in Spain file every quarter with the tax agency (AEAT, Agencia Tributaria). Enter your sales and expenses to see whether you pay, carry forward or claim a refund.',
    resume: (H) => {
      const e = ej(H);
      return `<p>Modelo 303 takes the VAT you charged on your invoices (output VAT, IVA devengado) and subtracts the VAT you paid on business expenses (input VAT, IVA deducible). <!--ex-->If you invoice ${H.eur(V1)} at ${e.gen} and have ${H.eur(C1)} of expenses with VAT, output VAT is ${H.eur(e.t1.devengado)}, input VAT ${H.eur(e.t1.deducible)} and you pay ${H.eur(e.t1.resultado)}.<!--/ex--> You file from the 1st to the 20th of April, July and October, and the fourth quarter by 30 January. When the last day is a Saturday, Sunday or public holiday it moves to the next working day, so Q4 2026 is due on ${d(H, 4, 2026)}. A negative result in the first three quarters is not refunded: it is carried forward («a compensar») for four years. Only in the last return of the year can you ask for a refund. From 2027, if your turnover the year before was no more than ${H.eur(H.M.J(2027).iva.regimen_anual_limite!)}, you can opt for an annual scheme with automatic advance payments under Royal Decree-law 43/2026, ratified on 22 December 2026.</p>`;
    },
    body: (H) => {
      const e = ej(H);
      return `<h2>Where the modelo 303 result comes from</h2>
<p>There are three steps. First, add up the VAT on every invoice you issued in the quarter, by rate: ${e.gen} standard, ${e.red} reduced and ${e.sup} super-reduced. That is output VAT, and its total goes in box (casilla) 27. Next, add up the deductible VAT on invoices you received, which goes in box 45. The difference is box 46, the result under the general scheme. Finally, subtract anything carried forward from earlier quarters and you reach box 71, the result of the return.</p>
<p>The invoice date counts, not the payment date. An invoice dated 28 March and paid in May belongs to the first quarter. The exception is the cash accounting scheme (criterio de caja), which you request on modelo 036 and which delays VAT until you are paid.</p>
${H.table(['Box', 'What it holds', 'Example Q1'], [
  ['27', 'Total output VAT', H.eur(e.t1.devengado, 2)],
  ['45', 'Total deductible input VAT', H.eur(e.t1.deducible, 2)],
  ['46', 'General scheme result (27 − 45)', H.eur(e.t1.regimenGeneral, 2)],
  ['110', 'Amounts to offset pending from earlier periods', H.eur(0, 2)],
  ['78', 'Amounts to offset used this period', H.eur(0, 2)],
  ['87', 'Amounts left for later periods (110 − 78)', H.eur(0, 2)],
  ['71', 'Result of the return', H.eur(e.t1.resultado, 2)],
], `First quarter: ${H.eur(V1)} of sales and ${H.eur(C1)} of expenses, all at ${e.gen}`, ['l', 'l', 'r'])}
<p>Sales to businesses in other EU countries carry no Spanish VAT: they go in box 59 and you also report them on ${H.a('modelo-349', 'modelo 349')}. Services bought from EU suppliers, such as software billed from Ireland, are self-assessed (reverse charge): you enter the VAT in boxes 10 and 11 and deduct it in boxes 36 and 37, so the net effect is usually nil. Which expenses qualify is covered in ${H.a('iva-autonomos', 'VAT for the self-employed')}.</p>
<h2>To pay, to carry forward or to refund</h2>
<p>Back to the same graphic designer. In the second quarter he invoices little, ${H.eur(V2)}, and buys equipment for ${H.eur(C2)}. Output VAT is ${H.eur(e.t2.devengado)} and input VAT ${H.eur(e.t2.deducible)}: the result is negative, ${H.eur(e.t2.resultado)}. As it is not the last quarter, the tax agency refunds nothing. The amount is carried forward (box 72) and goes into the next 303 in box 110.</p>
<p>In the third quarter he again invoices ${H.eur(V3)} with ${H.eur(C3)} of expenses. Before the offset, the result would be ${H.eur(e.t3.regimenGeneral)}. He uses the ${H.eur(e.t3.compensado)} carried forward in box 78 and pays only ${H.eur(e.t3.resultado)}.</p>
${H.table(['Quarter', 'Output VAT', 'Input VAT', 'Offset', 'Result'], [
  ['Q1', H.eur(e.t1.devengado), H.eur(e.t1.deducible), H.eur(e.t1.compensado), H.eur(e.t1.resultado)],
  ['Q2', H.eur(e.t2.devengado), H.eur(e.t2.deducible), H.eur(e.t2.compensado), H.eur(e.t2.resultado)],
  ['Q3', H.eur(e.t3.devengado), H.eur(e.t3.deducible), H.eur(e.t3.compensado), H.eur(e.t3.resultado)],
], 'Three quarters of the example, worked out with the calculator engine', ['l', 'r', 'r', 'r', 'r'])}
<p>A balance to offset can be used for four years from filing the return in which it arose (article 99.Cinco of the ${H.src('liva', 'VAT Act 37/1992')}, LIVA). On the Q4 return you choose: claim a refund of the whole balance or keep offsetting next year (article 115 LIVA). The agency has six months to pay; after that it owes you late-payment interest. If you want refunds every month you can join the monthly refund register (REDEME), but then you file modelo 303 monthly.</p>
<!--mini:trimestre-->
<h2>Modelo 303 deadlines for 2026 and 2027</h2>
<p>Article 71.4 of the ${H.src('riva', 'VAT Regulation')} sets the first twenty calendar days of the month after each quarter, and the first thirty days of January for Q4. If the last day falls on a Saturday, Sunday or national holiday, it moves to the next working day (${H.src('ley39', 'article 30.5 of Act 39/2015')}). The dates for the first three quarters of 2027 are in the ${H.src('aeatCal', '2027 taxpayer calendar')}; the Q4 one, in January 2028, applies that rule.</p>
${H.table(['Quarter', 'Tax year 2026', 'Tax year 2027', 'Direct debit 2026'], [
  ['Q1', d(H, 1, 2026), d(H, 1, 2027), dom(H, 1, 2026)],
  ['Q2', d(H, 2, 2026), d(H, 2, 2027), dom(H, 2, 2026)],
  ['Q3', d(H, 3, 2026), d(H, 3, 2027), dom(H, 3, 2026)],
  ['Q4', d(H, 4, 2026), d(H, 4, 2027), H.date(H.M.plazo('303', 4, 2026).domiciliacion!)],
], 'Last day to file modelo 303', ['l', 'r', 'r', 'r'])}
<p>Direct debit (domiciliación) is the easiest way to pay: you file the return and the agency takes the money from your account on the last day of the period. To use it you must file earlier, from the 1st to the 15th of the month for the first three quarters. The AEAT sets the Q4 cut-off each year: for Q4 2026 it is ${H.date(H.M.plazo('303', 4, 2026).domiciliacion!)}, according to the ${H.src('aeatCal', '2027 taxpayer calendar')}. If you miss it, you can still pay with an NRC (full reference number) from your bank, or by account charge, up to the last day.</p>
<p>File the 303 even if you invoiced nothing. A quarter with no activity is declared «sin actividad», and one with expenses but no sales creates a balance you want to keep. You only stop filing if you close the activity on ${H.a('modelo-036', 'modelo 036')} or if all your transactions are VAT-exempt.</p>
<h2>Who files modelo 303 monthly</h2>
<p>Quarterly is the norm. Monthly filers are large businesses whose turnover the year before exceeded ${H.eur(H.M.J(2026).iva.gran_empresa, 2)}, those in the REDEME and VAT groups. An ordinary autónomo falls into none of these unless they ask to join the REDEME. Retailers under the equivalence surcharge (recargo de equivalencia) file no 303 for that activity: their supplier collects the VAT.</p>
<h2>The optional annual scheme from 2027</h2>
<p>${H.src('rdl43', 'Royal Decree-law 43/2026')}, published in the Official Gazette (BOE) on 25 November 2026, creates an optional scheme for small businesses and freelancers. It is open to anyone whose turnover the previous year did not exceed ${H.eur(H.M.J(2027).iva.regimen_anual_limite!)}. Instead of four 303 returns, you file one annual return. During the year the agency debits three advance payments on 20 April, 20 July and 20 October, each equal to a quarter of the previous year's VAT. The annual return settles the difference.</p>
<p>The option for 2027 is made in March 2027 on modelo 036. It is not available under the simplified scheme (módulos), cash accounting or to monthly filers. Compare before you opt in: if your 2027 sales are going to fall, fixed payments based on 2026 make you prepay VAT you may not owe. The decree-law has been in force since 26 November 2026. The Standing Committee of Congress (Diputación Permanente) ${H.src('convalida43', 'ratified the decree-law')} on 22 December 2026.</p>
<h2>The most common modelo 303 mistakes</h2>
<p>Deducting VAT on till receipts without your tax number (NIF) or the VAT shown separately. Including VAT on personal spending. Forgetting box 110 and losing balances. Declaring in the quarter of payment instead of the invoice quarter. And not reconciling the four 303 returns with the annual summary, ${H.a('modelo-390', 'modelo 390')}. To fix a return already filed you use a corrective return (autoliquidación rectificativa) on the same form, ticking the relevant box.</p>
<p>Modelo 303 usually goes with ${H.a('modelo-130', 'modelo 130')}, the income tax (IRPF) instalment. See everything filed together in ${H.a('declaracion-trimestral-iva', 'the quarterly return guide')}. The official box-by-box instructions are on the ${H.src('aeat303', 'AEAT website')}.</p>`;
    },
    faqs: (H) => [
      { q: 'Do I file modelo 303 if I invoiced nothing in the quarter?', a: 'Yes. As long as you are registered for an activity subject to VAT, you file the 303 every quarter. With no sales or expenses you tick «sin actividad». With expenses that carry VAT the result is negative and is carried forward, a balance worth keeping. Failing to file can lead to a formal request and a penalty.' },
      { q: 'Is a negative modelo 303 refunded in the first quarter?', a: 'No. In the first three quarters a negative result can only be offset against later 303 returns. A refund can only be requested on the return for the last period of the year, which is Q4 (article 115 of the VAT Act). The exception is the monthly refund register, REDEME, whose members claim every month.' },
      { q: 'How long can I carry forward a modelo 303 balance?', a: 'Four years from filing the return that generated the balance (article 99.Cinco of the VAT Act). You track it with box 110, which shows what is pending, box 78, which shows what you use, and box 87, which carries what is left. If the four years run out before you use it, the balance is lost.' },
      { q: 'What happens if I file modelo 303 late?', a: 'If you file late before the agency asks, there is no penalty but there is a surcharge that grows with the delay, plus late-payment interest after a certain time (article 27 of the General Tax Act, LGT). If you wait until the agency sends a formal request, a penalty may apply. The sooner you put it right, the less you pay.' },
      { q: 'Can I pay the Q4 modelo 303 by direct debit?', a: 'Yes. For Q4 2026, the last day to file with direct debit is 27 January 2027, according to the AEAT taxpayer calendar. The date changes every year. For the first three quarters the cut-off is the 15th of the filing month.' },
      { q: 'Does modelo 303 change under the 2027 annual scheme?', a: `Only if you opt in. Under the annual scheme in Royal Decree-law 43/2026 you stop filing quarterly 303 returns and file one annual return, with three advance payments debited in April, July and October. It is open if your turnover the previous year did not exceed ${H.eur(H.M.J(2027).iva.regimen_anual_limite!)}, except under módulos, cash accounting or monthly filing.` },
    ],
  },
});
