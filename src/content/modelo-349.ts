import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

// Hipótesis de los ejemplos (no son valores legales).
const DISENO = 12_000; // servicios de un diseñador a clientes de Francia y Alemania en el trimestre
const DISENO_MAX = 10_000; // su trimestre más alto de los cuatro anteriores
const TIENDA = 60_000; // ventas de una tienda online a empresas de Portugal en un trimestre de campaña
const SAAS = 3_000; // base de suscripciones de software compradas a un proveedor irlandés en el trimestre

const ej = (H: Helpers) => {
  const j = H.M.J(2026);
  return {
    lim: H.eur(j.m349.mensual),
    p1: H.M.periodicidad349(DISENO, DISENO_MAX),
    p2: H.M.periodicidad349(TIENDA, DISENO_MAX),
    saasIva: SAAS * j.iva.general,
  };
};
const d = (H: Helpers, t: 1 | 2 | 3 | 4, a: 2026 | 2027) => H.date(H.M.plazo('349', t, a).fin);

export default defineGuide({
  id: 'modelo-349',
  group: 'iva',
  order: 50,
  mini: 'm349',
  tool: 'mini',
  related: ['iva-autonomos', 'modelo-303', 'modelo-036', 'home'],
  sources: ['riva', 'liva', 'aeat303', 'ley39', 'aeatCal'],
  es: {
    slug: 'modelo-349',
    nav: 'Modelo 349 (ventas a la UE)',
    card: 'Operaciones con empresas de la UE: claves, periodicidad y plazos.',
    title: 'Modelo 349 2026: operaciones intracomunitarias y plazos',
    description: 'Modelo 349 en 2026: qué operaciones con empresas de la UE declaras, alta en el ROI con el 036, trimestral o mensual, plazos de 2026 y 2027 y casillas del 303.',
    h1: 'Modelo 349: tus operaciones con empresas de la UE',
    intro: 'Si vendes bienes, prestas servicios o compras a empresas de otros países de la Unión Europea, la Agencia Tributaria (AEAT) quiere la lista de esas operaciones en el modelo 349. Comprueba con la herramienta si te toca cada trimestre o cada mes.',
    resume: (H) => {
      const e = ej(H);
      return `<p>El modelo 349 es la declaración recapitulativa de operaciones intracomunitarias. No se paga nada con él: es una lista, cliente por cliente y proveedor por proveedor, de las operaciones con empresas de otros Estados de la UE. Entran las entregas de bienes, los servicios que prestas a empresas de la UE, las compras de bienes a proveedores de la UE y los servicios que te prestan, como una suscripción de software facturada desde Irlanda. Para operar así tienes que estar en el registro de operadores intracomunitarios (ROI), que se pide con el modelo 036. La regla es mensual, pero lo presentas cada trimestre si tus entregas de bienes y servicios declarables no superan ${e.lim} ni en el trimestre ni en ninguno de los cuatro anteriores; es el caso de casi todos los autónomos. El plazo es del 1 al 20 del mes siguiente, y el del cuarto trimestre hasta el 30 de enero: para 2026, el ${d(H, 4, 2026)}. Solo se presenta en los periodos con operaciones, y sus importes deben cuadrar con el 303.</p>`;
    },
    body: (H) => {
      const e = ej(H);
      return `<h2>Qué operaciones van al modelo 349</h2>
<p>Los artículos 78 a 81 del ${H.src('riva', 'Reglamento del IVA')} regulan esta declaración. Cada operación se identifica con una clave. Las que usa un autónomo son estas:</p>
${H.table(['Clave', 'Operación', 'Ejemplo'], [
  ['E', 'Entregas intracomunitarias de bienes, exentas (art. 25 LIVA)', 'Una carpintera vende muebles a una tienda de Lyon'],
  ['A', 'Adquisiciones intracomunitarias de bienes', 'Compras material a un mayorista de Italia'],
  ['S', 'Servicios prestados a empresas de la UE', 'Un programador factura a una startup de Berlín'],
  ['I', 'Servicios recibidos de empresas de la UE', 'Pagas publicidad o software facturados desde Irlanda'],
  ['T', 'Operaciones triangulares', 'Compras en un país de la UE y envías directamente a un cliente de otro'],
], 'Claves más habituales del modelo 349', ['l', 'l', 'l'])}
<p>No van al 349 las ventas a particulares de la UE ni los servicios digitales a consumidores, que siguen otras reglas y, por encima del umbral europeo, la ventanilla única (OSS). Tampoco las exportaciones e importaciones con países de fuera de la UE. Las reglas sobre cuándo una operación lleva IVA español las explicamos en ${H.a('iva-autonomos', 'el IVA de los autónomos')}.</p>
<p>El 349 pesa más de lo que parece. Desde 2020, para que una entrega intracomunitaria de bienes esté exenta, tu cliente tiene que tener un NIF-IVA válido y tú tienes que declararla correctamente en el 349 (art. 25 de la ${H.src('liva', 'Ley 37/1992 del IVA')}). Si no la declaras, la AEAT puede negar la exención y reclamarte el IVA.</p>
<h2>Antes de empezar: el ROI y el VIES</h2>
<p>Para facturar sin IVA a una empresa de la UE, o para que un proveedor de la UE te facture sin IVA, necesitas un NIF-IVA: tu NIF con el prefijo ES, que se obtiene al darte de alta en el registro de operadores intracomunitarios (ROI). Lo pides con el ${H.a('modelo-036', 'modelo 036')}, en la casilla de solicitud de alta en el ROI, explicando las operaciones que vas a hacer. La AEAT puede tardar en resolver; pídelo con tiempo, antes de la primera factura.</p>
<p>Una vez dado de alta, apareces en el VIES (sistema de intercambio de información sobre el IVA), la base de datos europea en la que tus clientes comprueban tu número. Haz tú lo mismo con cada cliente antes de facturarle sin IVA y guarda una captura de la consulta: si su número no es válido, la operación lleva IVA español.</p>
<h2>¿Trimestral o mensual?</h2>
<p>La periodicidad por defecto es mensual. Presentas trimestralmente cuando el importe total de las entregas de bienes y prestaciones de servicios que deben declararse no supera ${e.lim} ni en el trimestre de referencia ni en ninguno de los cuatro trimestres naturales anteriores (art. 81 RIVA). La opción anual que existía antes desapareció en 2020.</p>
${H.table(['Caso', 'Trimestre actual', 'Máximo de los 4 anteriores', 'Periodicidad'], [
  ['Diseñador con clientes en Francia y Alemania', H.eur(DISENO), H.eur(DISENO_MAX), e.p1 === 'mensual' ? 'Mensual' : 'Trimestral'],
  ['Tienda online en campaña de Navidad', H.eur(TIENDA), H.eur(DISENO_MAX), e.p2 === 'mensual' ? 'Mensual' : 'Trimestral'],
], `Límite: ${e.lim} por trimestre, calculado con el motor del simulador`, ['l', 'r', 'r', 'l'])}
<p>Si superas el límite a mitad de trimestre, pasas a la declaración mensual a partir del mes en que lo superas, y los meses ya transcurridos del trimestre se incluyen en esa primera declaración mensual. Volverás al trimestre cuando pasen cuatro trimestres seguidos por debajo del límite.</p>
<!--mini:m303-->
<h2>Plazos del modelo 349 en 2026 y 2027</h2>
<p>Se presenta durante los veinte primeros días naturales del mes siguiente al periodo, salvo el último periodo del año, que va hasta el 30 de enero. Si el último día es sábado, domingo o festivo, pasa al primer día hábil (${H.src('ley39', 'art. 30.5 de la Ley 39/2015')}).</p>
${H.table(['Trimestre', 'Ejercicio 2026', 'Ejercicio 2027'], [
  ['1T', d(H, 1, 2026), d(H, 1, 2027)],
  ['2T', d(H, 2, 2026), d(H, 2, 2027)],
  ['3T', d(H, 3, 2026), d(H, 3, 2027)],
  ['4T', d(H, 4, 2026), d(H, 4, 2027)],
], 'Último día para el 349 trimestral; 2027 aplica la regla, sin calendario oficial aún', ['l', 'r', 'r'])}
<p>Si en un periodo no tienes ninguna operación intracomunitaria, no presentas nada: no existe un 349 «a cero». El ${H.src('aeatCal', 'calendario del contribuyente')} recoge también los plazos mensuales.</p>
<h2>Cómo cuadra el 349 con tu modelo 303</h2>
<p>La AEAT compara ambos modelos cada periodo. Las operaciones con clave E y S aparecen en el ${H.a('modelo-303', 'modelo 303')} en la casilla 59, la de entregas intracomunitarias de bienes y servicios. Las de clave A e I se autorrepercuten en las casillas 10 y 11 y, si son deducibles, se deducen en las casillas 36 y 37.</p>
<p>Ejemplo: en un trimestre pagas ${H.eur(SAAS)} de suscripciones de software a un proveedor irlandés. En tu 303 declaras ${H.eur(SAAS)} de base y ${H.eur(e.saasIva)} de cuota en las casillas 10 y 11, y deduces lo mismo en las casillas 36 y 37. El efecto en el resultado es cero, pero la operación existe: va a tu 349 con clave I y el NIF-IVA del proveedor. Muchos autónomos se olvidan de este caso porque no les cuesta nada en el 303.</p>
<p>Si una operación cambia después, por una devolución de mercancía o un abono, la rectificación se declara en el 349 del periodo en que se produce, en el apartado de rectificaciones, indicando el periodo original.</p>
<h2>Si se te olvida</h2>
<p>El 349 es una declaración informativa: no presentarlo o hacerlo con datos falsos o incompletos es una infracción que se sanciona por cada dato u operador omitido, con mínimos y máximos, y con reducción si lo presentas tarde por tu cuenta (art. 198 y 199 de la Ley General Tributaria). Más grave es la consecuencia en el IVA: sin 349 correcto, la exención de tus entregas de bienes queda en el aire.</p>`;
    },
    faqs: (H) => [
      { q: '¿El modelo 349 se presenta si un trimestre no he tenido clientes de la UE?', a: 'No. El 349 solo se presenta en los periodos en los que hay alguna operación intracomunitaria que declarar. Si este trimestre todas tus ventas y compras han sido en España o fuera de la UE, no lo presentas. Ojo con las compras: una suscripción de software facturada desde otro país de la UE ya obliga a presentarlo.' },
      { q: '¿El modelo 349 incluye las compras de servicios a empresas de la UE?', a: 'Sí, con la clave I. Si una empresa de otro país de la UE te presta un servicio y tú eres quien declara el IVA por inversión del sujeto pasivo, la operación va a tu 349 con el NIF-IVA del proveedor. Es habitual con plataformas de publicidad, alojamiento web o herramientas de software.' },
      { q: '¿Cuánto tarda el alta en el ROI para el modelo 349?', a: 'No hay un plazo fijo que puedas dar por hecho. Presentas el 036 marcando la solicitud de alta en el registro de operadores intracomunitarios y la AEAT puede revisar tu actividad antes de concederla. Mientras no estés de alta, no deberías facturar sin IVA a empresas de la UE. Pídelo en cuanto sepas que tendrás clientes de otros países.' },
      { q: '¿Puedo presentar el modelo 349 una vez al año?', a: `No. La periodicidad anual se suprimió en 2020. Hoy el 349 es mensual por regla general y trimestral cuando tus entregas de bienes y servicios declarables no superan ${H.eur(H.M.J(2026).m349.mensual)} ni en el trimestre ni en los cuatro anteriores. Si tu actividad con la UE es pequeña, lo normal es que sea trimestral.` },
      { q: '¿Qué pasa en el modelo 349 si mi cliente de la UE no está en el VIES?', a: 'Entonces, a efectos fiscales, no lo tratas como empresa de la UE: la operación no es intracomunitaria, lleva IVA español y no va al 349. Comprueba siempre el número en el VIES antes de facturar y guarda la consulta. Si facturas sin IVA a un número no válido, la AEAT puede reclamarte el impuesto.' },
    ],
  },
  en: {
    slug: 'modelo-349-eu-sales-return',
    nav: 'Modelo 349 (EU sales)',
    card: 'Transactions with EU businesses: codes, frequency and deadlines.',
    title: 'Modelo 349 2026: EU sales and purchases return, deadlines',
    description: 'Modelo 349 in 2026: which dealings with EU businesses you report, ROI registration on modelo 036, quarterly or monthly, 2026 and 2027 deadlines and 303 boxes.',
    h1: 'Modelo 349: your transactions with EU businesses',
    intro: 'If you sell goods, supply services or buy from businesses in other EU countries, the tax agency (AEAT, Agencia Tributaria) wants the list of those transactions on modelo 349. Check with the tool whether you file it every quarter or every month.',
    resume: (H) => {
      const e = ej(H);
      return `<p>Modelo 349 is the recapitulative statement of intra-community transactions (EC Sales List). Nothing is paid with it: it lists, client by client and supplier by supplier, your dealings with businesses in other EU member states. It covers supplies of goods, services you provide to EU businesses, goods you buy from EU suppliers and services they supply to you, such as a software subscription billed from Ireland. To trade like this you must be on the register of intra-community operators (ROI), which you request on modelo 036. Monthly filing is the rule, but you file quarterly if your reportable supplies of goods and services do not exceed ${e.lim} in the quarter or in any of the previous four; that covers almost every autónomo. The window runs from the 1st to the 20th of the following month, and Q4 until 30 January: for 2026, ${d(H, 4, 2026)}. You only file for periods with transactions, and the amounts must match your 303.</p>`;
    },
    body: (H) => {
      const e = ej(H);
      return `<h2>Which transactions go on modelo 349</h2>
<p>Articles 78 to 81 of the ${H.src('riva', 'VAT Regulation')} govern this return. Each transaction is identified by a code (clave). These are the ones an autónomo uses:</p>
${H.table(['Code', 'Transaction', 'Example'], [
  ['E', 'Intra-community supplies of goods, exempt (article 25 LIVA)', 'A carpenter sells furniture to a shop in Lyon'],
  ['A', 'Intra-community acquisitions of goods', 'You buy materials from an Italian wholesaler'],
  ['S', 'Services supplied to EU businesses', 'A developer invoices a Berlin startup'],
  ['I', 'Services received from EU businesses', 'You pay for advertising or software billed from Ireland'],
  ['T', 'Triangular transactions', 'You buy in one EU country and ship straight to a client in another'],
], 'Most common modelo 349 codes', ['l', 'l', 'l'])}
<p>Sales to private individuals in the EU and digital services to consumers do not go on the 349: they follow other rules and, above the EU threshold, the One Stop Shop (OSS). Nor do exports and imports with countries outside the EU. When a transaction carries Spanish VAT is explained in ${H.a('iva-autonomos', 'VAT for the self-employed')}.</p>
<p>The 349 matters more than it seems. Since 2020, for an intra-community supply of goods to be exempt, your client must have a valid EU VAT number and you must report the supply correctly on the 349 (article 25 of the ${H.src('liva', 'VAT Act 37/1992')}). If you do not, the AEAT can deny the exemption and claim the VAT from you.</p>
<h2>Before you start: ROI and VIES</h2>
<p>To invoice an EU business without VAT, or for an EU supplier to invoice you without VAT, you need an EU VAT number: your tax number (NIF) with the ES prefix, which you obtain by registering on the ROI. You request it on ${H.a('modelo-036', 'modelo 036')}, ticking the box to join the ROI and describing the transactions you plan. The AEAT may take time to decide, so apply early, before your first invoice.</p>
<p>Once registered, you appear in VIES (the VAT information exchange system), the EU database where your clients check your number. Do the same for each client before invoicing without VAT and keep a screenshot of the check: if their number is not valid, the transaction carries Spanish VAT.</p>
<h2>Quarterly or monthly?</h2>
<p>The default is monthly. You file quarterly when the total of reportable supplies of goods and services does not exceed ${e.lim} in the reference quarter or in any of the previous four calendar quarters (article 81 RIVA). The annual option that used to exist disappeared in 2020.</p>
${H.table(['Case', 'Current quarter', 'Highest of previous 4', 'Frequency'], [
  ['Designer with clients in France and Germany', H.eur(DISENO), H.eur(DISENO_MAX), e.p1 === 'mensual' ? 'Monthly' : 'Quarterly'],
  ['Online shop in the Christmas season', H.eur(TIENDA), H.eur(DISENO_MAX), e.p2 === 'mensual' ? 'Monthly' : 'Quarterly'],
], `Limit: ${e.lim} per quarter, worked out with the calculator engine`, ['l', 'r', 'r', 'l'])}
<p>If you pass the limit mid-quarter, you switch to monthly returns from the month in which you pass it, and the months already elapsed in the quarter go into that first monthly return. You go back to quarterly once four quarters in a row stay below the limit.</p>
<!--mini:m303-->
<h2>Modelo 349 deadlines for 2026 and 2027</h2>
<p>It is filed within the first twenty calendar days of the month after the period, except the last period of the year, which runs until 30 January. If the last day is a Saturday, Sunday or public holiday, it moves to the next working day (${H.src('ley39', 'article 30.5 of Act 39/2015')}).</p>
${H.table(['Quarter', 'Tax year 2026', 'Tax year 2027'], [
  ['Q1', d(H, 1, 2026), d(H, 1, 2027)],
  ['Q2', d(H, 2, 2026), d(H, 2, 2027)],
  ['Q3', d(H, 3, 2026), d(H, 3, 2027)],
  ['Q4', d(H, 4, 2026), d(H, 4, 2027)],
], 'Last day for the quarterly 349; 2027 applies the rule, with no official calendar yet', ['l', 'r', 'r'])}
<p>If you had no intra-community transaction in a period, you file nothing: there is no nil 349. The ${H.src('aeatCal', 'taxpayer calendar')} also lists the monthly deadlines.</p>
<h2>How the 349 ties in with your modelo 303</h2>
<p>The AEAT compares both forms every period. Transactions with codes E and S appear on ${H.a('modelo-303', 'modelo 303')} in box 59, intra-community supplies of goods and services. Those with codes A and I are self-assessed in boxes 10 and 11 and, if deductible, deducted in boxes 36 and 37.</p>
<p>Example: in one quarter you pay ${H.eur(SAAS)} for software subscriptions to an Irish supplier. On your 303 you enter ${H.eur(SAAS)} of base and ${H.eur(e.saasIva)} of VAT in boxes 10 and 11, and deduct the same in boxes 36 and 37. The effect on the result is nil, but the transaction exists: it goes on your 349 with code I and the supplier’s VAT number. Many autónomos forget this case because it costs them nothing on the 303.</p>
<p>If a transaction changes later, through returned goods or a credit note, the correction is reported on the 349 for the period in which it happens, in the corrections section, stating the original period.</p>
<h2>If you forget it</h2>
<p>The 349 is an informative return: failing to file it, or filing false or incomplete data, is an offence penalised per item or operator left out, with minimums and maximums, and reduced if you file late of your own accord (article 198 and article 199 of the General Tax Act). The VAT consequence is more serious: without a correct 349, the exemption on your supplies of goods is in doubt.</p>`;
    },
    faqs: (H) => [
      { q: 'Do I file modelo 349 for a quarter with no EU clients?', a: 'No. The 349 is only filed for periods with at least one intra-community transaction to report. If all your sales and purchases this quarter were in Spain or outside the EU, you do not file it. Watch your purchases, though: a software subscription billed from another EU country is already enough to require it.' },
      { q: 'Does modelo 349 include services bought from EU businesses?', a: 'Yes, under code I. If a business in another EU country supplies you a service and you account for the VAT under the reverse charge, the transaction goes on your 349 with the supplier’s VAT number. This is common with advertising platforms, web hosting and software tools.' },
      { q: 'How long does ROI registration for modelo 349 take?', a: 'There is no fixed period you can rely on. You file modelo 036 requesting registration on the register of intra-community operators, and the AEAT may review your activity before granting it. Until you are registered, you should not invoice EU businesses without VAT. Apply as soon as you know you will have clients in other countries.' },
      { q: 'Can I file modelo 349 once a year?', a: `No. Annual filing was abolished in 2020. Today the 349 is monthly as a rule and quarterly when your reportable supplies of goods and services do not exceed ${H.eur(H.M.J(2026).m349.mensual)} in the quarter or the previous four. If your EU business is small, quarterly is the usual outcome.` },
      { q: 'What happens with modelo 349 if my EU client is not in VIES?', a: 'Then, for tax purposes, you do not treat it as an EU business: the transaction is not intra-community, it carries Spanish VAT and it does not go on the 349. Always check the number in VIES before invoicing and keep the result. If you invoice without VAT to an invalid number, the AEAT can claim the tax from you.' },
    ],
  },
});
