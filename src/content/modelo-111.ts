import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

// Trimestre de ejemplo (hipótesis del ejemplo, no valores legales).
const ABOGADO = 2_400; // factura de un abogado autónomo con más de tres años de actividad, base sin IVA
const DISENO = 1_200; // factura de un profesional en su segundo año de actividad, base sin IVA
const NOMINA_BRUTA = 5_700; // salario bruto del trimestre de un empleado
const NOMINA_RET = 3.42e2; // IRPF retenido en esas nóminas según el cálculo del art. 82 RIRPF
const CIFRA_SL = 80_000; // cifra de negocios del último ejercicio de una SL de ejemplo

const ej = (H: Helpers) => {
  const r = H.M.J(2026).retenciones;
  const a = H.M.modelo111({ profesionalesBase: ABOGADO, profesionalesTipo: H.M.tipoProfesional(5), profesionalesPerceptores: 1, nominasRetenido: NOMINA_RET, nominasPerceptores: 1 });
  const d = H.M.modelo111({ profesionalesBase: DISENO, profesionalesTipo: H.M.tipoProfesional(1), profesionalesPerceptores: 1 });
  const iva = H.M.J(2026).iva.general;
  return {
    r, a, d, iva,
    c08: ABOGADO + DISENO,
    c09: a.actividades + d.actividades,
    c28: a.total + d.actividades,
    totalFactura: ABOGADO * (1 + iva) - a.actividades,
    adm: H.M.tipoAdministrador(CIFRA_SL),
    p303: H.M.plazo('303', 4, 2026),
    p: [1, 2, 3, 4].map((t) => H.M.plazo('111', t as 1 | 2 | 3 | 4, 2026)),
  };
};

export default defineGuide({
  id: 'modelo-111',
  group: 'retenciones',
  order: 10,
  mini: 'm111',
  tool: 'mini',
  related: ['modelo-190', 'modelo-115', 'irpf-autonomos', 'home'],
  sources: ['rirpf', 'lirpf', 'aeat111', 'aeatCal', 'ley39'],
  es: {
    slug: 'modelo-111',
    nav: 'Modelo 111 (si pagas a profesionales)',
    card: 'Retenciones de profesionales y nóminas: cuánto ingresas y cuándo.',
    title: 'Modelo 111 2026: retenciones, casillas y plazos del autónomo',
    description: 'Modelo 111 en 2026: cuándo retienes como autónomo a profesionales, empleados o administradores, tipos del 15 y 7 %, casillas 01 a 09 y 28 a 30, y plazos.',
    h1: 'Modelo 111: las retenciones que practicas como autónomo',
    intro: 'El modelo 111 es la declaración trimestral con la que ingresas en Hacienda el IRPF que has descontado al pagar a profesionales y a empleados. Lo presentas si eres tú quien paga a profesionales (también tu gestoría, si es una persona física) o a empleados; si son tus clientes quienes te retienen a ti, no presentas el 111. Calcula abajo el importe de tu trimestre.',
    resume: (H) => {
      const { r, p, p303 } = ej(H);
      return `<p>El modelo 111 lo presenta el autónomo que, en el ejercicio de su actividad, paga rentas sujetas a retención del IRPF, el impuesto sobre la renta: nóminas de empleados, facturas de profesionales personas físicas (abogados, asesores, arquitectos, traductores…) o retribuciones de cursos y conferencias. Al pagar, descuentas la retención y la ingresas tú en la Agencia Tributaria (AEAT). El tipo general sobre una factura profesional es el ${H.pct(r.profesional, 0)}; baja al ${H.pct(r.profesional_inicio, 0)} si el profesional está en su año de inicio o en los dos siguientes y te lo comunica por escrito. En las nóminas, el tipo sale del cálculo personal de cada empleado. Se presenta en los veinte primeros días del mes siguiente a cada trimestre; el del cuarto trimestre de 2026 vence el ${H.date(p[3].fin)}, antes que el 303 (${H.date(p303.fin)}). Si en un trimestre no pagas ninguna renta sometida a retención, no presentas el 111. Lo que ingresas a lo largo del año se resume en enero en el ${H.a('modelo-190', 'modelo 190')}.</p>`;
    },
    body: (H) => {
      const { r, a, d, iva, c08, c09, c28, totalFactura, adm, p, p303 } = ej(H);
      return `<h2>Cuándo te toca retener como autónomo</h2>
<p>La obligación nace del ${H.src('rirpf', 'art. 76 del Reglamento del IRPF')}: retienen las personas físicas que ejercen actividades económicas cuando pagan rentas en el ejercicio de esa actividad. Lo que pagas como particular (la reforma de tu casa, tu abogado en un divorcio) no lleva retención. Los tres casos habituales de un autónomo son estos:</p>
<ul>
<li><strong>Profesionales personas físicas.</strong> La factura de un abogado, un asesor fiscal, un arquitecto o un traductor dado de alta en una actividad profesional lleva retención sobre la base, sin el IVA (impuesto sobre el valor añadido), si tú eres empresario o profesional. Si quien factura es una sociedad (una SL, sociedad de responsabilidad limitada), no hay retención: la sociedad tributa por el Impuesto sobre Sociedades.</li>
<li><strong>Empleados.</strong> Cada nómina lleva una retención que calculas con el procedimiento de los arts. 82 a 89 del Reglamento: depende del salario anual, de la situación familiar y del contrato. Puede salir al ${H.pct(0, 0)}, y aun así el empleado cuenta en el 111.</li>
<li><strong>Cursos y conferencias.</strong> Si pagas a alguien por dar un curso o una conferencia sin que sea su actividad habitual, retienes el ${H.pct(r.cursos, 0)}.</li>
</ul>
<p>Las facturas de un empresario (un fontanero, una tienda) no llevan retención, salvo casos concretos como ciertas actividades en módulos con el ${H.pct(r.modulos, 0)}. Pero un empresario sí retiene cuando paga a un profesional: si eres carpintero y tu gestoría es una persona física, le retienes y presentas el 111; si es una sociedad (SL), no. Si pagas a un profesional que no reside en España, no es el 111: esa retención va por el Impuesto sobre la Renta de No Residentes, en otro modelo.</p>
<h2>Tipos de retención en 2026</h2>
${H.table(['Quién cobra', 'Tipo', 'Dónde va en el 111'], [
  ['Profesional, caso general', H.pct(r.profesional, 0), 'Casillas 07 a 09'],
  ['Profesional en su año de inicio y los dos siguientes', H.pct(r.profesional_inicio, 0), 'Casillas 07 a 09'],
  ['Empleado', 'Según su cálculo personal', 'Casillas 01 a 03'],
  ['Administrador de una sociedad, caso general', H.pct(r.administrador, 0), 'Casillas 01 a 03'],
  [`Administrador de una sociedad con cifra de negocios inferior a ${H.eur(r.administrador_pyme_cifra)}`, H.pct(r.administrador_pyme, 0), 'Casillas 01 a 03'],
  ['Cursos, conferencias, seminarios', H.pct(r.cursos, 0), 'Casillas 01 a 03'],
], 'Tipos de los arts. 80, 95 y 101 del Reglamento del IRPF', ['l', 'r', 'l'])}
<p>El tipo reducido del profesional exige que no haya ejercido ninguna actividad profesional en el año anterior al inicio y que te lo comunique por escrito; guarda esa comunicación firmada, porque la AEAT puede pedírtela. Sin ella, aplicas el ${H.pct(r.profesional, 0)}.</p>
<p>El caso del administrador aparece cuando el autónomo es también socio de una SL que le paga por administrarla: quien retiene y presenta el 111 es la sociedad, no tú. Con una cifra de negocios del último ejercicio de ${H.eur(CIFRA_SL)}, la SL retiene el ${H.pct(adm, 0)}. Estas retribuciones son rendimientos del trabajo para el IRPF y van en las casillas de trabajo.</p>
<h2>Ejemplo de trimestre, casilla a casilla</h2>
<p>En el primer trimestre de 2026 pagas una factura de ${H.eur(ABOGADO)} a un abogado veterano, otra de ${H.eur(DISENO)} a un traductor en su segundo año y la nómina de un empleado: ${H.eur(NOMINA_BRUTA)} brutos con ${H.eur(NOMINA_RET)} retenidos.</p>
${H.table(['Casilla', 'Contenido', 'Importe'], [
  ['01', 'Rendimientos del trabajo dinerarios: número de perceptores', '1'],
  ['02', 'Importe de las percepciones', H.eur(NOMINA_BRUTA, 2)],
  ['03', 'Importe de las retenciones', H.eur(a.trabajo, 2)],
  ['07', 'Actividades económicas dinerarias: número de perceptores', '2'],
  ['08', 'Importe de las percepciones (base sin IVA)', H.eur(c08, 2)],
  ['09', `Retenciones (${H.eur(a.actividades, 2)} + ${H.eur(d.actividades, 2)})`, H.eur(c09, 2)],
  ['28', 'Suma de retenciones', H.eur(c28, 2)],
  ['29', 'A deducir (solo en una complementaria)', H.eur(0, 2)],
  ['30', 'Resultado a ingresar', H.eur(c28, 2)],
], 'Modelo 111 del 1T 2026 del ejemplo', ['l', 'l', 'r'])}
<p>La factura del abogado se lee así: base ${H.eur(ABOGADO, 2)}, más IVA del ${H.pct(iva, 0)}, menos la retención de ${H.eur(a.actividades, 2)}. Le transfieres ${H.eur(totalFactura, 2)}. La retención no es un gasto adicional: forma parte del precio y la ingresas tú en su nombre. En tu contabilidad, el gasto deducible es la base completa. El abogado, por su parte, resta esa retención en su ${H.a('irpf-autonomos', 'IRPF')}.</p>
<p>La obligación de retener nace cuando pagas o abonas la renta (art. 78.1 del Reglamento): una factura de diciembre que pagas en enero va al 111 del primer trimestre del año siguiente, no al del trimestre de su fecha de emisión.</p>
<h2>Plazos del modelo 111 en 2026</h2>
${H.table(['Trimestre', 'Plazo', 'Domiciliación hasta'], [
  ['1T', H.date(p[0].fin), p[0].domiciliacion ? H.date(p[0].domiciliacion) : '-'],
  ['2T', H.date(p[1].fin), p[1].domiciliacion ? H.date(p[1].domiciliacion) : '-'],
  ['3T', H.date(p[2].fin), p[2].domiciliacion ? H.date(p[2].domiciliacion) : '-'],
  ['4T', H.date(p[3].fin), H.date(p[3].domiciliacion!)],
], 'Plazos del art. 108 del Reglamento del IRPF', ['l', 'r', 'r'])}
<p>El cuarto trimestre se presenta en los veinte primeros días de enero, diez días antes de que acabe el plazo del 303 y del 130 (en 2027, el ${H.date(p303.fin)} por caer en fin de semana el último día). Si el último día cae en sábado, domingo o festivo nacional, pasa al siguiente día hábil (${H.src('ley39', 'art. 30.5 de la Ley 39/2015')}). La fecha de domiciliación del cuarto trimestre es la del ${H.src('aeatCal', 'calendario del contribuyente de 2027')}.</p>
<h2>Trimestres sin retenciones y resumen anual</h2>
<p>Sin rentas sometidas a retención en el trimestre, no presentas el 111: el art. 108.1 del Reglamento no exige declaraciones negativas. Si pagaste nóminas con retención al ${H.pct(0, 0)}, esas rentas sí están sometidas a retención: declaras al perceptor y el importe con retención cero. Cada perceptor del año aparece luego con su NIF (número de identificación fiscal) en el ${H.a('modelo-190', 'modelo 190')}, cuyo total debe coincidir con la suma de tus 111. Para el alquiler de un local, la retención va en otro modelo: el ${H.a('modelo-115', 'modelo 115')}. Detalle oficial: ${H.src('aeat111', 'instrucciones del modelo 111')}.</p>`;
    },
    faqs: (H) => {
      const { r, p, p303 } = ej(H);
      return [
        { q: '¿El modelo 111 se presenta si en el trimestre no pagué a ningún profesional?', a: 'No, si tampoco pagaste nóminas ni otras rentas con retención. El Reglamento del IRPF no exige la declaración negativa del 111. En cuanto vuelvas a pagar una factura con retención, presentas el 111 de ese trimestre. Lo que sí debes vigilar es el resumen anual: el 190 solo recoge los trimestres en que hubo rentas sometidas a retención.' },
        { q: '¿Con el modelo 111 retengo también a una gestoría que es una sociedad?', a: 'No. La retención sobre actividades profesionales solo se aplica cuando quien factura es una persona física (o una comunidad de bienes) que tributa por el IRPF. Si tu gestoría, tu agencia o tu despacho facturan como sociedad limitada, su factura no lleva retención y no entra en el 111. Fíjate en el NIF del emisor: si empieza por B, es una SL.' },
        { q: `¿En el modelo 111 aplico el ${H.pct(r.profesional_inicio, 0)} a cualquier profesional nuevo?`, a: `Solo si te comunica por escrito que está en su año de inicio o en uno de los dos siguientes y que no ejerció actividad profesional en el año anterior al inicio. Guarda esa comunicación firmada. Sin ella, retienes el ${H.pct(r.profesional, 0)}. Si aplicas el tipo reducido sin justificante, la AEAT puede exigirte la diferencia con recargo e intereses.` },
        { q: '¿Qué pasa con el modelo 111 si olvidé retener a un profesional?', a: 'Sigues obligado a ingresar la retención que debiste practicar: la AEAT te la puede reclamar con recargo o sanción. El profesional, a su vez, puede deducir en su renta la retención que debió soportar (art. 99.5 de la Ley del IRPF). Lo práctico es presentar una complementaria del trimestre y pedirle al profesional que rectifique su factura.' },
        { q: '¿El modelo 111 del cuarto trimestre vence el mismo día que el 303?', a: `No. El 111 del cuarto trimestre se presenta en los veinte primeros días de enero, mientras que el 303 y el 130 tienen hasta final de mes. Para el 4T de 2026, el 111 vence el ${H.date(p[3].fin)} y el 303 el ${H.date(p303.fin)}. Es un error frecuente dejarlo todo para final de mes. Si el último día cae en fin de semana o festivo nacional, pasa al siguiente día hábil.` },
      ];
    },
  },
  en: {
    slug: 'modelo-111-withholding-return',
    nav: 'Modelo 111 (if you pay professionals)',
    card: 'Withholding on professionals and payslips: how much and when.',
    title: 'Modelo 111 2026: withholding return, boxes and deadlines',
    description: 'Modelo 111 in 2026: when a Spanish autónomo withholds on professionals, staff or directors, the 15% and 7% rates, boxes 01 to 09 and 28 to 30, and deadlines.',
    h1: 'Modelo 111: the withholding you deduct as an autónomo',
    intro: 'Modelo 111 is the quarterly return through which you pay over to the Spanish tax agency the income tax you deducted when paying professionals and employees. You file it if you are the one paying professionals (including your accountant, if an individual) or employees; if your clients withhold from you, you do not file a 111. Work out your quarter below.',
    resume: (H) => {
      const { r, p, p303 } = ej(H);
      return `<p>Modelo 111 is filed by an autónomo (self-employed person in Spain) who, in the course of the business, pays income subject to withholding of IRPF, Spanish personal income tax: employees' wages, invoices from self-employed professionals (lawyers, tax advisers, architects, translators) or fees for courses and talks. When you pay, you deduct the withholding (retención) and pay it yourself to the tax agency, the AEAT (Agencia Tributaria). The standard rate on a professional's invoice is ${H.pct(r.profesional, 0)}; it falls to ${H.pct(r.profesional_inicio, 0)} if the professional is in their first year of activity or the two following and tells you so in writing. On payslips, the rate comes from each employee's own calculation. You file within the first twenty days of the month after each quarter; the 2026 Q4 return is due on ${H.date(p[3].fin)}, earlier than the VAT return (${H.date(p303.fin)}). If you paid nothing subject to withholding in a quarter, you file no 111. What you pay in during the year is summarised in January in ${H.a('modelo-190', 'modelo 190')}.</p>`;
    },
    body: (H) => {
      const { r, a, d, iva, c08, c09, c28, totalFactura, adm, p, p303 } = ej(H);
      return `<h2>When you have to withhold as an autónomo</h2>
<p>The duty comes from ${H.src('rirpf', 'article 76 of the Income Tax Regulation')}: individuals carrying on a business withhold when they pay income in the course of that business. What you pay as a private person (your home renovation, your divorce lawyer) carries no withholding. The three usual cases for an autónomo:</p>
<ul>
<li><strong>Self-employed professionals.</strong> An invoice from a lawyer, a tax adviser, an architect or a translator registered in a professional activity carries withholding if you are in business. If the invoice comes from a company (an SL, the Spanish limited company), there is none: the company pays corporate tax.</li>
<li><strong>Employees.</strong> Each payslip carries withholding worked out under articles 82 to 89 of the Regulation, based on annual salary, family situation and contract. It can come out at ${H.pct(0, 0)}, and the employee still counts in the 111.</li>
<li><strong>Courses and talks.</strong> If you pay someone to give a course or a talk outside their usual business, you withhold ${H.pct(r.cursos, 0)}.</li>
</ul>
<p>Invoices from a trader (a plumber, a shop) carry no withholding, apart from specific cases such as some activities under the módulos flat-rate scheme at ${H.pct(r.modulos, 0)}. But a trader does withhold when paying a professional: if you are a carpenter and your accountant is an individual, you withhold and file the 111; if the accountant is a company (SL), you do not. Paying a professional who is not resident in Spain is not a 111 matter: that withholding falls under non-resident income tax, on another form.</p>
<h2>Withholding rates in 2026</h2>
${H.table(['Who is paid', 'Rate', 'Where it goes in the 111'], [
  ['Professional, general case', H.pct(r.profesional, 0), 'Boxes 07 to 09'],
  ['Professional in their first year and the two following', H.pct(r.profesional_inicio, 0), 'Boxes 07 to 09'],
  ['Employee', 'Own calculation', 'Boxes 01 to 03'],
  ['Company director, general case', H.pct(r.administrador, 0), 'Boxes 01 to 03'],
  [`Director of a company with turnover below ${H.eur(r.administrador_pyme_cifra)}`, H.pct(r.administrador_pyme, 0), 'Boxes 01 to 03'],
  ['Courses, talks, seminars', H.pct(r.cursos, 0), 'Boxes 01 to 03'],
], 'Rates from the Income Tax Regulation (arts. 80, 95 and 101)', ['l', 'r', 'l'])}
<p>The reduced rate for a professional requires that they carried on no professional activity in the year before starting and that they inform you in writing. Keep that signed notice: the AEAT can ask for it. Without it, you apply ${H.pct(r.profesional, 0)}.</p>
<p>The director case arises when the autónomo is also a shareholder of an SL that pays them for running it: the company withholds and files the 111, not you. With last year's turnover of ${H.eur(CIFRA_SL)}, the SL withholds ${H.pct(adm, 0)}. For income tax these fees count as employment income and go in the employment boxes.</p>
<h2>Example quarter, box by box</h2>
<p>In Q1 2026 you pay an invoice of ${H.eur(ABOGADO)} to an experienced lawyer, one of ${H.eur(DISENO)} to a translator in their second year, and one employee: ${H.eur(NOMINA_BRUTA)} gross with ${H.eur(NOMINA_RET)} withheld.</p>
${H.table(['Box (casilla)', 'Content', 'Amount'], [
  ['01', 'Employment income in cash: number of payees', '1'],
  ['02', 'Amount paid', H.eur(NOMINA_BRUTA, 2)],
  ['03', 'Withholding', H.eur(a.trabajo, 2)],
  ['07', 'Business and professional income in cash: number of payees', '2'],
  ['08', 'Amount paid (base excluding VAT)', H.eur(c08, 2)],
  ['09', `Withholding (${H.eur(a.actividades, 2)} + ${H.eur(d.actividades, 2)})`, H.eur(c09, 2)],
  ['28', 'Total withholding', H.eur(c28, 2)],
  ['29', 'To deduct (supplementary return only)', H.eur(0, 2)],
  ['30', 'Amount to pay', H.eur(c28, 2)],
], 'Example modelo 111 for Q1 2026', ['l', 'l', 'r'])}
<p>The lawyer's invoice reads: base ${H.eur(ABOGADO, 2)}, plus VAT (IVA) at ${H.pct(iva, 0)}, minus withholding of ${H.eur(a.actividades, 2)}. You transfer ${H.eur(totalFactura, 2)}. Withholding is not an extra cost: it is part of the price, paid in on the lawyer's behalf. In your books the deductible expense is the full base. The lawyer subtracts that withholding in their own ${H.a('irpf-autonomos', 'income tax')}.</p>
<p>The duty to withhold arises when you pay or credit the income (article 78.1 of the Regulation): a December invoice you pay in January goes on the Q1 111 of the next year, not on the return for the quarter of its issue date.</p>
<h2>Modelo 111 deadlines in 2026</h2>
${H.table(['Quarter', 'Deadline', 'Direct debit until'], [
  ['Q1', H.date(p[0].fin), p[0].domiciliacion ? H.date(p[0].domiciliacion) : '-'],
  ['Q2', H.date(p[1].fin), p[1].domiciliacion ? H.date(p[1].domiciliacion) : '-'],
  ['Q3', H.date(p[2].fin), p[2].domiciliacion ? H.date(p[2].domiciliacion) : '-'],
  ['Q4', H.date(p[3].fin), H.date(p[3].domiciliacion!)],
], 'Deadlines under article 108 of the Income Tax Regulation', ['l', 'r', 'r'])}
<p>Q4 is filed within the first twenty days of January, ten days before the window closes for the VAT return (modelo 303) and the income tax prepayment (modelo 130), which in 2027 run to ${H.date(p303.fin)} because the last day falls on a weekend. If the last day is a Saturday, Sunday or national holiday, it moves to the next working day (${H.src('ley39', 'article 30.5 of Act 39/2015')}). The Q4 direct debit date is the one in the ${H.src('aeatCal', '2027 taxpayer calendar')}.</p>
<h2>Quarters without withholding and the annual summary</h2>
<p>With no income subject to withholding in the quarter, you file no 111: article 108.1 of the Regulation does not require nil returns. If you paid wages with withholding at ${H.pct(0, 0)}, that income is still subject to withholding: you report the payee and the amount with zero withheld. Each payee of the year then appears with their NIF (Spanish tax ID) in ${H.a('modelo-190', 'modelo 190')}, whose total must match the sum of your 111s. Withholding on the rent of business premises goes on a different form, ${H.a('modelo-115', 'modelo 115')}. Official detail: ${H.src('aeat111', 'modelo 111 instructions')}.</p>`;
    },
    faqs: (H) => {
      const { r, p, p303 } = ej(H);
      return [
        { q: 'Do I file modelo 111 for a quarter in which I paid no professional?', a: 'No, provided you also paid no wages or other income subject to withholding. The Income Tax Regulation does not require a nil 111. As soon as you pay an invoice with withholding again, you file the 111 for that quarter. Keep an eye on the annual summary, the 190, which only covers quarters in which withholding applied.' },
        { q: 'Does modelo 111 cover an accountancy firm that is a company?', a: 'No. Withholding on professional income only applies when the invoice comes from an individual (or a joint ownership, comunidad de bienes) taxed under IRPF. If your accountant, agency or law firm invoices as a limited company, the invoice carries no withholding and stays out of the 111. Check the issuer’s tax ID: one starting with B is an SL.' },
        { q: `In modelo 111, do I apply ${H.pct(r.profesional_inicio, 0)} to any new professional?`, a: `Only if they tell you in writing that they are in their first year of activity or one of the two following, and that they carried on no professional activity in the year before starting. Keep that signed notice. Without it, you withhold ${H.pct(r.profesional, 0)}. Applying the reduced rate without proof exposes you to the difference plus surcharge and interest.` },
        { q: 'What happens with modelo 111 if I forgot to withhold from a professional?', a: 'You still owe the withholding you should have made, and the AEAT can claim it with a surcharge or penalty. The professional, in turn, can deduct in their own return the withholding they should have suffered (article 99.5 of the Income Tax Act). The practical fix is a supplementary return for the quarter and a corrected invoice from the professional.' },
        { q: 'Is the Q4 modelo 111 due on the same day as the VAT return?', a: `No. The Q4 modelo 111 is filed within the first twenty days of January, while modelo 303 and modelo 130 run to the end of the month. For Q4 2026, the 111 is due on ${H.date(p[3].fin)} and the 303 on ${H.date(p303.fin)}. Leaving everything to the end of the month is a common mistake. A deadline on a weekend or national holiday moves to the next working day.` },
      ];
    },
  },
});
