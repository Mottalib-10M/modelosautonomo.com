import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

// Ejemplo (hipótesis, no valores legales): una traductora en estimación directa simplificada.
const BASE_FACT = 2_000; // una factura a una empresa
const ING_EMPRESAS = 20_000; // facturado a empresas en el año (con retención)
const ING_PARTICULARES = 20_000; // facturado a particulares en el año (sin retención)
const GASTOS = 10_000; // gastos deducibles del año, cuota de autónomo incluida
const SUMINISTROS = 0.3; // porcentaje legal del art. 30.2.5ª.b) LIRPF (no figura en params)

const fact = (H: Helpers, anios: number) => H.M.factura({ base: BASE_FACT, tipo: 'general', retencion: H.M.tipoProfesional(anios) });
function anio(H: Helpers) {
  const ret = H.M.c2(ING_EMPRESAS * H.M.tipoProfesional(5));
  const ing = ING_EMPRESAS + ING_PARTICULARES;
  const r = H.M.pago130({ ingresos: ing, gastos: GASTOS, simplificada: true, retenciones: ret, trimestre: 4 });
  return { ret, ing, r, pctRet: ING_EMPRESAS / ing, exento: H.M.exento130(ING_EMPRESAS / ing) };
}

export default defineGuide({
  id: 'irpf-autonomos',
  group: 'irpf',
  order: 30,
  mini: 'retencion',
  related: ['modelo-130', 'modelo-131', 'iva-autonomos', 'home'],
  sources: ['lirpf', 'rirpf', 'rdl43', 'convalida43', 'aeat130'],
  es: {
    slug: 'irpf-autonomos',
    nav: 'IRPF de autónomos',
    card: 'Retenciones, pagos fraccionados y renta: cómo paga un autónomo su IRPF.',
    title: 'IRPF autónomos 2026: retenciones, pagos fraccionados, renta',
    description: 'IRPF de autónomos en 2026: retención del 15 o del 7 %, modelo 130 o 131, gastos deducibles, estimación directa o módulos y la renta obligatoria posterior.',
    h1: 'IRPF de autónomos: cómo y cuándo pagas el impuesto',
    intro: 'Como autónomo no tienes una nómina con retención mensual. Pagas el IRPF, el impuesto sobre la renta, por tres vías: las retenciones de tus clientes, los pagos fraccionados de cada trimestre y la declaración de la renta del año siguiente. Esta guía las ordena.',
    resume: (H) => {
      const j = H.M.J(2026), f = fact(H, 5);
      return `<p>Un autónomo paga el IRPF en tres tiempos. Durante el año, si eres profesional y facturas a empresas u otros autónomos, ellos te retienen el ${H.pct(j.retenciones.profesional, 0)} de la base de cada factura (el ${H.pct(j.retenciones.profesional_inicio, 0)} el año en que empiezas y los dos siguientes): en una factura de ${H.eur(BASE_FACT)} te retienen ${H.eur(f.retencion)} y lo ingresan por ti. Además, cada trimestre adelantas impuesto con el modelo 130, el ${H.pct(j.irpf130.tipo, 0)} de tu rendimiento neto acumulado menos lo ya pagado, o con el modelo 131 si tributas por módulos. Si al menos el ${H.pct(j.irpf130.exencion_retencion, 0)} de tus ingresos lleva retención, no presentas el 130. En primavera del año siguiente haces la declaración de la renta: sumas todos tus rendimientos, aplicas la escala progresiva del impuesto y restas retenciones y pagos fraccionados. Te sale a pagar o a devolver. Todo autónomo que haya estado de alta en el RETA, el régimen de autónomos de la Seguridad Social, en algún momento del año está obligado a presentarla, aunque gane poco (art. 96 de la Ley del IRPF).</p>`;
    },
    body: (H) => {
      const j = H.M.J(2026), f15 = fact(H, 5), f7 = fact(H, 0), y = anio(H);
      return `<h2>Las tres vías por las que pagas el IRPF</h2>
${H.table(['Vía', 'Quién la ingresa', 'Cuándo', 'Modelo'], [
  ['Retenciones en tus facturas', 'Tu cliente (empresa o autónomo)', 'Cada trimestre, en su declaración', 'El 111 de tu cliente'],
  ['Pagos fraccionados', 'Tú', 'Cada trimestre', `${H.a('modelo-130', '130')} o ${H.a('modelo-131', '131')}`],
  ['Declaración anual', 'Tú', 'Primavera del año siguiente', 'Modelo 100 (renta)'],
], 'Cómo se reparte el IRPF de un autónomo a lo largo del año', ['l', 'l', 'l', 'l'])}
<p>Las retenciones y los pagos fraccionados son anticipos. El impuesto real se calcula una vez al año, en la renta, con todos tus ingresos: los de la actividad, pero también un sueldo, alquileres o intereses si los tienes. Por eso lo que adelantas durante el año casi nunca coincide con lo que debes.</p>
<h2>La retención en tus facturas: ${H.pct(j.retenciones.profesional, 0)} o ${H.pct(j.retenciones.profesional_inicio, 0)}</h2>
<p>Solo llevan retención las facturas de actividades profesionales (las del IAE, el impuesto sobre actividades económicas, en su sección de profesionales: abogados, diseñadores, traductores, consultores…) cuando el cliente es una empresa o un autónomo. Si facturas a particulares, no hay retención. Los empresarios, como un comercio o un taller, no llevan retención, salvo ciertas actividades en módulos que soportan el ${H.pct(j.retenciones.modulos, 0)}.</p>
${H.table(['Concepto', `Tipo general (${H.pct(j.retenciones.profesional, 0)})`, `Inicio de actividad (${H.pct(j.retenciones.profesional_inicio, 0)})`], [
  ['Base imponible', H.eur(f15.base, 2), H.eur(f7.base, 2)],
  [`IVA, el impuesto sobre el valor añadido (${H.pct(j.iva.general, 0)})`, H.eur(f15.iva, 2), H.eur(f7.iva, 2)],
  ['Retención de IRPF', H.eur(-f15.retencion, 2), H.eur(-f7.retencion, 2)],
  ['Total que cobras', H.eur(f15.total, 2), H.eur(f7.total, 2)],
], `Factura de ${H.eur(BASE_FACT)} a una empresa`, ['l', 'r', 'r'])}
<p>El tipo reducido del ${H.pct(j.retenciones.profesional_inicio, 0)} se aplica el año de inicio y los dos siguientes, siempre que no hayas ejercido una actividad profesional en el año anterior al inicio (art. 101.5 de la ${H.src('lirpf', 'Ley del IRPF')} y art. 95.1 del ${H.src('rirpf', 'Reglamento')}). Tienes que comunicárselo por escrito al cliente; si no lo haces, te retendrá el general. El cliente ingresa esa retención en su modelo 111 y en enero te la declara en su resumen anual, el 190. Para ver el efecto en tu caso, usa la calculadora de arriba.</p>
<h2>Estimación directa normal, simplificada o módulos</h2>
<p>El método con el que calculas tu rendimiento neto lo eliges, dentro de los límites legales, en tu ${H.a('modelo-036', 'declaración censal')}:</p>
${H.table(['Método', 'Para quién', 'Cómo se calcula', 'Pago fraccionado'], [
  ['Estimación directa simplificada', `Facturación del año anterior hasta ${H.eur(j.eds.limite_cifra)}, sin renuncia`, `Ingresos menos gastos, más un ${H.pct(j.eds.dificil_justificacion, 0)} de gastos de difícil justificación`, 'Modelo 130'],
  ['Estimación directa normal', 'Por encima de ese límite, o por renuncia a la simplificada', 'Ingresos menos gastos justificados, con amortizaciones y provisiones completas', 'Modelo 130'],
  ['Estimación objetiva (módulos)', `Actividades de la orden anual, hasta ${H.eur(j.irpf131.limite_rendimientos)} de rendimientos íntegros`, 'Signos o módulos: personal, superficie, potencia…', 'Modelo 131'],
], 'Métodos de estimación del rendimiento en 2026', ['l', 'l', 'l', 'l'])}
<p>La mayoría de profesionales y pequeños negocios están en simplificada. Para 2026, el ${H.src('rdl43', 'RDL 43/2026')} sube los gastos de difícil justificación al ${H.pct(j.eds.dificil_t4, 0)}, con un tope de ${H.eur(j.eds.dificil_tope_t4)}, y lo aplica en el pago del cuarto trimestre; lo detallamos en la página del modelo 130. La estimación directa normal exige llevar contabilidad ajustada al Código de Comercio si la actividad es mercantil.</p>
<h2>Gastos deducibles más habituales</h2>
<p>Un gasto se deduce si está vinculado a la actividad, justificado con factura a tu nombre y anotado en tus libros registro. Los más comunes:</p>
<ul>
<li><strong>Cuota de autónomos.</strong> Lo que pagas cada mes al RETA es gasto deducible íntegro.</li>
<li><strong>Suministros de tu vivienda.</strong> Si trabajas desde casa y has declarado afecta una parte de la vivienda, puedes deducir el ${H.pct(SUMINISTROS, 0)} de la parte proporcional de agua, luz, gas, teléfono e internet que corresponde a los metros afectos (art. 30.2.5ª.b de la Ley del IRPF). La parte afecta de IBI, comunidad y amortización se deduce en proporción a esos metros.</li>
<li><strong>Dietas.</strong> Tus gastos de manutención en restaurantes y hoteles, en días de trabajo y fuera del municipio donde trabajas, se deducen con los límites diarios que fija el reglamento para las dietas de los trabajadores, siempre que los pagues por medios electrónicos (art. 30.2.5ª.c).</li>
<li><strong>Seguro de salud.</strong> Las primas de tu seguro de enfermedad, y las de tu cónyuge e hijos menores de veinticinco años que convivan contigo, con un límite anual por persona (art. 30.2.5ª.a).</li>
<li><strong>Amortizaciones.</strong> Los ordenadores, el mobiliario o la maquinaria se deducen poco a poco, según las tablas de amortización.</li>
<li><strong>Servicios exteriores.</strong> Gestoría, software, formación, publicidad, comisiones bancarias de la cuenta de la actividad.</li>
</ul>
<p>El vehículo es el gasto más discutido: en el IRPF solo se admite si su uso es exclusivo para la actividad, salvo excepciones como el transporte o los representantes comerciales. El IVA tiene reglas distintas; las explicamos en la guía de ${H.a('iva-autonomos', 'IVA de autónomos')}.</p>
<h2>Un año completo: lo que adelantas y lo que liquidas</h2>
<p>Una traductora en estimación directa simplificada factura en 2026 ${H.eur(ING_EMPRESAS)} a empresas, con retención del ${H.pct(j.retenciones.profesional, 0)}, y ${H.eur(ING_PARTICULARES)} a particulares. Sus gastos son ${H.eur(GASTOS)}. Solo el ${H.pct(y.pctRet, 0)} de sus ingresos lleva retención, menos del ${H.pct(j.irpf130.exencion_retencion, 0)}: ${y.exento ? 'no presenta' : 'tiene que presentar'} el modelo 130.</p>
${H.table(['Concepto', 'Importe del año'], [
  ['Rendimiento neto, con gastos de difícil justificación', H.eur(y.r.c03, 2)],
  [`Retenciones de sus clientes (${H.pct(j.retenciones.profesional, 0)} de ${H.eur(ING_EMPRESAS)})`, H.eur(y.ret, 2)],
  ['Pagos fraccionados del 130, si ningún trimestre sale negativo', H.eur(y.r.c07, 2)],
  ['Total adelantado en el año', H.eur(y.ret + y.r.c07, 2)],
], 'Ejemplo 2026 (cálculo del motor de esta web)', ['l', 'r'])}
<p>Entre retenciones y pagos fraccionados ha adelantado el ${H.pct(j.irpf130.tipo, 0)} de su rendimiento neto. En la renta, ese rendimiento se suma a sus otros ingresos y tributa según la escala del impuesto: una parte estatal y otra autonómica, que cada comunidad fija, con tipos que suben por tramos. Se aplican su mínimo personal y familiar y sus deducciones. Si el impuesto final es menor que lo adelantado, Hacienda le devuelve la diferencia; si es mayor, la paga. Con rendimientos medios y altos, lo habitual es que salga a pagar.</p>
<h2>La declaración de la renta del autónomo</h2>
<p>La renta (modelo 100) se presenta en primavera, sobre el año anterior. El art. 96 de la Ley del IRPF obliga a declarar a quien haya estado de alta en el RETA en cualquier momento del año, aunque solo fuera un mes y aunque sus ingresos no lleguen a los límites generales. En la declaración trasladas el rendimiento de tu actividad, que ya conoces por tus libros, y el programa resta automáticamente los pagos fraccionados y las retenciones que constan en los datos fiscales; revísalos con tus propios registros.</p>
<p>Si tus pagos fraccionados superaron lo que debías, la devolución llega con la renta. Si te dieron de baja a mitad de año, la renta del año siguiente sigue siendo obligatoria: lo contamos en ${H.a('baja-autonomo', 'darse de baja como autónomo')}.</p>
<h2>Lo que cambia en 2027</h2>
<p>El RDL 43/2026 prevé para 2027 un pago fraccionado del ${H.pct(H.M.J(2027).irpf130.tipo_reducido ?? 0, 0)} si la cifra de negocios de tu última renta presentada (la de 2025) fue inferior a ${H.eur(H.M.J(2027).irpf130.tipo_reducido_cifra ?? 0)}, y una dispensa de pagos fraccionados para quien facture menos de ${H.eur(H.M.J(2027).irpf130.exencion_cifra ?? 0)} y tuviera una renta negativa al menos igual a lo adelantado. La ${H.src('convalida43', 'Diputación Permanente del Congreso convalidó el decreto-ley')} el 22 de diciembre de 2026. Los tipos de retención de 2027 no cambian.</p>`;
    },
    faqs: (H) => {
      const j = H.M.J(2026);
      return [
        { q: '¿El IRPF de autónomos se paga aunque gane poco?', a: 'Adelantas impuesto en proporción a lo que ganas, así que con rendimientos bajos los pagos son pequeños o nulos, y además existe la minoración del 130. Pero la declaración de la renta es obligatoria para todo autónomo que haya estado de alta en el RETA durante el año, aunque el resultado final sea cero o a devolver.' },
        { q: '¿El IRPF de autónomos con retención del 7 % hay que pedirlo?', a: `Sí. El tipo del ${H.pct(j.retenciones.profesional_inicio, 0)} no se aplica solo: tienes que comunicar por escrito al cliente que estás en el año de inicio o en uno de los dos siguientes y que no ejerciste actividad profesional el año anterior. Si no lo comunicas, el cliente aplica el ${H.pct(j.retenciones.profesional, 0)} y la diferencia la recuperas en la renta.` },
        { q: '¿En el IRPF de autónomos, la retención es un coste?', a: 'No. La retención es impuesto pagado por adelantado a tu nombre. Cobras menos en la factura, pero el cliente ingresa esa cantidad en Hacienda y tú la restas en el modelo 130 y en la renta. Si al final has adelantado más de lo que debes, te lo devuelven en la declaración anual.' },
        { q: '¿El IRPF de autónomos permite deducir la cuota de autónomos?', a: 'Sí, entera. La cuota mensual que pagas a la Seguridad Social como autónomo es un gasto deducible de la actividad. La incluyes en los gastos del modelo 130 cada trimestre y en el rendimiento de la renta. Si no la incluyes durante el año, adelantas más impuesto, pero puedes recuperarlo en la declaración anual.' },
        { q: '¿El IRPF de autónomos se declara si también cobro una nómina?', a: 'Sí. En la renta sumas el sueldo y el rendimiento de la actividad, que tributan juntos en la base general. La empresa ya te retiene por la nómina, pero esa retención no tiene en cuenta lo que ganas como autónomo. Por eso, con dos fuentes de ingresos, la renta suele salir a pagar. Los pagos fraccionados de tu actividad siguen siendo obligatorios.' },
        { q: '¿El IRPF de autónomos permite deducir el coche?', a: 'Solo en casos concretos. En el IRPF, un vehículo turismo se considera afecto si lo usas exclusivamente para la actividad, lo que es difícil de demostrar si también lo usas para lo personal. Hay excepciones, como el transporte de viajeros o los representantes comerciales. En el IVA, en cambio, se presume una deducción parcial del vehículo.' },
      ];
    },
  },
  en: {
    slug: 'income-tax-self-employed-spain',
    nav: 'Income tax for autónomos',
    card: 'Withholding, quarterly prepayments and the annual return: how autónomos pay IRPF.',
    title: 'IRPF for autónomos 2026: withholding, prepayments, returns',
    description: 'Income tax (IRPF) for autónomos in 2026: 15% or 7% withholding, modelo 130 or 131, deductible expenses, direct or módulos method, the mandatory annual return.',
    h1: 'IRPF for autónomos: how and when you pay income tax',
    intro: 'As an autónomo (self-employed) you have no payslip with monthly tax taken off. You pay IRPF, Spanish income tax, in three ways: withholding by your clients, quarterly prepayments, and the annual return the following year. This guide puts them in order.',
    resume: (H) => {
      const j = H.M.J(2026), f = fact(H, 5);
      return `<p>An autónomo pays income tax (IRPF) in three stages. During the year, if you are a professional billing businesses or other autónomos, they withhold ${H.pct(j.retenciones.profesional, 0)} of each invoice's base amount (${H.pct(j.retenciones.profesional_inicio, 0)} in your first year and the two after): on a ${H.eur(BASE_FACT)} invoice they keep back ${H.eur(f.retencion)} and pay it to the tax agency for you. On top of that, every quarter you prepay tax with modelo 130, which is ${H.pct(j.irpf130.tipo, 0)} of your year-to-date net income minus what you already paid, or with modelo 131 if you are on módulos. If at least ${H.pct(j.irpf130.exencion_retencion, 0)} of your income has tax withheld, you do not file the 130. In spring the following year you file the annual return (la renta): you add up all your income, apply the progressive tax scale and subtract withholding and prepayments. The result is a payment or a refund. Every autónomo who was registered with RETA, the self-employed social security scheme, at any point in the year must file it, however little they earned (art. 96 of the Income Tax Act).</p>`;
    },
    body: (H) => {
      const j = H.M.J(2026), f15 = fact(H, 5), f7 = fact(H, 0), y = anio(H);
      return `<h2>The three ways you pay income tax</h2>
${H.table(['Route', 'Who pays it in', 'When', 'Form'], [
  ['Withholding on your invoices', 'Your client (company or autónomo)', 'Each quarter, on their own return', 'Your client’s modelo 111'],
  ['Prepayments', 'You', 'Each quarter', `${H.a('modelo-130', '130')} or ${H.a('modelo-131', '131')}`],
  ['Annual return', 'You', 'Spring of the following year', 'Modelo 100 (la renta)'],
], 'How an autónomo’s income tax is spread over the year', ['l', 'l', 'l', 'l'])}
<p>Withholding and prepayments are advances. The real tax is worked out once a year, in the annual return, on all your income: your business, but also any salary, rent or interest. That is why what you prepay during the year almost never matches what you owe.</p>
<h2>Withholding on your invoices: ${H.pct(j.retenciones.profesional, 0)} or ${H.pct(j.retenciones.profesional_inicio, 0)}</h2>
<p>Only invoices for professional activities carry withholding (retención): those listed in the professionals' section of the IAE, the business activity tax register, such as lawyers, designers, translators or consultants, and only when the client is a business or another autónomo. Invoices to private individuals have none. Traders such as a shop or a garage have no withholding either, except some módulos activities that bear ${H.pct(j.retenciones.modulos, 0)}.</p>
${H.table(['Item', `Standard rate (${H.pct(j.retenciones.profesional, 0)})`, `New activity (${H.pct(j.retenciones.profesional_inicio, 0)})`], [
  ['Taxable base', H.eur(f15.base, 2), H.eur(f7.base, 2)],
  [`IVA, Spanish VAT (${H.pct(j.iva.general, 0)})`, H.eur(f15.iva, 2), H.eur(f7.iva, 2)],
  ['Income tax withheld', H.eur(-f15.retencion, 2), H.eur(-f7.retencion, 2)],
  ['Total you receive', H.eur(f15.total, 2), H.eur(f7.total, 2)],
], `A ${H.eur(BASE_FACT)} invoice to a company`, ['l', 'r', 'r'])}
<p>The reduced ${H.pct(j.retenciones.profesional_inicio, 0)} rate applies in your start year and the two after, provided you did not carry on a professional activity in the year before you started (art. 101.5 of the ${H.src('lirpf', 'Income Tax Act')} and art. 95.1 of the ${H.src('rirpf', 'Regulation')}). You must tell the client in writing; otherwise they apply the standard rate. The client pays the withholding in through their modelo 111 and reports it in January on their annual summary, modelo 190. Use the calculator above to see the effect in your case.</p>
<h2>Normal direct, simplified direct or módulos</h2>
<p>The method for working out your net income is chosen, within the legal limits, on your ${H.a('modelo-036', 'tax registration (modelo 036)')}:</p>
${H.table(['Method', 'For whom', 'How it works', 'Prepayment'], [
  ['Simplified direct assessment', `Previous year's turnover up to ${H.eur(j.eds.limite_cifra)}, no opt-out`, `Income minus expenses, plus ${H.pct(j.eds.dificil_justificacion, 0)} for hard-to-document expenses`, 'Modelo 130'],
  ['Normal direct assessment', 'Above that limit, or by opting out of the simplified one', 'Income minus documented expenses, with full depreciation and provisions', 'Modelo 130'],
  ['Objective assessment (módulos)', `Activities in the yearly order, up to ${H.eur(j.irpf131.limite_rendimientos)} of gross income`, 'Indicators: staff, floor area, power…', 'Modelo 131'],
], 'Income assessment methods in 2026', ['l', 'l', 'l', 'l'])}
<p>Most professionals and small businesses use the simplified regime. For 2026, ${H.src('rdl43', 'Royal Decree-law 43/2026')} raises the hard-to-document allowance to ${H.pct(j.eds.dificil_t4, 0)}, capped at ${H.eur(j.eds.dificil_tope_t4)}, applied in the fourth-quarter payment; the modelo 130 page has the details. Normal direct assessment requires full accounts under the Commercial Code if the activity is commercial.</p>
<h2>The most common deductible expenses</h2>
<p>An expense is deductible if it is linked to the activity, backed by an invoice in your name and entered in your record books. The usual ones:</p>
<ul>
<li><strong>Your autónomo fee.</strong> What you pay RETA each month is fully deductible.</li>
<li><strong>Home utilities.</strong> If you work from home and have declared part of it as used for the business, you can deduct ${H.pct(SUMINISTROS, 0)} of the share of water, electricity, gas, phone and internet that matches the square metres used (art. 30.2.5ª.b of the Income Tax Act). The business share of property tax (IBI), community fees and depreciation follows those square metres.</li>
<li><strong>Meals on work trips.</strong> Meals in restaurants and hotels on working days, outside the town where you work, are deductible within the daily limits the regulation sets for employee allowances, provided you pay electronically (art. 30.2.5ª.c).</li>
<li><strong>Health insurance.</strong> Premiums for your own health cover, and for your spouse and children under twenty-five living with you, up to a yearly limit per person (art. 30.2.5ª.a).</li>
<li><strong>Depreciation.</strong> Computers, furniture or machinery are deducted over several years, following the official tables.</li>
<li><strong>Outside services.</strong> Accountant (gestoría), software, training, advertising, bank charges on the business account.</li>
</ul>
<p>The car is the most disputed item: for income tax it only counts if used exclusively for the business, with exceptions such as transport or sales agents. VAT has its own rules, covered in the guide to ${H.a('iva-autonomos', 'VAT for autónomos')}.</p>
<h2>A full year: what you prepay and what you settle</h2>
<p>A translator in the simplified regime invoices ${H.eur(ING_EMPRESAS)} to companies in 2026, with ${H.pct(j.retenciones.profesional, 0)} withheld, and ${H.eur(ING_PARTICULARES)} to private clients. Her expenses are ${H.eur(GASTOS)}. Only ${H.pct(y.pctRet, 0)} of her income has tax withheld, below ${H.pct(j.irpf130.exencion_retencion, 0)}, so she ${y.exento ? 'does not file' : 'must file'} modelo 130.</p>
${H.table(['Item', 'Yearly amount'], [
  ['Net income, with the hard-to-document allowance', H.eur(y.r.c03, 2)],
  [`Client withholding (${H.pct(j.retenciones.profesional, 0)} of ${H.eur(ING_EMPRESAS)})`, H.eur(y.ret, 2)],
  ['Modelo 130 prepayments, if no quarter is negative', H.eur(y.r.c07, 2)],
  ['Total prepaid in the year', H.eur(y.ret + y.r.c07, 2)],
], 'Example for 2026 (worked out with this site’s engine)', ['l', 'r'])}
<p>Between withholding and prepayments she has advanced ${H.pct(j.irpf130.tipo, 0)} of her net income. In the annual return, that income is added to any other income and taxed on the IRPF scale: a state part and a regional part set by each autonomous community, with rates rising by bands. Her personal and family allowances and any credits apply. If the final tax is less than what she prepaid, the tax agency refunds the difference; if more, she pays it. On middle and higher incomes the return usually ends with something to pay.</p>
<h2>The autónomo’s annual return</h2>
<p>The annual return (modelo 100) is filed in spring for the previous year. Art. 96 of the Income Tax Act requires anyone registered with RETA at any point in the year to file, even for a single month and even if their income is below the general thresholds. You enter your business income from your record books, and the software subtracts the prepayments and withholding shown in your tax data; check them against your own records.</p>
<p>If your prepayments were more than you owed, the refund comes with the return. If you closed your activity mid-year, next year's return is still mandatory: see ${H.a('baja-autonomo', 'closing as an autónomo')}.</p>
<h2>What changes in 2027</h2>
<p>Royal Decree-law 43/2026 provides for a ${H.pct(H.M.J(2027).irpf130.tipo_reducido ?? 0, 0)} prepayment rate in 2027 if the turnover in your last filed return (2025) was under ${H.eur(H.M.J(2027).irpf130.tipo_reducido_cifra ?? 0)}, and a release from prepayments for anyone invoicing under ${H.eur(H.M.J(2027).irpf130.exencion_cifra ?? 0)} whose last return was negative by at least the amount prepaid. The Standing Committee of Congress (Diputación Permanente) ${H.src('convalida43', 'ratified the decree-law')} on 22 December 2026. Withholding rates for 2027 are unchanged.</p>`;
    },
    faqs: (H) => {
      const j = H.M.J(2026);
      return [
        { q: 'Do autónomos pay income tax even on low earnings?', a: 'You prepay in proportion to what you earn, so on low income the payments are small or nil, and modelo 130 also has a low-income reduction. But the annual return is mandatory for every autónomo registered with RETA during the year, even when the final result is zero or a refund.' },
        { q: 'Does the 7% income tax withholding for new autónomos need to be requested?', a: `Yes. The ${H.pct(j.retenciones.profesional_inicio, 0)} rate is not automatic: you must tell the client in writing that you are in your start year or one of the two after, and that you did not carry on a professional activity the year before. Without that notice, the client applies ${H.pct(j.retenciones.profesional, 0)} and you recover the difference in the annual return.` },
        { q: 'Is income tax withholding a cost for an autónomo?', a: 'No. Withholding is tax paid in advance in your name. You receive less on the invoice, but the client pays that amount to the tax agency and you subtract it on modelo 130 and in the annual return. If you end up prepaying more than you owe, it is refunded through the annual return.' },
        { q: 'Can an autónomo deduct the social security fee from income tax?', a: 'Yes, in full. The monthly fee you pay to social security as an autónomo is a deductible business expense. You include it in your modelo 130 expenses every quarter and in the business income on your return. If you leave it out during the year, you prepay more tax, but you can recover it in the annual return.' },
        { q: 'Does an autónomo with a salary file income tax differently?', a: 'You file one return that adds the salary and your business income, which are taxed together in the general base. Your employer withholds tax on the salary, but that withholding ignores what you earn as an autónomo. So with two sources of income the return often ends with something to pay. Business prepayments remain mandatory.' },
        { q: 'Can an autónomo deduct a car for income tax?', a: 'Only in specific cases. For income tax, a passenger car counts as a business asset only if it is used exclusively for the activity, which is hard to prove if you also use it privately. There are exceptions, such as passenger transport or sales agents. For VAT, by contrast, a partial deduction for the vehicle is presumed.' },
      ];
    },
  },
});
