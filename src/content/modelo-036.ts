import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

// Ejemplo (hipótesis, no fechas legales): una fotógrafa que se da de alta y luego cambia de domicilio.
const INICIO = '2026-03-02'; // primer día de actividad
const CAMBIO = '2026-09-14'; // traslado del domicilio fiscal

const limites = (H: Helpers) => {
  const c = H.M.J(2026).censo;
  return { mod: H.M.plazoDesde(CAMBIO, c.modificacion_meses, 'meses') };
};

export default defineGuide({
  id: 'modelo-036',
  group: 'censo',
  order: 10,
  mini: 'm036',
  related: ['modelo-037', 'baja-autonomo', 'autonomo-societario', 'home'],
  sources: ['orden037', 'rgat', 'rdl43', 'convalida43', 'rd84'],
  es: {
    slug: 'modelo-036',
    nav: 'Modelo 036 (alta y cambios en Hacienda)',
    card: 'Alta, cambios y baja en Hacienda: qué declaras en el 036 y en qué plazo.',
    title: 'Modelo 036 2026: alta, modificación, baja y plazos censales',
    description: 'Modelo 036 en 2026: alta antes de empezar, cambios y baja en un mes, epígrafe del IAE, régimen de IVA, método del IRPF, ROI y las opciones nuevas de 2027.',
    h1: 'Modelo 036: la declaración censal del autónomo',
    intro: 'El modelo 036 es tu ficha ante Hacienda. Con él te das de alta como autónomo, comunicas cualquier cambio y cierras la actividad. Lo que marques en él decide qué modelos tendrás que presentar cada trimestre.',
    resume: (H) => {
      const c = H.M.J(2026).censo, l = limites(H);
      return `<p>El modelo 036 es la declaración censal que presentas ante la AEAT, la Agencia Tributaria, para entrar, moverte y salir del censo de empresarios, profesionales y retenedores. Desde el ${H.date(H.P.supresion_037)} es el único modelo censal: el 037 simplificado desapareció con la Orden HAC/1526/2024. Tiene tres usos. El alta se presenta antes de empezar la actividad, es decir, antes de tu primera factura o de tu primer gasto con intención de facturar. La modificación se presenta en el plazo de ${H.num(c.modificacion_meses)} mes desde el cambio: si trasladas tu domicilio fiscal el ${H.date(CAMBIO)}, tienes hasta el ${H.date(l.mod)}. La baja se presenta en el plazo de ${H.num(c.baja_meses)} mes desde el cese. En el 036 declaras tu actividad y su epígrafe del IAE, el régimen de IVA, el método de cálculo del IRPF, si haces operaciones con otros países de la Unión Europea (ROI) y si tendrás trabajadores o un local alquilado. De esas casillas salen tus obligaciones: modelo 303, 130 o 131, 111, 115. Es gratuito y se presenta por internet con certificado digital o Cl@ve.</p>`;
    },
    body: (H) => {
      const c = H.M.J(2026).censo, j7 = H.M.J(2027), l = limites(H);
      return `<h2>Las tres situaciones del modelo 036</h2>
${H.table(['Situación', 'Plazo', 'Base legal'], [
  ['Alta: empiezas la actividad', 'Antes del inicio', 'Art. 9 del Reglamento de gestión (RGAT)'],
  ['Modificación: cambia un dato', `${H.num(c.modificacion_meses)} mes desde el cambio`, 'Art. 10 RGAT'],
  ['Baja: cierras la actividad', `${H.num(c.baja_meses)} mes desde el cese`, 'Art. 11 RGAT'],
], 'Plazos del modelo 036', ['l', 'l', 'l'])}
<p>Los tres artículos están en el ${H.src('rgat', 'Real Decreto 1065/2007')}. El plazo de un mes se cuenta de fecha a fecha, y si el último día es inhábil pasa al siguiente hábil. La calculadora de arriba te da la fecha exacta para tu caso.</p>
<h2>Qué declaras en el alta, sección por sección</h2>
<p>El 036 tiene muchas páginas, pero una persona física que empieza solo rellena las que le afectan. Cada bloque genera una obligación:</p>
${H.table(['Bloque del 036', 'Qué decides', 'Qué obligación te crea'], [
  ['Identificación y domicilios', 'Domicilio fiscal y lugar donde ejerces', 'Determina tu delegación de la AEAT'],
  ['Actividad económica (IAE)', 'Epígrafe del IAE, el impuesto sobre actividades económicas, fecha de inicio y local', 'Define si eres profesional o empresario; las personas físicas están exentas de pagar el IAE, pero lo declaran'],
  ['IVA', 'Régimen general, simplificado, recargo de equivalencia, criterio de caja, actividades exentas', `${H.a('modelo-303', 'Modelo 303')} trimestral y resumen anual 390, salvo actividades exentas`],
  ['IRPF', 'Estimación directa normal, simplificada u objetiva (módulos)', `${H.a('modelo-130', 'Modelo 130')} o ${H.a('modelo-131', 'modelo 131')}, o ninguno si cumples la exención`],
  ['Retenciones', 'Si pagarás nóminas, facturas de profesionales o un alquiler de local', 'Modelos 111 y 115, con sus resúmenes 190 y 180'],
  ['Operaciones intracomunitarias (ROI)', 'Alta en el registro de operadores intracomunitarios', 'Modelo 349 y NIF-IVA válido en la Unión Europea'],
], 'El 036 de una persona física que inicia actividad', ['l', 'l', 'l'])}
<p>Errar en un bloque tiene consecuencias. Si marcas el régimen general de IVA sin necesitarlo, Hacienda esperará tus 303. Si no marcas que retienes, el 111 que presentes por tu primer trabajador puede quedar sin encaje censal. Antes de enviar, repasa la hoja de resumen del formulario: muestra las obligaciones que se te darán de alta.</p>
<h2>El 036 y el alta en la Seguridad Social</h2>
<p>El 036 es solo la parte de Hacienda. El alta en el RETA, el régimen de autónomos de la Seguridad Social, se tramita aparte, en el portal Import@ss de la Tesorería General, también antes de empezar. Los dos trámites piden la misma fecha de inicio y la misma actividad, y conviene que coincidan: la Tesorería comparte datos con la AEAT y una discrepancia puede generar requerimientos. Al cerrar, los plazos son distintos: ${H.num(c.baja_reta_dias)} días naturales para la baja en el RETA (${H.src('rd84', 'Real Decreto 84/1996')}, reformado por el Real Decreto 643/2026) y ${H.num(c.baja_meses)} mes para la baja censal. Lo explicamos en ${H.a('baja-autonomo', 'darse de baja como autónomo')}.</p>
<p>Si vas a ejercer a través de una sociedad, el 036 de alta lo presenta la sociedad, no tú; tu situación es la del ${H.a('autonomo-societario', 'autónomo societario')}.</p>
<h2>Cambios que obligan a presentar una modificación</h2>
<p>Presentas un 036 de modificación cuando cambia cualquier dato declarado. Los más frecuentes:</p>
<ul>
<li>Cambio de domicilio fiscal o del lugar donde ejerces la actividad.</li>
<li>Alta de una nueva actividad o de un nuevo epígrafe, o baja de uno de ellos sin cerrar los demás.</li>
<li>Contratación del primer trabajador o alquiler de un local, que te convierten en retenedor.</li>
<li>Paso a facturar a clientes de otros países de la Unión Europea, que exige el alta en el ROI antes de la primera operación.</li>
<li>Renuncias y opciones: módulos, estimación directa simplificada, régimen simplificado de IVA o criterio de caja.</li>
</ul>
<p>En el ejemplo, una fotógrafa empieza el ${H.date(INICIO)}: presenta el alta antes de esa fecha. Si traslada su domicilio fiscal el ${H.date(CAMBIO)}, la modificación vence el ${H.date(l.mod)}. El cambio de domicilio fiscal no produce efectos frente a Hacienda hasta que lo comunicas (art. 48.3 de la Ley General Tributaria), así que no conviene apurar.</p>
<h2>Renuncias y opciones: casi siempre en diciembre</h2>
<p>Las opciones que afectan a un año entero se ejercen, por regla general, en diciembre del año anterior: la renuncia a módulos, a la estimación directa simplificada, al régimen simplificado de IVA o la opción por el criterio de caja. Si empiezas la actividad, las ejerces en el propio 036 de alta. Una renuncia a módulos te vincula tres años.</p>
<h2>Las opciones nuevas de 2027 del RDL 43/2026</h2>
<p>El ${H.src('rdl43', 'Real Decreto-ley 43/2026')} crea para 2027 un régimen anual optativo de IVA para quien tuvo un volumen de operaciones de hasta ${H.eur(j7.iva.regimen_anual_limite ?? 0)} el año anterior: una sola autoliquidación anual y tres pagos a cuenta que la AEAT carga en cuenta. La opción se ejerce mediante declaración censal; para 2027, en marzo de 2027. No pueden optar quienes estén en el régimen simplificado, en el criterio de caja o en liquidación mensual.</p>
<p>El mismo decreto-ley rebaja el pago fraccionado del 130 al ${H.pct(j7.irpf130.tipo_reducido ?? 0, 0)} si la cifra de negocios de tu última renta presentada (la de 2025) fue inferior a ${H.eur(j7.irpf130.tipo_reducido_cifra ?? 0)}. Ese tipo depende de tu facturación; si la orden que lo desarrolle exige comunicarlo, se hará por el 036. La ${H.src('convalida43', 'Diputación Permanente del Congreso convalidó el decreto-ley')} el 22 de diciembre de 2026, y la AEAT tendrá que adaptar el formulario: revisa la sede antes de presentar.</p>
<h2>Cómo se presenta el modelo 036</h2>
<p>Solo por internet, en la sede electrónica de la AEAT, con certificado digital, DNI electrónico o Cl@ve. El formulario actual, aprobado por la ${H.src('orden037', 'Orden HAC/1526/2024')}, guía a las personas físicas por un recorrido más corto que el antiguo 036 y sustituye al 037. Al terminar obtienes un justificante con número de registro: guárdalo, porque es tu prueba del alta. Si te asesora una gestoría, puede presentarlo en tu nombre como colaborador social.</p>`;
    },
    faqs: (H) => {
      const c = H.M.J(2026).censo;
      return [
        { q: '¿El modelo 036 de alta se puede presentar después de empezar?', a: 'No debería. El alta censal es previa al inicio de la actividad. Si la presentas tarde, la AEAT puede sancionarte por incumplir una obligación censal, aunque la multa es menor si la presentas antes de que te la requieran. Además, sin alta no puedes emitir facturas correctas ni presentar los modelos trimestrales con normalidad.' },
        { q: '¿El modelo 036 tiene algún coste?', a: 'No. Presentar el 036 es gratuito en la sede electrónica de la Agencia Tributaria. Solo necesitas un medio de identificación: certificado digital, DNI electrónico o Cl@ve. Si encargas el trámite a un asesor, pagas sus honorarios, pero la AEAT no cobra tasa alguna por el alta, la modificación ni la baja.' },
        { q: '¿Qué epígrafe del IAE pongo en el modelo 036?', a: 'El que describe tu actividad real en las tarifas del IAE. Los profesionales tienen epígrafes en la sección segunda y los empresarios en la primera, y esa elección decide, entre otras cosas, si tus facturas llevan retención. Si dudas entre dos, el buscador de epígrafes de la sede de la AEAT ayuda. Puedes declarar varios si haces varias actividades.' },
        { q: '¿Cuánto tiempo tengo para comunicar un cambio con el modelo 036?', a: `${H.num(c.modificacion_meses) === '1' ? 'Un mes' : `${H.num(c.modificacion_meses)} meses`} desde el día del cambio, contado de fecha a fecha. Si el último día es sábado, domingo o festivo, el plazo pasa al siguiente día hábil. El cambio de domicilio fiscal, además, solo produce efectos frente a Hacienda desde que lo comunicas, así que es mejor hacerlo enseguida.` },
        { q: '¿El modelo 036 sirve también para darse de alta en la Seguridad Social?', a: 'No. El 036 es solo para Hacienda. El alta en el régimen de autónomos de la Seguridad Social se pide aparte, en el portal Import@ss de la Tesorería General, también antes de empezar. Los dos trámites deben recoger la misma fecha de inicio y la misma actividad.' },
      ];
    },
  },
  en: {
    slug: 'modelo-036-tax-registration',
    nav: 'Modelo 036 (registration and changes)',
    card: 'Registering, updating and closing with the tax agency: what the 036 covers and when.',
    title: 'Modelo 036 2026: registering, changes, closing, deadlines',
    description: 'Modelo 036 in 2026: register before you start, report changes and closing within a month, IAE heading, VAT regime, income tax method, EU trade, 2027 options.',
    h1: 'Modelo 036: the autónomo’s tax registration form',
    intro: 'Modelo 036 is your record with the Spanish tax agency. You use it to register as an autónomo (self-employed), report any change and close your activity. What you tick on it decides which forms you will have to file every quarter.',
    resume: (H) => {
      const c = H.M.J(2026).censo, l = limites(H);
      return `<p>Modelo 036 is the census return (declaración censal) you file with the AEAT, the Spanish tax agency, to join, update and leave the register of businesses, professionals and withholding agents. Since ${H.date(H.P.supresion_037)} it is the only registration form: the simplified modelo 037 was abolished by Order HAC/1526/2024. It has three uses. Registration (alta) is filed before you start trading, meaning before your first invoice or your first expense with a view to invoicing. A change (modificación) is filed within ${H.num(c.modificacion_meses)} month of the change: if you move your tax address on ${H.date(CAMBIO)}, you have until ${H.date(l.mod)}. Closing (baja) is filed within ${H.num(c.baja_meses)} month of stopping. On the 036 you declare your activity and its IAE heading, your VAT (IVA) regime, how your income tax (IRPF) is worked out, whether you trade with other EU countries (ROI) and whether you will have employees or rented premises. Those boxes set your obligations: modelo 303, 130 or 131, 111, 115. It is free and filed online with a digital certificate or Cl@ve.</p>`;
    },
    body: (H) => {
      const c = H.M.J(2026).censo, j7 = H.M.J(2027), l = limites(H);
      return `<h2>The three uses of modelo 036</h2>
${H.table(['Situation', 'Deadline', 'Legal basis'], [
  ['Registration: you start trading', 'Before you start', 'Art. 9 of the tax management regulation (RGAT)'],
  ['Change: a detail changes', `${H.num(c.modificacion_meses)} month from the change`, 'Art. 10 RGAT'],
  ['Closing: you stop trading', `${H.num(c.baja_meses)} month from stopping`, 'Art. 11 RGAT'],
], 'Modelo 036 deadlines', ['l', 'l', 'l'])}
<p>All three articles are in ${H.src('rgat', 'Royal Decree 1065/2007')}. The one-month period runs from date to date, and if the last day is a non-working day it moves to the next working day. The calculator above gives the exact date for your case.</p>
<h2>What you declare when registering, block by block</h2>
<p>The 036 has many pages, but an individual starting out only fills in those that apply. Each block creates an obligation:</p>
${H.table(['036 block', 'What you decide', 'What it commits you to'], [
  ['Identification and addresses', 'Tax address and place of business', 'Sets your AEAT office'],
  ['Business activity (IAE)', 'Heading (epígrafe) in the IAE, the business activity tax, start date and premises', 'Defines you as a professional or a trader; individuals are exempt from paying IAE but must declare it'],
  ['VAT (IVA)', 'General, simplified, equivalence surcharge, cash accounting, exempt activities', `Quarterly ${H.a('modelo-303', 'modelo 303')} and the annual 390, unless your activity is exempt`],
  ['Income tax (IRPF)', 'Normal direct, simplified direct or objective assessment (módulos)', `${H.a('modelo-130', 'Modelo 130')} or ${H.a('modelo-131', 'modelo 131')}, or neither if you qualify for the exemption`],
  ['Withholding', 'Whether you will pay salaries, professionals’ invoices or rent for premises', 'Modelos 111 and 115, with their annual summaries 190 and 180'],
  ['Intra-EU trade (ROI)', 'Entry in the register of intra-community operators', 'Modelo 349 and an EU-valid VAT number'],
], 'The 036 of an individual starting a business', ['l', 'l', 'l'])}
<p>Mistakes have consequences. Tick the general VAT regime when you do not need it, and the tax agency will expect 303s from you. Forget to say you will withhold, and the 111 for your first employee may not match your registration. Before sending, check the summary sheet at the end of the form: it lists the obligations you are being registered for.</p>
<h2>The 036 and social security registration</h2>
<p>The 036 only covers the tax agency. Registration with RETA, the self-employed social security scheme, is a separate step on the Import@ss portal of the social security treasury (TGSS), also before you start. Both should show the same start date and activity: the treasury shares data with the AEAT, and a mismatch can trigger letters. When closing, the deadlines differ: ${H.num(c.baja_reta_dias)} calendar days for RETA (${H.src('rd84', 'Royal Decree 84/1996')}, amended by Royal Decree 643/2026) and ${H.num(c.baja_meses)} month for the census closing. See ${H.a('baja-autonomo', 'closing as an autónomo')}.</p>
<p>If you trade through a company, the company files its own 036, not you; your position is that of a ${H.a('autonomo-societario', 'company-director autónomo')}.</p>
<h2>Changes that require an update</h2>
<p>You file a modification 036 whenever a declared detail changes. The most frequent:</p>
<ul>
<li>A new tax address or place of business.</li>
<li>Adding a new activity or heading, or dropping one while keeping the others.</li>
<li>Hiring your first employee or renting premises, which makes you a withholding agent.</li>
<li>Starting to bill clients in other EU countries, which requires ROI registration before the first transaction.</li>
<li>Opt-outs and elections: módulos, simplified direct assessment, the simplified VAT regime or cash accounting.</li>
</ul>
<p>In the example, a photographer starts on ${H.date(INICIO)}: she registers before that date. If she moves her tax address on ${H.date(CAMBIO)}, the update is due by ${H.date(l.mod)}. A change of tax address has no effect for the tax agency until you report it (art. 48.3 of the General Tax Act), so do not leave it to the last day.</p>
<h2>Opt-outs and elections: usually in December</h2>
<p>Choices that cover a full year are generally made in December of the previous year: opting out of módulos, of simplified direct assessment or of the simplified VAT regime, or opting into cash accounting. If you are just starting, you make them on the registration 036 itself. Opting out of módulos binds you for three years.</p>
<h2>The new 2027 options in Royal Decree-law 43/2026</h2>
<p>${H.src('rdl43', 'Royal Decree-law 43/2026')} creates an optional annual VAT regime for 2027 for anyone whose turnover (volumen de operaciones) was up to ${H.eur(j7.iva.regimen_anual_limite ?? 0)} the previous year: a single annual return and three payments on account that the AEAT debits from your account. You opt in through a census return; for 2027, in March 2027. It is not open to those on the simplified regime, cash accounting or monthly filing.</p>
<p>The same decree-law cuts the modelo 130 prepayment to ${H.pct(j7.irpf130.tipo_reducido ?? 0, 0)} if the turnover in your last filed return (2025) was under ${H.eur(j7.irpf130.tipo_reducido_cifra ?? 0)}. That rate depends on your turnover; if the implementing order requires you to report it, the 036 will be the route. The Standing Committee of Congress (Diputación Permanente) ${H.src('convalida43', 'ratified the decree-law')} on 22 December 2026, and the AEAT will have to adapt the form: check the website before filing.</p>
<h2>How to file modelo 036</h2>
<p>Online only, on the AEAT website, with a digital certificate, electronic ID card or Cl@ve. The current form, approved by ${H.src('orden037', 'Order HAC/1526/2024')}, takes individuals through a shorter route than the old 036 and replaces the 037. At the end you get a receipt with a registration number: keep it, as it proves your registration. An adviser (gestoría) can file it on your behalf as an authorised intermediary.</p>`;
    },
    faqs: (H) => {
      const c = H.M.J(2026).censo;
      return [
        { q: 'Can modelo 036 registration be filed after I start?', a: 'It should not be. Census registration comes before you start trading. Filing late can lead to a penalty for breaching a registration duty, though it is smaller if you file before the tax agency asks you to. Without registration you also cannot issue proper invoices or file the quarterly forms normally.' },
        { q: 'Does filing modelo 036 cost anything?', a: 'No. Filing the 036 on the tax agency website is free. You only need a means of identification: a digital certificate, an electronic ID card or Cl@ve. If you hire an adviser you pay their fee, but the AEAT charges nothing for registering, updating or closing.' },
        { q: 'Which IAE heading goes on modelo 036?', a: 'The one that describes your actual activity in the IAE tariffs. Professionals have headings in the second section and traders in the first, and that choice decides, among other things, whether your invoices carry withholding. If you hesitate between two, the heading search tool on the AEAT website helps. You can declare several if you do several activities.' },
        { q: 'How long do I have to report a change on modelo 036?', a: `${H.num(c.modificacion_meses) === '1' ? 'One month' : `${H.num(c.modificacion_meses)} months`} from the day of the change, counted from date to date. If the last day is a Saturday, Sunday or public holiday, it moves to the next working day. A change of tax address also only takes effect for the tax agency once reported, so it is best done straight away.` },
        { q: 'Does modelo 036 also register me with social security?', a: 'No. The 036 is only for the tax agency. Registration with the self-employed social security scheme is requested separately on the Import@ss portal of the social security treasury, also before you start. Both should show the same start date and the same activity.' },
      ];
    },
  },
});
