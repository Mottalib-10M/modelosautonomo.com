import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

// Año de ejemplo (hipótesis, no valores legales): un autónomo con una empleada, una asesora fiscal y un economista.
const ASESORA_TRIM = 6.5e2; // factura trimestral de la asesora fiscal, base sin IVA, cuatro trimestres
const FOTOGRAFO = [0, 1_800, 0, 1_200]; // facturas del economista por trimestre, en su segundo año de actividad
const NOMINA_TRIM = 4_950; // salario bruto trimestral de la empleada
const NOMINA_RET_TRIM = 2.97e2; // IRPF retenido cada trimestre en sus nóminas

const ej = (H: Helpers) => {
  const t15 = H.M.tipoProfesional(5), t7 = H.M.tipoProfesional(1);
  const q = FOTOGRAFO.map((f) => {
    const a = H.M.modelo111({ nominasRetenido: NOMINA_RET_TRIM, profesionalesBase: ASESORA_TRIM, profesionalesTipo: t15 });
    const b = H.M.modelo111({ profesionalesBase: f, profesionalesTipo: t7 });
    return { total: a.total + b.total, perceptores: 2 + (f > 0 ? 1 : 0) };
  });
  const fotoBase = FOTOGRAFO.reduce((s, x) => s + x, 0);
  return {
    t15, t7, q,
    total: H.M.resumenAnual(q.map((x) => x.total)),
    asesora: { base: ASESORA_TRIM * 4, ret: H.M.modelo111({ profesionalesBase: ASESORA_TRIM * 4, profesionalesTipo: t15 }).actividades },
    foto: { base: fotoBase, ret: H.M.modelo111({ profesionalesBase: fotoBase, profesionalesTipo: t7 }).actividades },
    empleada: { base: NOMINA_TRIM * 4, ret: NOMINA_RET_TRIM * 4 },
    p: H.M.plazo('190', 0, 2026),
  };
};

export default defineGuide({
  id: 'modelo-190',
  group: 'retenciones',
  order: 30,
  mini: 'm190',
  tool: 'mini',
  related: ['modelo-111', 'modelo-180', 'modelo-347', 'home'],
  sources: ['rirpf', 'lirpf', 'aeat111', 'aeatCal', 'ley39'],
  es: {
    slug: 'modelo-190',
    nav: 'Modelo 190 (resumen anual del 111)',
    card: 'El resumen anual de tus 111: perceptor por perceptor, en enero.',
    title: 'Modelo 190 2026: resumen anual de retenciones del autónomo',
    description: 'Modelo 190 de 2026: datos de cada perceptor, claves A, E y G, cómo cuadrarlo con tus cuatro 111, plazo hasta el 1 de febrero de 2027 y qué ve el perceptor.',
    h1: 'Modelo 190: el resumen anual de tus retenciones',
    intro: 'El modelo 190 cierra el año de tus modelos 111: no se paga nada, pero le dice a Hacienda a quién pagaste, cuánto y cuánto le retuviste. Cuadra abajo tus cuatro trimestres con el total.',
    resume: (H) => {
      const { total, p } = ej(H);
      return `<p>El modelo 190 es la declaración informativa anual de las retenciones e ingresos a cuenta del IRPF, el impuesto sobre la renta, sobre rendimientos del trabajo, actividades económicas y otras rentas. Lo presenta todo autónomo que en el año haya pagado rentas sometidas a retención, es decir, quien presentó al menos un ${H.a('modelo-111', 'modelo 111')} con perceptores. No tiene importe a ingresar: detalla cada perceptor con su NIF (número de identificación fiscal), su nombre, su provincia, la clave de la renta (A para empleados, G para profesionales, E para administradores), lo pagado y lo retenido. La suma de las retenciones del 190 debe coincidir con la suma de los cuatro 111 del año; en el ejemplo de esta página, ${H.eur(total, 2)}. El 190 de 2026 se presenta en enero de 2027 y, al caer el 31 en domingo, el plazo acaba el ${H.date(p.fin)}. La Agencia Tributaria (AEAT) usa estos datos para los datos fiscales de la renta de cada perceptor, así que un error tuyo aparece en la declaración de otro.</p>`;
    },
    body: (H) => {
      const { t15, t7, q, total, asesora, foto, empleada, p } = ej(H);
      return `<h2>Quién presenta el 190 y qué recoge</h2>
<p>El ${H.src('rirpf', 'art. 108.3 del Reglamento del IRPF')} obliga a quien retiene a presentar, además de las declaraciones trimestrales, un resumen anual con la relación nominativa de perceptores. Para un autónomo, eso significa: si en algún trimestre presentaste el 111, en enero presentas el 190. Si en todo el año no pagaste ninguna renta sometida a retención, no hay 190.</p>
<p>Entran los perceptores aunque su retención haya salido a cero: una empleada con nómina baja y tipo del ${H.pct(0, 0)} figura igualmente, con lo cobrado y retención nula. No entran las facturas de sociedades (no llevan retención) ni los alquileres de locales, que tienen su propio resumen, el ${H.a('modelo-180', 'modelo 180')}.</p>
<h2>Los datos de cada perceptor</h2>
<p>Cada línea del 190 es un perceptor y una clave. Los datos comunes son:</p>
<ul>
<li>NIF, apellidos y nombre, y código de la provincia de su domicilio.</li>
<li>Clave y subclave de percepción, que dicen qué tipo de renta es.</li>
<li>Percepción íntegra: en una factura profesional, la base sin IVA (impuesto sobre el valor añadido); en una nómina, el bruto.</li>
<li>Retenciones practicadas e ingresos a cuenta.</li>
<li>Ejercicio de devengo, solo si pagas atrasos de años anteriores.</li>
</ul>
<p>Para los empleados se añaden datos personales que afectan a su cálculo: año de nacimiento, situación familiar, discapacidad, tipo de contrato, cotizaciones a la Seguridad Social y descendientes. Salen de la comunicación que el trabajador te entregó (modelo 145).</p>
<p>Las claves que más usa un autónomo, según el diseño de registro de la AEAT: <strong>A</strong>, empleados por cuenta ajena; <strong>G</strong>, rendimientos de actividades profesionales; <strong>E</strong>, consejeros y administradores (relevante si tu sociedad paga a su administrador). La subclave afina el tipo aplicado, por ejemplo el general del ${H.pct(t15, 0)} o el reducido por inicio de actividad del ${H.pct(t7, 0)}; consulta la subclave exacta en las instrucciones del ejercicio antes de presentar.</p>
<h2>Ejemplo: el año en los 111 y en el 190</h2>
<p>Un autónomo paga en 2026 una nómina (${H.eur(NOMINA_TRIM)} brutos al trimestre, ${H.eur(NOMINA_RET_TRIM)} retenidos), una asesora fiscal veterana (${H.eur(ASESORA_TRIM)} al trimestre) y un economista en su segundo año, que solo factura en el segundo y el cuarto trimestre. Así quedan sus 111:</p>
${H.table(['Trimestre', 'Perceptores', 'Retenciones del 111'], q.map((x, i) => [`${i + 1}T`, String(x.perceptores), H.eur(x.total, 2)]).concat([['Total', '', H.eur(total, 2)]]), 'Los cuatro modelos 111 de 2026 del ejemplo', ['l', 'r', 'r'])}
<p>Y así queda el 190, una línea por perceptor:</p>
${H.table(['Perceptor', 'Clave', 'Percepción íntegra', 'Retenciones'], [
  ['Empleada', 'A', H.eur(empleada.base, 2), H.eur(empleada.ret, 2)],
  [`Asesora fiscal (${H.pct(t15, 0)})`, 'G', H.eur(asesora.base, 2), H.eur(asesora.ret, 2)],
  [`Economista (${H.pct(t7, 0)})`, 'G', H.eur(foto.base, 2), H.eur(foto.ret, 2)],
  ['Total', '', '', H.eur(empleada.ret + asesora.ret + foto.ret, 2)],
], 'Modelo 190 de 2026 del ejemplo', ['l', 'l', 'r', 'r'])}
<p>El total de retenciones del 190 es el mismo que la suma de los 111. Si no cuadra, busca una factura imputada a otro trimestre o un perceptor que olvidaste en un 111. Corrige primero el 111 con una complementaria y luego presenta el 190 correcto.</p>
<h2>Plazo y comprobaciones de la AEAT</h2>
<p>El 190 se presenta del 1 al 31 de enero del año siguiente, por internet en la sede de la AEAT. Para el ejercicio 2026, el 31 de enero de 2027 es domingo y el plazo pasa al ${H.date(p.fin)} (${H.src('ley39', 'art. 30.5 de la Ley 39/2015')}). El calendario del contribuyente de 2027 aún no está publicado: la fecha aplica la regla y la confirmará el ${H.src('aeatCal', 'calendario oficial')}.</p>
<p>La AEAT cruza tres cosas: la suma del 190 con tus 111, cada perceptor del 190 con su propia declaración de la renta y tus gastos de personal y de profesionales con tu ${H.a('modelo-111', '111')} y tu contabilidad. Si declaras una retención que el profesional no incluye, o al revés, uno de los dos recibirá una carta. Un 190 fuera de plazo o con datos erróneos se sanciona por cada dato (art. 198 y 199 de la Ley General Tributaria), aunque no haya cuota.</p>
<h2>Lo que ve el perceptor en su renta</h2>
<p>Con el 190, la AEAT carga en los datos fiscales de cada perceptor lo que le pagaste y lo que le retuviste. Tu empleada verá el bruto y la retención en el borrador; tu asesora y tu economista verán sus ingresos con retención y las retenciones que pueden restar en su declaración y, durante el año, en su modelo 130. Por eso conviene revisar el NIF de cada perceptor: un dígito mal puesto deja sin retención a quien la soportó. Si detectas un error tras presentar, presenta una declaración complementaria (para añadir perceptores) o sustitutiva (para reemplazar la anterior). Más detalle sobre el origen de cada importe en las ${H.src('aeat111', 'instrucciones del modelo 111')}.</p>`;
    },
    faqs: (H) => {
      const { p } = ej(H);
      return [
        { q: '¿El modelo 190 se presenta si solo hice un 111 en todo el año?', a: 'Sí. Basta con que hayas pagado rentas sometidas a retención en un solo trimestre: el resumen anual recoge a todos los perceptores del año, aunque solo aparezcan en un 111. Si no presentaste ningún 111 porque no pagaste rentas con retención, no hay 190 que presentar.' },
        { q: '¿El modelo 190 incluye el IVA de las facturas de profesionales?', a: 'No. La percepción íntegra de un profesional es la base de su factura, sin IVA, que es la misma cifra sobre la que calculaste la retención. El IVA soportado de esas facturas va en tu 303 y, si llega al umbral, el proveedor no figura en el 347 por esas operaciones, porque ya consta en el 190.' },
        { q: `¿Hasta cuándo puedo presentar el modelo 190 del ejercicio 2026?`, a: `Hasta el ${H.date(p.fin)}. La regla es el 31 de enero, pero en 2027 ese día cae en domingo y el plazo pasa al siguiente día hábil. Es la fecha aplicando la Ley 39/2015, porque la AEAT aún no ha publicado el calendario de 2027. Presentarlo antes no tiene inconveniente si ya tienes cerrados los cuatro 111.` },
        { q: '¿Cómo corrijo un modelo 190 con un NIF equivocado?', a: 'Presentas una declaración sustitutiva con todos los perceptores correctos, que reemplaza a la anterior, o una complementaria si solo te faltaba incluir a alguien. Hazlo cuanto antes: el perceptor afectado no verá su retención en los datos fiscales de la renta y tendrá que justificarla con su factura o su certificado de retenciones.' },
        { q: '¿El modelo 190 obliga a dar un certificado de retenciones?', a: 'Sí. Quien retiene debe expedir al perceptor un certificado de las retenciones del año, con los mismos datos del 190, y ponerlo a su disposición antes de que empiece el plazo de la renta (art. 108.3 del Reglamento del IRPF). Para los profesionales, la propia factura y el certificado bastan para justificar la retención ante la AEAT.' },
      ];
    },
  },
  en: {
    slug: 'modelo-190-annual-withholding-summary',
    nav: 'Modelo 190 (annual 111 summary)',
    card: 'The annual summary of your 111s: payee by payee, in January.',
    title: 'Modelo 190 2026: annual withholding summary for autónomos',
    description: 'Modelo 190 for 2026: data per payee, keys A, E and G, reconciling it with your four 111s, the 1 February 2027 deadline, and what payees see in their return.',
    h1: 'Modelo 190: the annual summary of your withholding',
    intro: 'Modelo 190 closes the year of your modelo 111 returns: nothing is paid, but it tells the Spanish tax agency whom you paid, how much and how much you withheld. Reconcile your four quarters with the total below.',
    resume: (H) => {
      const { total, p } = ej(H);
      return `<p>Modelo 190 is the annual information return for withholding of IRPF, Spanish personal income tax, on employment income, business and professional income and some other income. Every autónomo (self-employed person in Spain) who paid income subject to withholding during the year files it, that is, anyone who filed at least one ${H.a('modelo-111', 'modelo 111')} with payees. There is nothing to pay: it lists each payee with their NIF (Spanish tax ID), name, province, the income key (A for employees, G for professionals, E for company directors), the amount paid and the amount withheld. Total withholding on the 190 must match the sum of the year's four 111s; in this page's example, ${H.eur(total, 2)}. The 2026 return is filed in January 2027 and, since the 31st is a Sunday, the deadline ends on ${H.date(p.fin)}. The tax agency, the AEAT, uses these figures to prefill each payee's income tax data, so a mistake of yours shows up in someone else's return.</p>`;
    },
    body: (H) => {
      const { t15, t7, q, total, asesora, foto, empleada, p } = ej(H);
      return `<h2>Who files the 190 and what it covers</h2>
<p>${H.src('rirpf', 'Article 108.3 of the Income Tax Regulation')} requires anyone who withholds to file, besides the quarterly returns, an annual summary naming each payee. For an autónomo that means: if you filed a 111 in any quarter, you file the 190 in January. If you paid nothing subject to withholding all year, there is no 190.</p>
<p>Payees are included even when their withholding came out at zero: an employee on a low salary taxed at ${H.pct(0, 0)} still appears, with the pay and nil withholding. Company invoices (no withholding) stay out, and so does rent on business premises, which has its own summary, ${H.a('modelo-180', 'modelo 180')}.</p>
<h2>The data for each payee</h2>
<p>Each line of the 190 is one payee and one key. The common fields are:</p>
<ul>
<li>NIF, surname and name, and the code of the province where they live.</li>
<li>Income key and sub-key (clave and subclave), which say what kind of income it is.</li>
<li>Gross amount: for a professional's invoice, the base excluding VAT (IVA); for a payslip, gross pay.</li>
<li>Withholding and payments on account.</li>
<li>Accrual year, only if you pay arrears from earlier years.</li>
</ul>
<p>For employees, personal data that affect their calculation are added: year of birth, family situation, disability, type of contract, Social Security contributions and children. They come from the form the employee gave you (modelo 145).</p>
<p>The keys an autónomo uses most, per the AEAT record layout: <strong>A</strong>, employees; <strong>G</strong>, professional income; <strong>E</strong>, board members and directors (relevant if your company pays its director). The sub-key refines the rate applied, for instance the standard ${H.pct(t15, 0)} or the reduced start-up ${H.pct(t7, 0)}; check the exact sub-key in that year's instructions before filing.</p>
<h2>Example: the year in the 111s and in the 190</h2>
<p>In 2026 an autónomo pays one employee (${H.eur(NOMINA_TRIM)} gross per quarter, ${H.eur(NOMINA_RET_TRIM)} withheld), an experienced tax adviser (${H.eur(ASESORA_TRIM)} per quarter) and an economist in their second year, who only invoices in Q2 and Q4. Their 111s look like this:</p>
${H.table(['Quarter', 'Payees', 'Withholding on the 111'], q.map((x, i) => [`Q${i + 1}`, String(x.perceptores), H.eur(x.total, 2)]).concat([['Total', '', H.eur(total, 2)]]), 'The four 2026 modelo 111 returns in the example', ['l', 'r', 'r'])}
<p>And this is the 190, one line per payee:</p>
${H.table(['Payee', 'Key', 'Gross amount', 'Withholding'], [
  ['Employee', 'A', H.eur(empleada.base, 2), H.eur(empleada.ret, 2)],
  [`Tax adviser (${H.pct(t15, 0)})`, 'G', H.eur(asesora.base, 2), H.eur(asesora.ret, 2)],
  [`Economist (${H.pct(t7, 0)})`, 'G', H.eur(foto.base, 2), H.eur(foto.ret, 2)],
  ['Total', '', '', H.eur(empleada.ret + asesora.ret + foto.ret, 2)],
], 'Example 2026 modelo 190', ['l', 'l', 'r', 'r'])}
<p>Total withholding on the 190 equals the sum of the 111s. If it does not, look for an invoice booked to another quarter or a payee left out of a 111. Fix the 111 first with a supplementary return, then file the correct 190.</p>
<h2>Deadline and AEAT checks</h2>
<p>The 190 is filed from 1 to 31 January of the following year, online on the AEAT website. For tax year 2026, 31 January 2027 is a Sunday, so the deadline moves to ${H.date(p.fin)} (${H.src('ley39', 'article 30.5 of Act 39/2015')}). The 2027 taxpayer calendar is not yet published: the date applies the rule and the ${H.src('aeatCal', 'official calendar')} will confirm it.</p>
<p>The AEAT cross-checks three things: the 190 total against your 111s, each payee on the 190 against their own income tax return, and your staff and professional costs against your ${H.a('modelo-111', '111')} and your books. If you report withholding the professional leaves out, or the reverse, one of you gets a letter. A late 190 or one with wrong data is penalised per item of data (arts. 198 and 199 of the General Tax Act), even with no tax due.</p>
<h2>What the payee sees in their return</h2>
<p>With the 190, the AEAT loads into each payee's tax data what you paid and withheld. Your employee sees gross pay and withholding in the draft return; your adviser and economist see their income with withholding and the withholding they can deduct in their return and, during the year, in their modelo 130. So check each payee's NIF: one wrong digit leaves the person who suffered the withholding without it. If you find an error after filing, file a supplementary return (to add payees) or a substitute one (to replace the earlier return). More on where each figure comes from in the ${H.src('aeat111', 'modelo 111 instructions')}.</p>`;
    },
    faqs: (H) => {
      const { p } = ej(H);
      return [
        { q: 'Do I file modelo 190 if I filed only one 111 all year?', a: 'Yes. Paying income subject to withholding in a single quarter is enough: the annual summary lists every payee of the year, even if they appear in only one 111. If you filed no 111 because you paid no income with withholding, there is no 190 to file.' },
        { q: 'Does modelo 190 include the VAT on professionals’ invoices?', a: 'No. A professional’s gross amount is the base of their invoice, excluding VAT, the same figure on which you worked out the withholding. The VAT you paid on those invoices goes in your 303, and the supplier does not appear in the 347 for those transactions, because they already appear in the 190.' },
        { q: 'What is the last day to file modelo 190 for tax year 2026?', a: `${H.date(p.fin)}. The rule is 31 January, but in 2027 that day is a Sunday and the deadline moves to the next working day. The date applies Act 39/2015, because the AEAT has not yet published the 2027 calendar. Filing earlier is fine once your four 111s are settled.` },
        { q: 'How do I fix a modelo 190 with a wrong tax ID?', a: 'File a substitute return listing every payee correctly, which replaces the earlier one, or a supplementary return if you only left someone out. Do it quickly: the payee concerned will not see their withholding in their prefilled income tax data and will have to prove it with your invoice or withholding certificate.' },
        { q: 'Does modelo 190 come with a duty to issue withholding certificates?', a: 'Yes. Whoever withholds must give each payee a certificate of the year’s withholding, with the same data as the 190, and make it available before the income tax filing period opens (article 108.3 of the Income Tax Regulation). For professionals, the invoice and the certificate together prove the withholding to the AEAT.' },
      ];
    },
  },
});
