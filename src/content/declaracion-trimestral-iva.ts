import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

type Mod = '303' | '130' | '131' | '111' | '115' | '349';
const TRIM: Mod[] = ['111', '115', '303', '130', '131', '349'];
const T4 = [1, 2, 3, 4] as const;

/** Tabla por modelo: una columna por trimestre del ejercicio, fechas del motor. */
const tabla = (H: Helpers, a: 2026 | 2027, cab: string[], cap: string) =>
  H.table(cab, TRIM.map((m) => [m, ...T4.map((t) => H.date(H.M.plazo(m, t, a).fin))]), cap, ['l', 'r', 'r', 'r', 'r']);
/** Enero: todo lo que vence al cerrar el ejercicio, ordenado por fecha (calendarioTrimestre). */
const enero = (H: Helpers, a: 2026 | 2027, es: boolean) =>
  H.M.calendarioTrimestre(['111', '115', '303', '130', '349', '390', '190', '180', '347'], 4, a)
    .map((p) => `<li>${es ? 'Modelo' : 'Modelo'} ${p.modelo}${p.periodo === 0 ? (es ? ' (anual)' : ' (annual)') : ''}: ${H.date(p.fin)}</li>`).join('');

export default defineGuide({
  id: 'declaracion-trimestral-iva',
  group: 'iva',
  order: 20,
  mini: 'calendario',
  related: ['modelo-303', 'modelo-130', 'modelo-111', 'modelo-349', 'home'],
  sources: ['riva', 'rirpf', 'aeatCal', 'ley39', 'rdl43', 'convalida43', 'liva'],
  es: {
    slug: 'declaracion-trimestral-iva',
    nav: 'Declaración trimestral',
    card: 'Qué modelos presentas cada trimestre según tu perfil y hasta cuándo.',
    title: 'Declaración trimestral IVA 2026: modelos, fechas y checklist',
    description: 'Declaración trimestral de IVA 2026 y 2027: qué modelos presentas juntos según tu perfil, calendario completo, lista de control y qué pasa si te retrasas.',
    h1: 'Declaración trimestral: qué presentas y cuándo',
    intro: 'Cada tres meses un autónomo presenta varios modelos a la vez, no solo el del IVA. Marca tu perfil en la herramienta y verás la lista de este trimestre con su fecha límite.',
    resume: (H) => `<p>La declaración trimestral de un autónomo es un paquete de modelos que se presentan en el mismo plazo. El centro es el modelo 303 del IVA (impuesto sobre el valor añadido). Casi siempre lo acompaña el modelo 130, el pago fraccionado del IRPF (impuesto sobre la renta), salvo que al menos el ${H.pct(H.M.J(2026).irpf130.exencion_retencion, 0)} de tus ingresos del año anterior llevara retención. Si pagas nóminas o facturas de profesionales con retención, sumas el 111; si alquilas un local, el 115; si trabajas con empresas de otros países de la Unión Europea, el 349. El plazo es del 1 al 20 de abril, julio y octubre. En enero se cierra el año: el 111 y el 115 del cuarto trimestre vencen el 20, el 303 y el 130 el 30, y a la vez llegan los resúmenes anuales. Para el cuarto trimestre de 2026, el 30 de enero de 2027 es sábado, así que el 303 vence el ${H.date(H.M.plazo('303', 4, 2026).fin)}. Desde 2027 habrá un régimen anual de IVA opcional para los más pequeños.</p>`,
    body: (H) => `<h2>Qué modelos van juntos según tu perfil</h2>
<p>No todos los autónomos presentan lo mismo. Lo decide tu régimen de IVA, tu forma de tributar en el IRPF y si tienes empleados, local o clientes en la UE. Esta tabla resume los perfiles más comunes:</p>
${H.table(['Perfil', 'Cada trimestre', 'Además, en enero y febrero'], [
  ['Profesional en estimación directa, sin empleados ni local', '303 y 130', '390 y 347 si procede'],
  [`Profesional con el ${H.pct(H.M.J(2026).irpf130.exencion_retencion, 0)} o más de ingresos con retención`, '303', '390 y 347 si procede'],
  ['Autónomo con empleados o que paga a profesionales', '303, 130 y 111', '390, 190 y 347 si procede'],
  ['Autónomo con local u oficina alquilados', '303, 130 y 115', '390, 180 y 347 si procede'],
  ['Autónomo con ventas o servicios a empresas de la UE', '303, 130 y 349', '390 y 347 si procede'],
  ['Comercio en módulos', '303 y 131', 'Ni 390 ni 347, salvo excepciones'],
  ['Comercio minorista en recargo de equivalencia', '130 o 131, sin 303 por esa actividad', 'Nada de IVA'],
  ['Actividad exenta de IVA (médico, academia reglada)', '130', 'Nada de IVA'],
], 'Modelos habituales por perfil; la herramienta de arriba los combina', ['l', 'l', 'l'])}
<p>Varias reglas explican la tabla. El 130 desaparece si el año anterior al menos el ${H.pct(H.M.J(2026).irpf130.exencion_retencion, 0)} de tus ingresos llevó retención (art. 109 del ${H.src('rirpf', 'Reglamento del IRPF')}). El ${H.a('modelo-111', 'modelo 111')} lo presentas porque tú retienes a otros, no porque te retengan. El ${H.a('modelo-349', 'modelo 349')} solo se presenta en los periodos con operaciones intracomunitarias: si un trimestre no tienes ninguna, no lo envías. En cambio, el 303 y el 130 se presentan aunque salgan a cero.</p>
<h2>Calendario de la declaración trimestral 2026</h2>
<p>Las fechas salen de la regla de cada modelo y del traslado al día hábil siguiente cuando el último día es sábado, domingo o festivo nacional (${H.src('ley39', 'art. 30.5 de la Ley 39/2015')}). El 111 y el 115 del cuarto trimestre vencen antes que el 303, porque su plazo de enero termina el día 20.</p>
${tabla(H, 2026, ['Modelo', '1T', '2T', '3T', '4T'], 'Último día de presentación, ejercicio 2026')}
<p>El cierre del ejercicio 2026 concentra casi todo en pocas semanas. Por orden de vencimiento:</p>
<ul>${enero(H, 2026, true)}</ul>
<p>Los resúmenes anuales tienen su página: ${H.a('modelo-390', 'modelo 390')} para el IVA, y el 190, el 180 y el 347 para retenciones, alquileres y operaciones con terceros.</p>
<h2>Calendario 2027</h2>
<p>Las fechas de los tres primeros trimestres coinciden con el ${H.src('aeatCal', 'calendario del contribuyente de 2027')} de la AEAT (Agencia Tributaria). Las del cuarto trimestre, en enero de 2028, aplican la misma regla.</p>
${tabla(H, 2027, ['Modelo', '1T', '2T', '3T', '4T'], 'Último día de presentación, ejercicio 2027')}
<!--mini:trimestre-->
<h2>Lista de control antes de presentar</h2>
<p>La mayoría de los errores del trimestre se evitan con media hora de revisión. Repasa esto antes de pulsar «firmar y enviar»:</p>
<ol>
<li><strong>Libros registro al día.</strong> Como autónomo en estimación directa llevas el libro de facturas expedidas y el de recibidas (art. 62 del ${H.src('riva', 'Reglamento del IVA')}), además de los libros del IRPF. Cada factura del trimestre debe estar anotada una sola vez.</li>
<li><strong>Numeración correlativa.</strong> Tus facturas emitidas siguen una serie sin huecos. Si anulaste una, emite una rectificativa en lugar de borrarla.</li>
<li><strong>Facturas recibidas válidas.</strong> Solo deduces IVA con factura a tu nombre y NIF (número de identificación fiscal), con la cuota desglosada. Un ticket de caja sin tus datos no vale.</li>
<li><strong>Gastos afectos.</strong> Quita lo personal. Para el coche, la regla de la afectación la explicamos en ${H.a('iva-autonomos', 'el IVA de los autónomos')}.</li>
<li><strong>Retenciones que te han hecho.</strong> Súmalas para el 130; tus clientes las declararán en su 111 y te llegará el dato en el certificado anual.</li>
<li><strong>Saldo a compensar.</strong> Copia el pendiente del 303 anterior en la casilla 110. Es el error que más dinero hace perder.</li>
<li><strong>Clientes de la UE.</strong> Comprueba el NIF-IVA de cada uno en el censo VIES (sistema europeo de intercambio de información sobre el IVA) y que tus importes del 303 coinciden con los del 349.</li>
<li><strong>Forma de pago.</strong> Si quieres domiciliar, presenta hasta el día 15 en los tres primeros trimestres; para el 303 del cuarto trimestre de 2026, hasta el ${H.date(H.M.plazo('303', 4, 2026).domiciliacion!)}.</li>
</ol>
<p>Necesitas certificado digital, DNI electrónico o Cl@ve para presentar en la sede electrónica. Guarda el justificante en PDF con el código seguro de verificación: es tu prueba de que presentaste en plazo.</p>
<h2>Si presentas tarde o no puedes pagar</h2>
<p>Presentar fuera de plazo por tu cuenta, sin requerimiento previo de Hacienda, no lleva sanción. Lleva un recargo por declaración extemporánea que aumenta con los meses de retraso y, pasado un tiempo, intereses de demora (art. 27 de la Ley General Tributaria, LGT). Si esperas a que la AEAT te requiera, la situación cambia: puede abrir un procedimiento sancionador por dejar de ingresar o por no presentar.</p>
<p>Si llegas al plazo sin dinero, presenta igualmente. Una autoliquidación presentada a tiempo sin ingreso no es infracción: la deuda pasa al periodo ejecutivo con sus recargos, pero evitas la sanción. También puedes pedir un aplazamiento o fraccionamiento al presentar. Ten en cuenta que la ley limita aplazar las retenciones y el IVA repercutido (art. 65 LGT), así que no cuentes con ello para el 111 o el 115.</p>
<p>Y si te equivocas en un modelo ya presentado, se corrige con una autoliquidación rectificativa. Si el error te favorecía, el ingreso adicional también lleva recargo, pero sin sanción.</p>
<h2>Lo que cambia en 2027</h2>
<p>El ${H.src('rdl43', 'Real Decreto-ley 43/2026')}, en vigor desde el 26 de noviembre de 2026 y ${H.src('convalida43', 'convalidado')} el 22 de diciembre, toca la declaración trimestral en tres puntos:</p>
<ul>
<li><strong>IVA anual opcional.</strong> Con un volumen de operaciones del año anterior de hasta ${H.eur(H.M.J(2027).iva.regimen_anual_limite!)}, puedes dejar el 303 trimestral y presentar una sola declaración anual. Pagas tres pagos a cuenta fijos, cargados por la AEAT en abril, julio y octubre. Se opta en marzo de 2027. Los detalles, en el ${H.a('modelo-303', 'modelo 303')}.</li>
<li><strong>130 más bajo.</strong> El pago fraccionado baja al ${H.pct(H.M.J(2027).irpf130.tipo_reducido!, 0)} si tu cifra de negocios del año anterior fue inferior a ${H.eur(H.M.J(2027).irpf130.tipo_reducido_cifra!)}.</li>
<li><strong>Dispensa del 130.</strong> No harás pagos fraccionados en 2027 si tu cifra de negocios no llega a ${H.eur(H.M.J(2027).irpf130.exencion_cifra!)} y tu última renta salió con una cuota diferencial negativa al menos igual a los pagos fraccionados hechos.</li>
</ul>
<p>Si optas por el IVA anual y además quedas dispensado del 130, tu trimestre puede reducirse a los modelos de retenciones, o a nada. El resto del ciclo, 111, 115 y 349, sigue igual.</p>`,
    faqs: (H) => [
      { q: '¿La declaración trimestral incluye siempre el modelo 130?', a: `No. El 130 no se presenta si en el año anterior al menos el ${H.pct(H.M.J(2026).irpf130.exencion_retencion, 0)} de tus ingresos de la actividad llevó retención, lo que pasa a muchos profesionales que solo facturan a empresas. Tampoco lo presentas si tributas en módulos: entonces es el 131. Desde 2027 habrá además una dispensa para cifras de negocio pequeñas con renta negativa.` },
      { q: '¿En la declaración trimestral el 111 vence el mismo día que el 303?', a: 'En los tres primeros trimestres sí: ambos vencen el día 20 del mes siguiente. En el cuarto trimestre no: el 111 y el 115 se presentan hasta el 20 de enero y el 303 y el 130 hasta el 30. Si te despistas con el plazo corto de enero, el recargo llega antes de lo que crees.' },
      { q: '¿Tengo que hacer la declaración trimestral si estoy de baja por enfermedad?', a: 'Sí. La incapacidad temporal no suspende tus obligaciones fiscales mientras sigas de alta en Hacienda. Presentas el 303 y el 130 con lo que hayas facturado, aunque sea cero. La prestación por incapacidad temporal no va al 130: tributa como rendimiento del trabajo en tu renta anual.' },
      { q: '¿Puedo hacer la declaración trimestral sin certificado digital?', a: 'Sí. Puedes identificarte con Cl@ve, el sistema de claves de la Administración, o con DNI electrónico. Otra opción es que un tercero con apoderamiento o colaboración social presente por ti. Sea cual sea el método, guarda el justificante con el código seguro de verificación.' },
      { q: '¿Qué ocurre si en la declaración trimestral olvido un modelo pero presento los demás?', a: 'Cada modelo es una obligación distinta. Si te olvidas, por ejemplo, del 115, preséntalo cuanto antes por tu cuenta: tendrá recargo por extemporaneidad, pero no sanción. Si lo detecta antes la AEAT, te enviará un requerimiento y puede sancionarte. Revisa la lista de tu perfil cada trimestre.' },
    ],
  },
  en: {
    slug: 'quarterly-vat-return-spain',
    nav: 'Quarterly returns',
    card: 'Which returns you file each quarter for your profile, and by when.',
    title: 'Quarterly VAT return 2026: forms, dates and checklist',
    description: 'Quarterly VAT return for autónomos, 2026 and 2027: which modelos you file together for your profile, full calendar, checklist and what happens if late.',
    h1: 'Quarterly returns: what you file and when',
    intro: 'Every three months a self-employed person (autónomo) in Spain files several forms (modelos) at once, not just the VAT one. Tick your profile in the tool and you will see this quarter’s list with its deadline.',
    resume: (H) => `<p>An autónomo’s quarterly return is a bundle of forms filed within the same window. At its centre is modelo 303, the VAT return (IVA). It usually comes with modelo 130, the advance payment of income tax (IRPF), unless at least ${H.pct(H.M.J(2026).irpf130.exencion_retencion, 0)} of your income the year before had tax withheld at source. If you pay salaries or professionals’ invoices with withholding you add modelo 111; if you rent premises, modelo 115; if you deal with businesses in other EU countries, modelo 349. The window runs from the 1st to the 20th of April, July and October. January closes the year: modelos 111 and 115 for Q4 are due on the 20th, modelos 303 and 130 on the 30th, and the annual summaries arrive at the same time. For Q4 2026, 30 January 2027 is a Saturday, so the 303 is due on ${H.date(H.M.plazo('303', 4, 2026).fin)}. From 2027 there will be an optional annual VAT scheme for the smallest businesses.</p>`,
    body: (H) => `<h2>Which forms go together for your profile</h2>
<p>Not every autónomo files the same thing. It depends on your VAT scheme, how you are taxed for income tax, and whether you have staff, premises or EU clients. This table sums up the usual profiles:</p>
${H.table(['Profile', 'Every quarter', 'Also in January and February'], [
  ['Professional on direct assessment, no staff or premises', '303 and 130', '390, plus 347 if it applies'],
  [`Professional with ${H.pct(H.M.J(2026).irpf130.exencion_retencion, 0)} or more of income withheld`, '303', '390, plus 347 if it applies'],
  ['Autónomo with staff or paying professionals', '303, 130 and 111', '390, 190, plus 347 if it applies'],
  ['Autónomo renting premises or an office', '303, 130 and 115', '390, 180, plus 347 if it applies'],
  ['Autónomo selling to EU businesses', '303, 130 and 349', '390, plus 347 if it applies'],
  ['Shop on módulos (flat-rate scheme)', '303 and 131', 'Neither 390 nor 347, with exceptions'],
  ['Retailer under the equivalence surcharge', '130 or 131, no 303 for that activity', 'No VAT forms'],
  ['VAT-exempt activity (doctor, regulated school)', '130', 'No VAT forms'],
], 'Usual forms by profile; the tool above combines them', ['l', 'l', 'l'])}
<p>A few rules explain the table. Modelo 130 drops out if at least ${H.pct(H.M.J(2026).irpf130.exencion_retencion, 0)} of your income last year had tax withheld (article 109 of the ${H.src('rirpf', 'Income Tax Regulation')}). You file ${H.a('modelo-111', 'modelo 111')} because you withhold from others, not because others withhold from you. ${H.a('modelo-349', 'Modelo 349')} is only filed for periods with intra-EU transactions: a quarter with none means no 349. Modelos 303 and 130, by contrast, are filed even when they come to zero.</p>
<h2>Quarterly return calendar for 2026</h2>
<p>The dates follow each form’s rule, moved to the next working day when the last day is a Saturday, Sunday or national holiday (${H.src('ley39', 'article 30.5 of Act 39/2015')}). Modelos 111 and 115 for Q4 fall due before the 303, because their January window ends on the 20th.</p>
${tabla(H, 2026, ['Modelo', 'Q1', 'Q2', 'Q3', 'Q4'], 'Last filing day, tax year 2026')}
<p>Closing tax year 2026 packs almost everything into a few weeks. In order of deadline:</p>
<ul>${enero(H, 2026, false)}</ul>
<p>The annual summaries have their own pages: ${H.a('modelo-390', 'modelo 390')} for VAT, and modelos 190, 180 and 347 for withholding, rents and dealings with third parties.</p>
<h2>2027 calendar</h2>
<p>The dates for the first three quarters match the ${H.src('aeatCal', '2027 taxpayer calendar')} of the tax agency (AEAT, Agencia Tributaria). The Q4 dates, in January 2028, apply the same rule.</p>
${tabla(H, 2027, ['Modelo', 'Q1', 'Q2', 'Q3', 'Q4'], 'Last filing day, tax year 2027 (worked out with the rule)')}
<!--mini:trimestre-->
<h2>Checklist before you file</h2>
<p>Most quarterly mistakes can be avoided with half an hour of checks. Go through this before you press «firmar y enviar» (sign and send):</p>
<ol>
<li><strong>Record books up to date.</strong> On direct assessment you keep a book of invoices issued and one of invoices received (article 62 of the ${H.src('riva', 'VAT Regulation')}), plus the income tax books. Each invoice of the quarter is entered once.</li>
<li><strong>Sequential numbering.</strong> Your invoices follow a series with no gaps. If you cancelled one, issue a corrective invoice instead of deleting it.</li>
<li><strong>Valid purchase invoices.</strong> You only deduct VAT with an invoice in your name and tax number (NIF), with the VAT shown separately. A till receipt without your details does not count.</li>
<li><strong>Business expenses only.</strong> Remove anything personal. For the car, the allocation rule is explained in ${H.a('iva-autonomos', 'VAT for the self-employed')}.</li>
<li><strong>Tax withheld from you.</strong> Add it up for the 130; your clients report it on their 111 and send you an annual certificate.</li>
<li><strong>Balance carried forward.</strong> Copy the pending amount from the previous 303 into box 110. It is the mistake that costs the most money.</li>
<li><strong>EU clients.</strong> Check each client’s VAT number in VIES (the EU VAT information exchange system) and that the amounts on your 303 match those on your 349.</li>
<li><strong>Payment method.</strong> To pay by direct debit, file by the 15th in the first three quarters; for the Q4 2026 modelo 303, by ${H.date(H.M.plazo('303', 4, 2026).domiciliacion!)}.</li>
</ol>
<p>You need a digital certificate, electronic ID card or Cl@ve to file on the AEAT website. Keep the PDF receipt with its secure verification code: it proves you filed on time.</p>
<h2>If you file late or cannot pay</h2>
<p>Filing late of your own accord, before the agency asks, carries no penalty. It carries a late-filing surcharge that grows with the months of delay and, after a while, late-payment interest (article 27 of the General Tax Act, LGT). If you wait until the AEAT sends a formal request, things change: it can open penalty proceedings for unpaid tax or for not filing.</p>
<p>If the deadline arrives and you have no money, file anyway. A return filed on time without payment is not an offence: the debt moves into enforcement with its surcharges, but you avoid the penalty. You can also ask to defer or split the payment when you file. Bear in mind that the law restricts deferring withholding and VAT charged to clients (article 65 LGT), so do not count on it for modelos 111 or 115.</p>
<p>If you make a mistake on a form already filed, you fix it with a corrective return (autoliquidación rectificativa). If the error was in your favour, the extra payment also carries a surcharge, but no penalty.</p>
<h2>What changes in 2027</h2>
<p>${H.src('rdl43', 'Royal Decree-law 43/2026')}, in force since 26 November 2026 and ${H.src('convalida43', 'ratified')} on 22 December, affects the quarterly cycle in three ways:</p>
<ul>
<li><strong>Optional annual VAT.</strong> With turnover the year before of up to ${H.eur(H.M.J(2027).iva.regimen_anual_limite!)}, you can drop the quarterly 303 and file a single annual return. You make three fixed advance payments, debited by the AEAT in April, July and October. The option is made in March 2027. Details on the ${H.a('modelo-303', 'modelo 303')} page.</li>
<li><strong>Lower modelo 130.</strong> The instalment rate falls to ${H.pct(H.M.J(2027).irpf130.tipo_reducido!, 0)} if your turnover the year before was under ${H.eur(H.M.J(2027).irpf130.tipo_reducido_cifra!)}.</li>
<li><strong>No modelo 130 for some.</strong> You make no instalments in 2027 if your turnover is below ${H.eur(H.M.J(2027).irpf130.exencion_cifra!)} and your last income tax return showed a negative balance at least equal to the instalments paid.</li>
</ul>
<p>If you opt for annual VAT and are also exempt from the 130, your quarter may shrink to the withholding forms, or to nothing. The rest of the cycle, modelos 111, 115 and 349, stays the same.</p>`,
    faqs: (H) => [
      { q: 'Does the quarterly return always include modelo 130?', a: `No. You do not file the 130 if at least ${H.pct(H.M.J(2026).irpf130.exencion_retencion, 0)} of your business income last year had tax withheld, which is common for professionals who only invoice companies. Nor do you file it on módulos: then it is modelo 131. From 2027 there is also an exemption for small turnovers with a negative income tax result.` },
      { q: 'Is modelo 111 due on the same day as the 303 in the quarterly cycle?', a: 'In the first three quarters, yes: both are due on the 20th of the following month. In Q4, no: modelos 111 and 115 are due by 20 January and modelos 303 and 130 by the 30th. Miss the shorter January window and the surcharge arrives sooner than you expect.' },
      { q: 'Do I still file quarterly returns while on sick leave?', a: 'Yes. Temporary incapacity does not suspend your tax obligations while you remain registered with the tax agency. You file the 303 and the 130 with whatever you invoiced, even zero. The sick-leave benefit does not go on the 130: it is taxed as employment income in your annual income tax return.' },
      { q: 'Can I file my quarterly returns without a digital certificate?', a: 'Yes. You can identify yourself with Cl@ve, the government login system, or an electronic ID card. Another option is for a third party with a power of attorney or a collaboration agreement with the AEAT to file for you. Whatever the method, keep the receipt with its secure verification code.' },
      { q: 'What if I forget one form in the quarterly return but file the others?', a: 'Each form is a separate obligation. If you forget, say, modelo 115, file it as soon as you can on your own initiative: it will carry a late-filing surcharge, but no penalty. If the AEAT spots it first, it will send a formal request and may impose a penalty. Review your profile’s list every quarter.' },
    ],
  },
});
