import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

// Ejemplo (hipótesis, no valores legales): un pintor en módulos.
const REND = 16_000; // rendimiento neto anual por módulos, calculado a 1 de enero
const REND_BAJO = 11_500; // otro caso: rendimiento del año anterior bajo, para la minoración
const FACT_EMPRESAS = 6_000; // facturado a empresas en el trimestre, sujeto a la retención del 1 %
const REND_PREVIO = 17_000; // rendimiento antes de la reducción general, para ver su efecto

const casos = (H: Helpers) => [0, 1, 2].map((n) => ({ n, r: H.M.pago131({ rendModulos: REND, asalariados: n }) }));
const conRet = (H: Helpers) => {
  const ret = FACT_EMPRESAS * H.M.J(2026).retenciones.modulos;
  return { ret, r: H.M.pago131({ rendModulos: REND, asalariados: 0, retenciones: ret, rendAnterior: REND_BAJO }) };
};
const reduc = (H: Helpers) => {
  const j = H.M.J(2026).irpf131;
  const base = j.reduccion_general - H.M.J(2027).irpf131.reduccion_general; // la reducción ordinaria (la de 2027 es la misma)
  return { ordinaria: base, reforzada: j.reduccion_general, conOrd: REND_PREVIO * (1 - base), conRef: REND_PREVIO * (1 - j.reduccion_general) };
};

export default defineGuide({
  id: 'modelo-131',
  group: 'irpf',
  order: 20,
  mini: 'm131',
  tool: 'mini',
  related: ['modelo-130', 'irpf-autonomos', 'modelo-036', 'home'],
  sources: ['orden131', 'rirpf', 'lirpf', 'rdl43', 'convalida43', 'aeatCal'],
  es: {
    slug: 'modelo-131',
    nav: 'Modelo 131 (IRPF en módulos)',
    card: 'El pago fraccionado de quien tributa por módulos: porcentaje, minoración y límites.',
    title: 'Modelo 131 2026: módulos, porcentajes, límites y plazos',
    description: 'Modelo 131 2026: pago fraccionado del IRPF en módulos, 4, 3 o 2 % según tus empleados, minoración, retención del 1 %, límites prorrogados y módulos de 2027.',
    h1: 'Modelo 131: el pago trimestral de los autónomos en módulos',
    intro: 'El modelo 131 es el pago fraccionado del IRPF, el impuesto sobre la renta, para quien tributa en estimación objetiva, los llamados módulos. No miras lo que facturas cada trimestre: pagas un porcentaje fijo de un rendimiento que calculas a principio de año.',
    resume: (H) => {
      const j = H.M.J(2026).irpf131, [c0, c1, c2] = casos(H);
      return `<p>El modelo 131 lo presentan cada trimestre los autónomos que determinan su rendimiento por estimación objetiva, el sistema de módulos. A diferencia del modelo 130, no depende de lo facturado en el trimestre: partes del rendimiento neto anual que resulta de aplicar los módulos de tu actividad (personal, superficie, potencia eléctrica, mesas, kilómetros…) con los datos a 1 de enero, y pagas un porcentaje cada trimestre. Ese porcentaje es el ${H.pct(j.tipo_general, 0)} con dos o más personas asalariadas, el ${H.pct(j.tipo_un_asalariado, 0)} con una y el ${H.pct(j.tipo_sin_asalariado, 0)} si no tienes ninguna. Con un rendimiento anual de ${H.eur(REND)}, pagas ${H.eur(c0.r.cuota)}, ${H.eur(c1.r.cuota)} o ${H.eur(c2.r.cuota)} por trimestre según el caso. Restas las retenciones del ${H.pct(H.M.J(2026).retenciones.modulos, 0)} que te hayan practicado y, si tu rendimiento del año anterior fue bajo, una minoración fija. Solo puedes estar en módulos si no superas ${H.eur(j.limite_rendimientos)} de rendimientos íntegros ni ${H.eur(j.limite_compras)} de compras; el RDL 43/2026 prorroga estos límites hasta 2027. Los plazos de 2026 coinciden con los del 130.</p>`;
    },
    body: (H) => {
      const j = H.M.J(2026), j7 = H.M.J(2027), cs = casos(H), cr = conRet(H), rd = reduc(H);
      const fins = ([1, 2, 3, 4] as const).map((t) => H.M.plazo('131', t, 2026).fin);
      return `<h2>De dónde sale la cifra del modelo 131</h2>
<p>En módulos tu rendimiento no se calcula restando gastos a ingresos. La orden ministerial de cada año fija, para cada actividad, unos signos o módulos (personal empleado, superficie del local, potencia eléctrica contratada, vehículos…) y un importe por unidad. Multiplicas, sumas, aplicas los índices correctores y la reducción general del año, y obtienes un rendimiento neto anual. Para el pago trimestral usas los datos a 1 de enero; si empiezas la actividad durante el año, los del día de inicio.</p>
<p>Sobre ese rendimiento anual aplicas un porcentaje que depende de las personas asalariadas que tengas (art. 110 del ${H.src('rirpf', 'Reglamento del IRPF')}). Cada trimestre pagas lo mismo, salvo que cambien las retenciones o la minoración.</p>
${H.table(['Personas asalariadas', 'Porcentaje', `Pago trimestral con ${H.eur(REND)} de rendimiento`], cs.map(({ n, r }) => [n === 0 ? 'Ninguna' : n === 1 ? 'Una' : 'Dos o más', H.pct(r.tipo, 0), H.eur(r.cuota)]).reverse(), 'Modelo 131, actividades no agrícolas (cálculo del motor de esta web)', ['l', 'r', 'r'])}
<p>Si no puedes determinar el rendimiento de los módulos porque te falta algún dato, el pago es el ${H.pct(j.irpf131.tipo_ventas, 0)} del volumen de ventas o ingresos del trimestre. En las actividades agrícolas, ganaderas y forestales en módulos el porcentaje se aplica sobre los ingresos del trimestre, con reglas propias en la misma orden.</p>
<h2>La retención del 1 % y la minoración</h2>
<p>Algunas actividades en módulos sufren una retención del ${H.pct(j.retenciones.modulos, 0)} cuando facturan a otro empresario o profesional (art. 95.6 RIRPF). Afecta, por ejemplo, a oficios de la construcción como la pintura, la carpintería o la fontanería, y al transporte de mercancías por carretera; la lista cerrada está en el reglamento. Esas retenciones se restan en el modelo 131 del trimestre.</p>
<p>La minoración funciona igual que en el ${H.a('modelo-130', 'modelo 130')}: si tu rendimiento neto del año anterior no pasó de ${H.eur(j.irpf130.minoracion[3][0])}, restas una cantidad fija por trimestre en la casilla 09. Ejemplo: un pintor sin asalariados, con ${H.eur(REND)} de rendimiento, que el año pasado tuvo un rendimiento de ${H.eur(REND_BAJO)} y este trimestre facturó ${H.eur(FACT_EMPRESAS)} a empresas.</p>
${H.table(['Concepto', 'Importe'], [
  [`${H.pct(cr.r.tipo, 0)} de ${H.eur(REND)}`, H.eur(cr.r.cuota)],
  [`Retención del ${H.pct(j.retenciones.modulos, 0)} sobre ${H.eur(FACT_EMPRESAS)}`, H.eur(-cr.r.retenciones)],
  ['Minoración (casilla 09)', H.eur(-cr.r.minoracion)],
  ['A ingresar', H.eur(cr.r.resultado)],
], 'Ejemplo de un trimestre en módulos', ['l', 'r'])}
<p>Si las retenciones y la minoración superan el pago, el resultado es cero. El exceso no se devuelve en el 131: lo recuperas en la ${H.a('irpf-autonomos', 'declaración de la renta')}.</p>
<h2>Quién puede tributar por módulos</h2>
<p>Los módulos no son para cualquiera. Tu actividad tiene que estar en la orden del año y debes respetar estos límites, referidos al año anterior (art. 31 de la ${H.src('lirpf', 'Ley del IRPF')}):</p>
${H.table(['Límite', 'Importe'], [
  ['Rendimientos íntegros del conjunto de tus actividades', H.eur(j.irpf131.limite_rendimientos)],
  ['De ellos, operaciones con empresarios o profesionales obligados a recibir factura', H.eur(j.irpf131.limite_empresarios)],
  ['Compras de bienes y servicios, sin contar el inmovilizado', H.eur(j.irpf131.limite_compras)],
], 'Límites para estar en módulos en 2026 y 2027', ['l', 'r'])}
<p>Además, la orden fija para cada actividad un tamaño máximo (personas empleadas, vehículos, superficie). Quedas fuera si alguna otra actividad tuya tributa en estimación directa, si renuncias o si ejerces fuera del territorio donde se aplican los módulos. El ${H.src('rdl43', 'RDL 43/2026')} prorroga hasta 2027 los límites transitorios de la tabla; sin la prórroga habrían bajado.</p>
<p>Para salir de módulos voluntariamente, renuncias en diciembre con el ${H.a('modelo-036', 'modelo 036')} o, de forma tácita, presentando en plazo el modelo 130 del primer trimestre. La renuncia te obliga durante tres años.</p>
<h2>La reducción general de 2026 y el cuarto trimestre</h2>
<p>Cada orden de módulos aplica una reducción general sobre el rendimiento neto. Para 2026 era del ${H.pct(rd.ordinaria, 0)} y el RDL 43/2026 la sube al ${H.pct(rd.reforzada, 0)}. Con un rendimiento previo de ${H.eur(REND_PREVIO)}, pasar de una a otra deja el rendimiento anual en ${H.eur(rd.conRef)} en lugar de ${H.eur(rd.conOrd)}. El decreto-ley prevé que la mejora se tenga en cuenta en el pago del cuarto trimestre de 2026; la forma de llevarla a las casillas la concretan las instrucciones de la AEAT. En cualquier caso, la reducción se aplica en la renta de 2026.</p>
<p>La ${H.src('convalida43', 'Diputación Permanente del Congreso convalidó el decreto-ley')} el 22 de diciembre de 2026.</p>
<h2>Módulos de 2027: la Orden HAC/1161/2026</h2>
<p>La ${H.src('orden131', 'Orden HAC/1161/2026')} fija los módulos de IRPF e IVA para 2027 y mantiene una reducción general del ${H.pct(j7.irpf131.reduccion_general, 0)}. Los porcentajes del 131 no cambian: ${H.pct(j7.irpf131.tipo_general, 0)}, ${H.pct(j7.irpf131.tipo_un_asalariado, 0)} y ${H.pct(j7.irpf131.tipo_sin_asalariado, 0)}. Si quieres renunciar a módulos para 2027, el plazo es diciembre de 2026.</p>
<h2>Plazos del modelo 131 en 2026</h2>
<p>Presentas el 131 hasta el ${H.date(fins[0])}, el ${H.date(fins[1])} y el ${H.date(fins[2])} para los tres primeros trimestres, y hasta el ${H.date(fins[3])} para el cuarto, porque el último día legal cae en sábado. Si domicilias el pago, el plazo termina antes: el ${H.date(H.M.plazo('131', 4, 2026).domiciliacion!)} para el cuarto trimestre de 2026, según el ${H.src('aeatCal', 'calendario del contribuyente de 2027')}.</p>`;
    },
    faqs: (H) => {
      const j = H.M.J(2026);
      return [
        { q: '¿El modelo 131 cambia si un trimestre facturo menos?', a: 'No. El pago del 131 se calcula sobre el rendimiento anual de los módulos con los datos a 1 de enero, no sobre lo facturado. Pagas lo mismo en un trimestre bueno que en uno malo. Solo cambian el importe a ingresar las retenciones que te practiquen y la minoración si tienes derecho a ella.' },
        { q: '¿El modelo 131 se presenta aunque salga a cero?', a: 'Sí. Mientras estés de alta en una actividad en módulos, presentas el 131 cada trimestre, aunque las retenciones o la minoración dejen el resultado en cero. No hay exención por retenciones como la del modelo 130 para profesionales. Si no lo presentas, la AEAT puede requerirte y sancionarte por presentarlo tarde.' },
        { q: '¿Puedo pasar del modelo 131 al 130 a mitad de año?', a: 'No. La renuncia a módulos se hace en diciembre para el año siguiente, con el modelo 036, o presentando en plazo el 130 del primer trimestre. Una vez fuera, no puedes volver a módulos en tres años. Si superas un límite, sales de módulos desde el año siguiente al que lo superas.' },
        { q: '¿Qué empleados cuentan para el porcentaje del modelo 131?', a: `Cuentan las personas asalariadas de tu actividad según los datos que usas para el cálculo. Con dos o más, el porcentaje es el ${H.pct(j.irpf131.tipo_general, 0)}; con una, el ${H.pct(j.irpf131.tipo_un_asalariado, 0)}; sin ninguna, el ${H.pct(j.irpf131.tipo_sin_asalariado, 0)}. Para saber cómo computa cada persona (jornada parcial, aprendices, familiares), sigue las instrucciones de la orden de módulos del año.` },
        { q: '¿Los límites del modelo 131 se miran sobre el año en curso?', a: 'No, sobre el año anterior. Si en 2026 superas un límite, en 2027 ya no puedes tributar por módulos y pasas a estimación directa, con el modelo 130. Para empezar una actividad, los límites se elevan al año según el tiempo que lleves de actividad. Revisa también los tamaños máximos por actividad de la orden.' },
      ];
    },
  },
  en: {
    slug: 'modelo-131-modulos-prepayment',
    nav: 'Modelo 131 (income tax, módulos)',
    card: 'The prepayment for flat-rate módulos: percentages, reduction and limits.',
    title: 'Modelo 131 2026: módulos rates, who qualifies, deadlines',
    description: 'Modelo 131 2026: income tax prepayment under módulos, 4, 3 or 2% depending on staff, low-income reduction, 1% withholding, extended limits and 2027 módulos.',
    h1: 'Modelo 131: the quarterly payment for autónomos on módulos',
    intro: 'Modelo 131 is the quarterly prepayment of IRPF, Spanish income tax, for autónomos taxed under estimación objetiva, the flat-rate system known as módulos. Your quarterly sales do not matter: you pay a fixed share of an income figure worked out at the start of the year.',
    resume: (H) => {
      const j = H.M.J(2026).irpf131, [c0, c1, c2] = casos(H);
      return `<p>Modelo 131 is filed every quarter by autónomos (self-employed people) whose income is set by estimación objetiva, the módulos system. Unlike modelo 130, it does not depend on what you invoiced in the quarter: you start from the yearly net income given by your activity's módulos (staff, floor area, electrical power, tables, kilometres…) using the data at 1 January, and you pay a percentage of it each quarter. That percentage is ${H.pct(j.tipo_general, 0)} with two or more employees, ${H.pct(j.tipo_un_asalariado, 0)} with one and ${H.pct(j.tipo_sin_asalariado, 0)} with none. On yearly income of ${H.eur(REND)}, you pay ${H.eur(c0.r.cuota)}, ${H.eur(c1.r.cuota)} or ${H.eur(c2.r.cuota)} per quarter depending on the case. You subtract any ${H.pct(H.M.J(2026).retenciones.modulos, 0)} withholding clients deducted and, if last year's income was low, a fixed reduction. You can only use módulos if you stay under ${H.eur(j.limite_rendimientos)} of gross income and ${H.eur(j.limite_compras)} of purchases; Royal Decree-law 43/2026 extends these limits to 2027. Deadlines in 2026 are the same as for modelo 130.</p>`;
    },
    body: (H) => {
      const j = H.M.J(2026), j7 = H.M.J(2027), cs = casos(H), cr = conRet(H), rd = reduc(H);
      const fins = ([1, 2, 3, 4] as const).map((t) => H.M.plazo('131', t, 2026).fin);
      return `<h2>Where the modelo 131 figure comes from</h2>
<p>Under módulos your income is not sales minus expenses. Each year a ministerial order sets, for every eligible activity, a list of indicators (signos o módulos: staff, premises area, contracted electrical power, vehicles…) and an amount per unit. You multiply, add up, apply the correction indices and the year's general reduction, and you get a yearly net income figure. For the quarterly payment you use the data at 1 January; if you start during the year, the data on your start date.</p>
<p>You then apply a percentage to that yearly income, depending on how many employees you have (art. 110 of the ${H.src('rirpf', 'Income Tax Regulation')}). Every quarter you pay the same amount, unless withholding or the reduction changes.</p>
${H.table(['Employees', 'Rate', `Quarterly payment on ${H.eur(REND)} of income`], cs.map(({ n, r }) => [n === 0 ? 'None' : n === 1 ? 'One' : 'Two or more', H.pct(r.tipo, 0), H.eur(r.cuota)]).reverse(), 'Modelo 131, non-farming activities (worked out with this site’s engine)', ['l', 'r', 'r'])}
<p>If you cannot work out the módulos income because some data is missing, you pay ${H.pct(j.irpf131.tipo_ventas, 0)} of the quarter's sales or income instead. Farming, livestock and forestry activities on módulos apply the percentage to the quarter's income, under their own rules in the same order.</p>
<h2>The 1% withholding and the low-income reduction</h2>
<p>Some módulos activities have ${H.pct(j.retenciones.modulos, 0)} withheld when they invoice another business or professional (art. 95.6 of the Income Tax Regulation). This covers, for instance, building trades such as painting, carpentry or plumbing, and road haulage; the closed list is in the regulation. That withholding is subtracted on the quarter's 131.</p>
<p>The reduction (minoración) works as on ${H.a('modelo-130', 'modelo 130')}: if last year's net income was ${H.eur(j.irpf130.minoracion[3][0])} or less, you subtract a fixed amount per quarter in box (casilla) 09. Example: a painter with no employees, ${H.eur(REND)} of módulos income, ${H.eur(REND_BAJO)} of net income last year, and ${H.eur(FACT_EMPRESAS)} invoiced to businesses this quarter.</p>
${H.table(['Item', 'Amount'], [
  [`${H.pct(cr.r.tipo, 0)} of ${H.eur(REND)}`, H.eur(cr.r.cuota)],
  [`${H.pct(j.retenciones.modulos, 0)} withholding on ${H.eur(FACT_EMPRESAS)}`, H.eur(-cr.r.retenciones)],
  ['Reduction (box 09)', H.eur(-cr.r.minoracion)],
  ['To pay', H.eur(cr.r.resultado)],
], 'One quarter under módulos', ['l', 'r'])}
<p>If withholding and the reduction exceed the payment, the result is zero. The excess is not refunded on the 131: you get it back in the ${H.a('irpf-autonomos', 'annual income tax return')}.</p>
<h2>Who can use módulos</h2>
<p>Módulos are not open to everyone. Your activity must appear in the year's order, and you must stay within these limits, measured on the previous year (art. 31 of the ${H.src('lirpf', 'Income Tax Act')}):</p>
${H.table(['Limit', 'Amount'], [
  ['Gross income from all your activities', H.eur(j.irpf131.limite_rendimientos)],
  ['Of which, sales to businesses or professionals entitled to an invoice', H.eur(j.irpf131.limite_empresarios)],
  ['Purchases of goods and services, excluding fixed assets', H.eur(j.irpf131.limite_compras)],
], 'Limits for módulos in 2026 and 2027', ['l', 'r'])}
<p>The order also sets a maximum size for each activity (staff, vehicles, floor area). You are out if any other activity of yours is taxed under direct assessment, if you opt out, or if you operate outside the territory where módulos apply. ${H.src('rdl43', 'Royal Decree-law 43/2026')} extends the transitional limits in the table to 2027; without it they would have dropped.</p>
<p>To leave módulos voluntarily, you opt out (renuncia) in December on ${H.a('modelo-036', 'modelo 036')}, or implicitly by filing modelo 130 for the first quarter on time. The opt-out binds you for three years.</p>
<h2>The 2026 general reduction and the fourth quarter</h2>
<p>Each módulos order applies a general reduction to net income. For 2026 it was ${H.pct(rd.ordinaria, 0)}, and Royal Decree-law 43/2026 raises it to ${H.pct(rd.reforzada, 0)}. On provisional income of ${H.eur(REND_PREVIO)}, that leaves yearly income at ${H.eur(rd.conRef)} instead of ${H.eur(rd.conOrd)}. The decree-law has the gain taken into account in the Q4 2026 payment; how it maps onto the boxes is set out in the tax agency's instructions. Either way, the reduction applies in the 2026 income tax return.</p>
<p>The Standing Committee of Congress (Diputación Permanente) ${H.src('convalida43', 'ratified the decree-law')} on 22 December 2026.</p>
<h2>Módulos for 2027: Order HAC/1161/2026</h2>
<p>${H.src('orden131', 'Order HAC/1161/2026')} sets the income tax and VAT módulos for 2027 and keeps a general reduction of ${H.pct(j7.irpf131.reduccion_general, 0)}. The 131 rates are unchanged: ${H.pct(j7.irpf131.tipo_general, 0)}, ${H.pct(j7.irpf131.tipo_un_asalariado, 0)} and ${H.pct(j7.irpf131.tipo_sin_asalariado, 0)}. If you want to leave módulos for 2027, the window is December 2026.</p>
<h2>Modelo 131 deadlines in 2026</h2>
<p>You file the 131 by ${H.date(fins[0])}, ${H.date(fins[1])} and ${H.date(fins[2])} for the first three quarters, and by ${H.date(fins[3])} for the fourth, because the last legal day falls on a Saturday. Paying by direct debit means an earlier cut-off: ${H.date(H.M.plazo('131', 4, 2026).domiciliacion!)} for Q4 2026, according to the ${H.src('aeatCal', '2027 taxpayer calendar')}.</p>`;
    },
    faqs: (H) => {
      const j = H.M.J(2026);
      return [
        { q: 'Does modelo 131 change if I invoice less in a quarter?', a: 'No. The 131 payment is based on the yearly módulos income using the data at 1 January, not on what you invoiced. You pay the same in a good quarter and a bad one. Only the withholding deducted from you and the low-income reduction, if you qualify, change the amount to pay.' },
        { q: 'Is modelo 131 filed even when it comes out at zero?', a: 'Yes. As long as you are registered for a módulos activity, you file the 131 every quarter, even if withholding or the reduction bring the result to zero. There is no withholding-based exemption like the one professionals have on modelo 130. Failing to file can lead to a request from the tax agency and a late-filing penalty.' },
        { q: 'Can I switch from modelo 131 to modelo 130 mid-year?', a: 'No. Opting out of módulos is done in December for the following year, on modelo 036, or by filing the first-quarter 130 on time. Once out, you cannot return to módulos for three years. If you exceed a limit, you leave módulos from the year after the one in which you exceeded it.' },
        { q: 'Which employees count for the modelo 131 rate?', a: `The employees in your activity according to the data you use for the calculation. With two or more the rate is ${H.pct(j.irpf131.tipo_general, 0)}; with one, ${H.pct(j.irpf131.tipo_un_asalariado, 0)}; with none, ${H.pct(j.irpf131.tipo_sin_asalariado, 0)}. For how each person counts (part-time, apprentices, family members), follow the instructions in that year's módulos order.` },
        { q: 'Are the modelo 131 limits measured on the current year?', a: 'No, on the previous year. If you exceed a limit in 2026, you cannot use módulos in 2027 and move to direct assessment, filing modelo 130 instead. When you start an activity, the limits are scaled to a full year based on how long you have been trading. Also check the maximum size per activity in the order.' },
      ];
    },
  },
});
