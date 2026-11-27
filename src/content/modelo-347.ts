import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';
import { P } from '../lib/engine/params';
// Seuil du menu, sans les centimes (testeurs du tour 07 : le 347 introuvable sans son numéro).
const UMBRAL = Math.floor(P.anios['2026'].m347.umbral);

// Año de ejemplo de una pequeña agencia de eventos en estimación directa (hipótesis, bases sin IVA).
const CLIENTE_HOTEL = [1_300, 1_300, 0, 2_600]; // bases facturadas a un hotel por trimestre
const CLIENTE_TIENDA = 2_300; // base facturada en el año a una tienda
const CLIENTE_BODEGA = 2_600; // base facturada en el año a una bodega
const PROVEEDOR_IMPRENTA = 2_700; // base de las compras a una imprenta
const ASESORA = 4_000; // base de las facturas de una asesora fiscal con retención
const EFECTIVO = 6_500; // cobrado en metálico a un mismo cliente en el año

const ej = (H: Helpers) => {
  const iva = H.M.J(2026).iva.general;
  const con = (b: number) => b * (1 + iva);
  const hotelT = H.M.trimestres347(CLIENTE_HOTEL.map(con));
  const filas = [
    { n: 'hotel', base: CLIENTE_HOTEL.reduce((s, x) => s + x, 0), total: hotelT.total },
    { n: 'tienda', base: CLIENTE_TIENDA, total: con(CLIENTE_TIENDA) },
    { n: 'bodega', base: CLIENTE_BODEGA, total: con(CLIENTE_BODEGA) },
    { n: 'imprenta', base: PROVEEDOR_IMPRENTA, total: con(PROVEEDOR_IMPRENTA) },
  ].map((f) => ({ ...f, r: H.M.en347(f.total) }));
  return {
    iva, hotelT, filas,
    f: Object.fromEntries(filas.map((x) => [x.n, x])) as Record<string, (typeof filas)[number]>,
    umbral: H.M.J(2026).m347.umbral,
    efectivoLimite: H.M.J(2026).m347.efectivo,
    efectivo: H.M.efectivo347(EFECTIVO),
    asesoraTotal: con(ASESORA),
    p: H.M.plazo('347', 0, 2026),
  };
};

export default defineGuide({
  id: 'modelo-347',
  group: 'retenciones',
  order: 50,
  mini: 'm347',
  tool: 'mini',
  related: ['modelo-390', 'modelo-190', 'modelo-349', 'home'],
  sources: ['rgat', 'aeat347', 'liva', 'aeatCal', 'ley39'],
  es: {
    slug: 'modelo-347',
    nav: `Modelo 347: clientes o proveedores de más de ${UMBRAL} €`,
    card: 'Clientes y proveedores por encima del umbral anual: quién entra y cuándo.',
    title: 'Modelo 347 2026: operaciones con terceros, umbral y plazo',
    description: 'Modelo 347 de 2026: el umbral anual con IVA por cliente o proveedor, qué se excluye, desglose por trimestres, efectivo, quién no lo presenta y el plazo de 2027.',
    h1: 'Modelo 347: tus operaciones con terceros en el año',
    intro: 'El modelo 347 cuenta a Hacienda con qué clientes y proveedores superaste un umbral de operaciones en el año. Comprueba abajo si un cliente o proveedor concreto entra.',
    resume: (H) => {
      const { umbral, efectivoLimite, p } = ej(H);
      return `<p>El modelo 347 es la declaración anual de operaciones con terceras personas. La presenta el autónomo o la empresa que, en el año natural, haya hecho con un mismo cliente o proveedor operaciones por más de ${H.eur(umbral, 2)}, IVA incluido (el impuesto sobre el valor añadido). Se suma todo lo facturado a ese tercero o recibido de él, y se declara su NIF (número de identificación fiscal), su nombre, el total anual y el desglose por trimestres. No entran las operaciones que ya constan en otros modelos: facturas con retención de IRPF, el impuesto sobre la renta (van al 190 o al 180), operaciones intracomunitarias (349), importaciones y exportaciones. Los cobros en metálico de un mismo cliente por encima de ${H.eur(efectivoLimite)} se declaran aparte. No lo presentan quienes llevan los libros por el Suministro Inmediato de Información (SII), los que solo tributan en módulos (salvo por las operaciones que facturan) ni quienes no superan el umbral con nadie. El 347 de 2026 se presenta en febrero de 2027; el 28 es domingo y el plazo acaba el ${H.date(p.fin)}.</p>`;
    },
    body: (H) => {
      const { iva, hotelT, f, umbral, efectivoLimite, efectivo, asesoraTotal, p } = ej(H);
      const si = (x: { r: { declara: boolean } }) => (x.r.declara ? 'Sí' : 'No');
      return `<h2>El umbral se mide con IVA y por tercero</h2>
<p>El ${H.src('rgat', 'art. 33 del Reglamento general de gestión e inspección tributaria')} fija el umbral en ${H.eur(umbral, 2)} por persona o entidad y año. Dos detalles cambian el resultado. Primero, se cuenta el importe total con IVA, no la base. Segundo, se suman ventas por un lado y compras por otro: un tercero que es a la vez cliente y proveedor puede aparecer dos veces, una por cada clave.</p>
<p>Ejemplo de una pequeña agencia de eventos, con el IVA general del ${H.pct(iva, 0)}:</p>
${H.table(['Tercero', 'Base del año', 'Total con IVA', '¿Va al 347?'], [
  ['Hotel (cliente)', H.eur(f.hotel.base), H.eur(f.hotel.total, 2), si(f.hotel)],
  ['Tienda (cliente)', H.eur(f.tienda.base), H.eur(f.tienda.total, 2), si(f.tienda)],
  ['Bodega (cliente)', H.eur(f.bodega.base), H.eur(f.bodega.total, 2), si(f.bodega)],
  ['Imprenta (proveedor)', H.eur(f.imprenta.base), H.eur(f.imprenta.total, 2), si(f.imprenta)],
  ['Asesora fiscal con retención (proveedor)', H.eur(ASESORA), H.eur(asesoraTotal, 2), 'No, ya está en el 190'],
], `Umbral del 347: ${H.eur(umbral, 2)} con IVA`, ['l', 'r', 'r', 'l'])}
<p>La bodega muestra la trampa habitual: su base, ${H.eur(f.bodega.base)}, queda por debajo del umbral, pero con IVA llega a ${H.eur(f.bodega.total, 2)} y entra. La tienda, en cambio, se queda a ${H.eur(f.tienda.r.margen, 2)} del límite.</p>
<h2>El desglose por trimestres</h2>
<p>Además del total anual, el 347 pide el importe de cada trimestre natural. Para el hotel del ejemplo:</p>
${H.table(['1T', '2T', '3T', '4T', 'Total'], [[...hotelT.trimestres.map((x) => H.eur(x, 2)), H.eur(hotelT.total, 2)]], 'Operaciones con el hotel, IVA incluido', ['r', 'r', 'r', 'r', 'r'])}
<p>El trimestre de cada operación sigue la fecha de la factura según tus libros registro. Si aplicas el régimen especial del criterio de caja del IVA, las operaciones afectadas se declaran también por el importe cobrado o pagado en el año, con una marca propia. Cuadra cada trimestre con tus ${H.a('modelo-303', 'modelos 303')}: la AEAT puede comparar ambos.</p>
<h2>Qué operaciones se quedan fuera</h2>
<ul>
<li><strong>Las que tienen retención de IRPF:</strong> facturas de profesionales que ya figuran en el ${H.a('modelo-190', 'modelo 190')} y alquileres de locales con retención, en el ${H.a('modelo-180', 'modelo 180')}. Un alquiler exento de retención sí entra, si supera el umbral. Si eres tú el casero de un local, la regla es distinta: incluyes al inquilino con la referencia catastral del local.</li>
<li><strong>Las intracomunitarias:</strong> entregas y adquisiciones de bienes y servicios con empresas de otros países de la UE van en el ${H.a('modelo-349', 'modelo 349')}.</li>
<li><strong>Importaciones y exportaciones</strong>, que ya constan en la aduana.</li>
<li><strong>Las adquisiciones fuera de tu actividad</strong> y las operaciones por las que no tienes que expedir factura.</li>
</ul>
<p>La lista completa está en el art. 33.2 del Reglamento y en la página de la ${H.src('aeat347', 'Agencia Tributaria sobre excluidos del 347')}.</p>
<h2>Cobros en efectivo</h2>
<p>Si un mismo cliente te paga en metálico más de ${H.eur(efectivoLimite)} en el año, lo declaras aparte, con su importe, además de la operación en sí. Con ${H.eur(EFECTIVO)} cobrados en efectivo al mismo cliente, ${efectivo ? 'sí hay que declararlos aparte' : 'no hay que declararlos aparte'}. Se declaran en el año del cobro, aunque la factura sea de otro ejercicio. Ten en cuenta además que la ley pone un tope a los pagos en efectivo entre empresas y profesionales, aparte del 347.</p>
<h2>Quién no presenta el 347</h2>
<ul>
<li>Quien no ha superado el umbral con ningún tercero (no hay declaración negativa).</li>
<li>Quien lleva los libros registro de IVA a través del SII (Suministro Inmediato de Información). Es obligatorio si liquidas el IVA cada mes y voluntario en los demás casos (art. 62.6 del Reglamento del IVA): si presentas el 303 cada trimestre y no lo has pedido, esta excepción no va contigo.</li>
<li>Quien tributa en el IRPF por módulos y en el IVA por el régimen simplificado, el de la agricultura o el recargo de equivalencia, salvo por las operaciones por las que emite factura. Si presentas el modelo 130 (estimación directa), no estás en módulos y esta excepción tampoco va contigo.</li>
<li>Quien no está establecido en España.</li>
</ul>
<h2>Plazo y cruces de la AEAT</h2>
<p>El 347 se presenta durante febrero del año siguiente. Para el ejercicio 2026 el 28 de febrero de 2027 es domingo y el plazo pasa al ${H.date(p.fin)} (${H.src('ley39', 'art. 30.5 de la Ley 39/2015')}); el calendario de 2027 aún no se ha publicado y lo confirmará el ${H.src('aeatCal', 'calendario oficial')}.</p>
<p>Cada operación aparece dos veces: tú declaras la venta al hotel y el hotel declara la compra que te hizo. La AEAT cruza las dos cifras y las compara con tu 303, tu ${H.a('modelo-390', 'modelo 390')} y tus ingresos del IRPF. Si el hotel declara más de lo que tú facturaste, recibirás un requerimiento para explicarlo. Antes de presentar, envía a tus clientes y proveedores principales la cifra que vas a declarar: una factura imputada a otro año explica casi todas las discrepancias. Cada dato omitido o falso se sanciona por separado (art. 198 y 199 de la Ley General Tributaria).</p>`;
    },
    faqs: (H) => {
      const { umbral, p, efectivoLimite } = ej(H);
      return [
        { q: `¿En el modelo 347 el umbral de ${H.eur(umbral, 2)} es con o sin IVA?`, a: 'Con IVA. Se suma el importe total de las facturas, incluido el impuesto y, en su caso, el recargo de equivalencia. Por eso un cliente con una base anual claramente inferior al umbral puede entrar en el 347 al añadir el IVA. Las facturas con retención de IRPF no se suman, porque esas operaciones ya figuran en el 190 o el 180.' },
        { q: '¿Tengo que presentar el modelo 347 en negativo si nadie supera el umbral?', a: 'No. El 347 solo se presenta si al menos un cliente o un proveedor supera el umbral anual, o si tienes cobros en efectivo por encima del límite que deban declararse. Si no es tu caso, no presentas nada. Revisa también las compras: un proveedor habitual de material puede superar el umbral aunque ningún cliente lo haga.' },
        { q: '¿Hasta cuándo se presenta el modelo 347 del ejercicio 2026?', a: `Hasta el ${H.date(p.fin)}. La regla es el último día de febrero, pero el 28 de febrero de 2027 es domingo y el plazo pasa al siguiente día hábil. La AEAT no ha publicado todavía el calendario del contribuyente de 2027, que confirmará esta fecha calculada con la Ley 39/2015.` },
        { q: '¿El modelo 347 incluye a un cliente de otro país de la Unión Europea?', a: 'No. Las entregas de bienes y las prestaciones de servicios a empresas de otros Estados miembros se declaran en el modelo 349, igual que las adquisiciones intracomunitarias. Tampoco van al 347 las exportaciones e importaciones. Un cliente extranjero no europeo con establecimiento en España sí puede entrar, con su NIF español.' },
        { q: `¿Qué hago en el modelo 347 con un cliente que me paga más de ${H.eur(efectivoLimite)} en efectivo?`, a: 'Lo incluyes por el total de sus operaciones, como cualquier otro cliente que supere el umbral, y además declaras aparte el importe cobrado en metálico en el año. El efectivo se declara en el año del cobro, aunque la factura sea anterior. Revisa también que esos pagos respeten el límite legal de pagos en efectivo cuando interviene un empresario o profesional.' },
      ];
    },
  },
  en: {
    slug: 'modelo-347-third-party-transactions',
    nav: `Modelo 347: clients or suppliers over €${UMBRAL.toLocaleString('en-GB')}`,
    card: 'Clients and suppliers above the yearly threshold: who goes in and when.',
    title: 'Modelo 347 2026: third-party transactions, threshold, date',
    description: 'Modelo 347 for 2026: the yearly threshold with VAT per client or supplier, what is excluded, the quarterly breakdown, cash, who is exempt and the 2027 deadline.',
    h1: 'Modelo 347: your transactions with third parties in the year',
    intro: 'Modelo 347 tells the Spanish tax agency which clients and suppliers you dealt with below a threshold during the year. Check below whether a given client or supplier goes in.',
    resume: (H) => {
      const { umbral, efectivoLimite, p } = ej(H);
      return `<p>Modelo 347 is Spain's annual return of transactions with third parties. An autónomo (self-employed person) or company files it if, in the calendar year, they dealt with one client or supplier for more than ${H.eur(umbral, 2)}, VAT (IVA) included. Everything invoiced to or received from that third party is added up, and you report their NIF (Spanish tax ID), name, yearly total and a quarterly breakdown. Transactions already reported on other forms stay out: invoices with income tax withholding (in the 190 or 180), intra-EU transactions (349), imports and exports. Cash received from one client above ${H.eur(efectivoLimite)} is reported separately. Not filing: businesses keeping their VAT books through the Immediate Supply of Information system (SII), those taxed only under módulos (except for transactions they invoice) and anyone who exceeds the threshold with nobody. The 2026 return is filed in February 2027; the 28th is a Sunday, so the deadline ends on ${H.date(p.fin)}.</p>`;
    },
    body: (H) => {
      const { iva, hotelT, f, umbral, efectivoLimite, efectivo, asesoraTotal, p } = ej(H);
      const si = (x: { r: { declara: boolean } }) => (x.r.declara ? 'Yes' : 'No');
      return `<h2>The threshold counts VAT and runs per third party</h2>
<p>${H.src('rgat', 'Article 33 of the general tax management regulation')} sets the threshold at ${H.eur(umbral, 2)} per person or entity per year. Two details change the outcome. First, you count the total including VAT, not the base. Second, sales and purchases are added separately: a third party who is both client and supplier can appear twice, once under each key.</p>
<p>Example of a small events agency, with standard VAT at ${H.pct(iva, 0)}:</p>
${H.table(['Third party', 'Year’s base', 'Total with VAT', 'In the 347?'], [
  ['Hotel (client)', H.eur(f.hotel.base), H.eur(f.hotel.total, 2), si(f.hotel)],
  ['Shop (client)', H.eur(f.tienda.base), H.eur(f.tienda.total, 2), si(f.tienda)],
  ['Winery (client)', H.eur(f.bodega.base), H.eur(f.bodega.total, 2), si(f.bodega)],
  ['Printer (supplier)', H.eur(f.imprenta.base), H.eur(f.imprenta.total, 2), si(f.imprenta)],
  ['Tax adviser with withholding (supplier)', H.eur(ASESORA), H.eur(asesoraTotal, 2), 'No, already in the 190'],
], `347 threshold: ${H.eur(umbral, 2)} with VAT`, ['l', 'r', 'r', 'l'])}
<p>The winery shows the usual trap: its base, ${H.eur(f.bodega.base)}, is below the threshold, but with VAT it reaches ${H.eur(f.bodega.total, 2)} and goes in. The shop, by contrast, stays ${H.eur(f.tienda.r.margen, 2)} below the limit.</p>
<h2>The quarterly breakdown</h2>
<p>Besides the yearly total, the 347 asks for the amount of each calendar quarter. For the hotel in the example:</p>
${H.table(['Q1', 'Q2', 'Q3', 'Q4', 'Total'], [[...hotelT.trimestres.map((x) => H.eur(x, 2)), H.eur(hotelT.total, 2)]], 'Transactions with the hotel, VAT included', ['r', 'r', 'r', 'r', 'r'])}
<p>Each transaction's quarter follows the invoice date in your VAT books. If you use the special cash-accounting VAT scheme (criterio de caja), the transactions concerned are also reported for the amount collected or paid in the year, with their own flag. Match each quarter against your ${H.a('modelo-303', 'modelo 303 returns')}: the AEAT, the tax agency, can compare them.</p>
<h2>Which transactions stay out</h2>
<ul>
<li><strong>Those with income tax withholding:</strong> professionals' invoices already in ${H.a('modelo-190', 'modelo 190')} and rent on premises with withholding, in ${H.a('modelo-180', 'modelo 180')}. Rent exempt from withholding does go in, if it exceeds the threshold. If you are the landlord of business premises, the rule differs: you include the tenant with the premises' cadastral reference.</li>
<li><strong>Intra-EU transactions:</strong> supplies and purchases of goods and services with businesses in other EU countries go in ${H.a('modelo-349', 'modelo 349')}.</li>
<li><strong>Imports and exports</strong>, already recorded by customs.</li>
<li><strong>Purchases outside your business</strong> and transactions for which you need not issue an invoice.</li>
</ul>
<p>The full list is in article 33.2 of the regulation and on the ${H.src('aeat347', 'tax agency page on who is excluded from the 347')}.</p>
<h2>Cash received</h2>
<p>If one client pays you more than ${H.eur(efectivoLimite)} in cash during the year, you report that amount separately, on top of the transaction itself. With ${H.eur(EFECTIVO)} received in cash from one client, ${efectivo ? 'you must report it separately' : 'there is nothing separate to report'}. Cash is reported in the year it is received, even if the invoice belongs to another year. The law also caps cash payments in any transaction involving a business or professional: reporting them in the 347 does not make them lawful.</p>
<h2>Who does not file the 347</h2>
<ul>
<li>Anyone who exceeded the threshold with no third party (there is no nil return).</li>
<li>Businesses keeping their VAT books through the SII (immediate supply of information). It is compulsory if you settle VAT monthly and optional otherwise (art. 62.6 of the VAT Regulation): if you file the 303 quarterly and never opted in, this exception does not apply.</li>
<li>Those taxed under módulos for income tax and under the simplified, farming or equivalence-surcharge VAT schemes, except for transactions they invoice. If you file modelo 130 (direct assessment), you are not on módulos and this exception does not apply either.</li>
<li>Anyone not established in Spain.</li>
</ul>
<h2>Deadline and AEAT cross-checks</h2>
<p>The 347 is filed during February of the following year. For tax year 2026, 28 February 2027 is a Sunday, so the deadline moves to ${H.date(p.fin)} (${H.src('ley39', 'article 30.5 of Act 39/2015')}); the 2027 calendar is not yet published and the ${H.src('aeatCal', 'official calendar')} will confirm it.</p>
<p>Every transaction appears twice: you report the sale to the hotel and the hotel reports its purchase from you. The AEAT matches the two figures (cruces) and compares them with your 303, your ${H.a('modelo-390', 'modelo 390')} and your income tax figures. If the hotel reports more than you invoiced, you will get a request to explain it. Before filing, send your main clients and suppliers the figure you will report: an invoice booked to a different year explains most mismatches. Each missing or false item is penalised separately (arts. 198 and 199 of the General Tax Act).</p>`;
    },
    faqs: (H) => {
      const { umbral, p, efectivoLimite } = ej(H);
      return [
        { q: `Is the modelo 347 threshold of ${H.eur(umbral, 2)} with or without VAT?`, a: 'With VAT. You add the total of the invoices, including the tax and any equivalence surcharge. That is why a client whose yearly base is clearly below the threshold can enter the 347 once VAT is added. Invoices with income tax withholding are not added, because those transactions already appear in the 190 or the 180.' },
        { q: 'Must I file a nil modelo 347 if nobody exceeds the threshold?', a: 'No. The 347 is only filed if at least one client or supplier exceeds the yearly threshold, or if you have cash receipts above the limit that must be reported. Otherwise you file nothing. Check your purchases too: a regular materials supplier can exceed the threshold even when no client does.' },
        { q: 'What is the deadline for the 2026 modelo 347?', a: `${H.date(p.fin)}. The rule is the last day of February, but 28 February 2027 is a Sunday and the deadline moves to the next working day. The AEAT has not yet published the 2027 taxpayer calendar, which will confirm this date worked out under Act 39/2015.` },
        { q: 'Does modelo 347 include a client in another EU country?', a: 'No. Supplies of goods and services to businesses in other member states are reported in modelo 349, as are intra-EU purchases. Exports and imports stay out of the 347 too. A non-EU foreign client with an establishment in Spain can go in, under its Spanish tax ID.' },
        { q: `What do I do in modelo 347 with a client who pays me more than ${H.eur(efectivoLimite)} in cash?`, a: 'You include them for the total of their transactions, like any other client above the threshold, and also report separately the amount received in cash during the year. Cash is reported in the year it is received, even if the invoice is older. Also check that those payments respect the legal cap on cash payments where a business or professional is involved.' },
      ];
    },
  },
});
