import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

// Hipótesis de los ejemplos (no son valores legales).
const BASE = 1_000; // factura de una diseñadora gráfica a una agencia
const PEDIDO = 2_000; // pedido de un mayorista a una tienda en recargo de equivalencia
const COCHE = 4_000; // base de la factura de reparación y gasolina del coche en el año

const ej = (H: Helpers) => {
  const j = H.M.J(2026);
  return {
    j,
    gen: H.pct(j.iva.general, 0), red: H.pct(j.iva.reducido, 0), sup: H.pct(j.iva.superreducido, 0),
    prof: H.M.factura({ base: BASE, tipo: 'general', retencion: j.retenciones.profesional }),
    ini: H.M.factura({ base: BASE, tipo: 'general', retencion: j.retenciones.profesional_inicio }),
    rec: H.M.factura({ base: PEDIDO, tipo: 'general', recargo: true }),
    cocheIva: COCHE * j.iva.general,
  };
};

export default defineGuide({
  id: 'iva-autonomos',
  group: 'iva',
  order: 30,
  mini: 'factura',
  related: ['modelo-303', 'irpf-autonomos', 'modelo-349', 'declaracion-trimestral-iva', 'home'],
  sources: ['liva', 'aeatTipos', 'riva', 'rirpf', 'aeat303'],
  es: {
    slug: 'iva-autonomos',
    nav: 'IVA de autónomos',
    card: 'Qué IVA cobras, qué IVA deduces y cómo se hace la factura.',
    title: 'IVA autónomos 2026: tipos, exenciones y gastos deducibles',
    description: 'IVA de los autónomos en 2026: qué tipo cobras, actividades exentas, recargo de equivalencia, IVA deducible del coche y tickets, retención y clientes UE.',
    h1: 'IVA de los autónomos: qué cobras y qué deduces',
    intro: 'El IVA, el impuesto sobre el valor añadido, no es un coste para el autónomo: lo cobras a tus clientes y se lo entregas a Hacienda, menos el que pagas en tus gastos. Calcula abajo cómo queda una factura.',
    resume: (H) => {
      const e = ej(H);
      return `<p>Un autónomo en España cobra IVA en sus facturas desde el primer euro, salvo que su actividad esté exenta. El tipo general es el ${e.gen} y se aplica a casi todos los servicios profesionales; el ${e.red} y el ${e.sup} se reservan a bienes y servicios concretos de la Ley del IVA. Están exentas, entre otras, la asistencia sanitaria a personas, la enseñanza reglada y las clases particulares de materias regladas: en esos casos no cobras IVA y tampoco deduces el que pagas. El IVA de tus gastos solo se deduce si están afectos a la actividad y tienes factura a tu nombre; del coche, la ley presume un uso profesional del 50 %. Si eres profesional y facturas a una empresa, añades IVA y restas la retención del IRPF (impuesto sobre la renta): una factura de ${H.eur(BASE)} lleva ${H.eur(e.prof.iva)} de IVA, ${H.eur(e.prof.retencion)} de retención y cobras ${H.eur(e.prof.total)}. Con clientes empresariales de otros países de la UE, normalmente no repercutes IVA español.</p>`;
    },
    body: (H) => {
      const e = ej(H);
      return `<h2>Qué tipo de IVA cobras</h2>
<p>La ${H.src('liva', 'Ley 37/1992 del IVA')} (LIVA) fija tres tipos. El general, del ${e.gen}, es la regla: lo aplican abogados, diseñadores, programadores, consultores, fotógrafos o electricistas. El reducido del ${e.red} (art. 91.Uno LIVA) cubre, entre otros, la hostelería y la restauración, el transporte de viajeros y ciertas obras de renovación de viviendas particulares. El superreducido del ${e.sup} (art. 91.Dos) es para el pan, la leche, los huevos, las frutas y verduras, los libros y los medicamentos de uso humano, entre otros. Si dudas, la AEAT publica su ${H.src('aeatTipos', 'tabla de tipos impositivos')}.</p>
<p>No hay en territorio común un umbral general de facturación por debajo del cual el autónomo deje de cobrar IVA. Da igual que factures poco: si tu actividad no está exenta, repercutes IVA en cada factura.</p>
<h2>Actividades exentas: no cobras IVA, pero tampoco lo deduces</h2>
<p>El artículo 20.Uno LIVA enumera las operaciones exentas. Para un autónomo, las más habituales son:</p>
<ul>
<li><strong>Sanidad</strong> (apartado 3º): asistencia a personas físicas por médicos, psicólogos sanitarios, fisioterapeutas y otros profesionales sanitarios, cuando el fin es diagnosticar, prevenir o tratar. La medicina estética sin esa finalidad no está exenta.</li>
<li><strong>Educación</strong> (9º y 10º): la enseñanza reglada en centros autorizados y las clases particulares que da una persona física sobre materias de planes de estudios oficiales. Un curso de marketing para empresas no entra.</li>
<li><strong>Autores y artistas</strong> (26º): servicios profesionales de escritores, artistas plásticos, compositores, guionistas, traductores y adaptadores, entre otros, cuando los prestan ellos mismos. Para los traductores, la Dirección General de Tributos lo limita a obras protegidas por derechos de autor: una traducción técnica o jurada lleva IVA.</li>
<li><strong>Seguros, operaciones financieras y alquiler de vivienda</strong> (16º, 18º y 23º).</li>
</ul>
<p>La exención tiene un precio: el IVA que pagas en tus compras no se deduce, es un coste más. Si mezclas actividades exentas y no exentas, aplicas la regla de prorrata y solo deduces una parte. Una actividad totalmente exenta no presenta el ${H.a('modelo-303', 'modelo 303')}, aunque sigue con el IRPF.</p>
<h2>Recargo de equivalencia: el caso de las tiendas</h2>
<p>Si eres comerciante minorista persona física, y vendes al consumidor final sin transformar el producto, estás en el régimen especial del recargo de equivalencia (art. 148 y siguientes LIVA). No presentas 303 por esa actividad ni deduces IVA. A cambio, tu proveedor te cobra en la factura el IVA más un recargo: ${H.pct(e.j.iva.recargo.general, 1)} con el tipo general, ${H.pct(e.j.iva.recargo.reducido, 1)} con el reducido y ${H.pct(e.j.iva.recargo.superreducido, 1)} con el superreducido.</p>
${H.table(['Concepto', 'Importe'], [
  ['Base del pedido', H.eur(e.rec.base, 2)],
  [`IVA ${e.gen}`, H.eur(e.rec.iva, 2)],
  [`Recargo de equivalencia ${H.pct(e.j.iva.recargo.general, 1)}`, H.eur(e.rec.recargo, 2)],
  ['Total que paga la tienda', H.eur(e.rec.total, 2)],
], 'Factura de un mayorista a una tienda en recargo de equivalencia', ['l', 'r'])}
<p>La tienda vende luego con IVA a sus clientes y se queda ese IVA: ya lo ha pagado, con el recargo, a su proveedor. Es el mayorista quien ingresa en su 303 el IVA y el recargo.</p>
<h2>Qué IVA de tus gastos puedes deducir</h2>
<p>Para deducir el IVA soportado necesitas cumplir cuatro condiciones (art. 92 a 99 LIVA): que el gasto esté afecto a tu actividad, que tengas la factura, que la anotes en tu libro de facturas recibidas y que lo deduzcas en el plazo de cuatro años. El IVA va a la casilla de cuotas soportadas del trimestre en que recibes la factura.</p>
<p><strong>Facturas y tickets.</strong> Un ticket de caja normal no basta. Sirve una factura completa o una factura simplificada en la que conste tu NIF (número de identificación fiscal), tu domicilio y la cuota de IVA desglosada (art. 7.2 del reglamento de facturación, Real Decreto 1619/2012). Pide la factura en el momento: luego cuesta más.</p>
<p><strong>El coche.</strong> Para turismos, motos y sus remolques, la ley presume que los afectas al 50 % (art. 95.Tres.2ª LIVA). Si gastas en el año ${H.eur(COCHE)} sin IVA en gasolina, reparaciones y mantenimiento, el IVA soportado es ${H.eur(e.cocheIva)} y deduces ${H.eur(e.cocheIva * 0.5)}. Se presume el ${H.pct(1, 0)} en vehículos mixtos para transporte de mercancías, autoescuelas, taxis, vigilancia y los usados por representantes o agentes comerciales en sus desplazamientos. Para deducir más del 50 % en otro caso, tendrás que probar el uso. Ojo: el IRPF tiene sus propias reglas y es más estricto con el coche.</p>
<p><strong>Lo que nunca se deduce</strong> (art. 96 LIVA): joyas, alimentos y bebidas, tabaco, espectáculos y servicios recreativos, regalos a clientes salvo los de escaso valor, y los viajes, hoteles y restaurantes que no sean deducibles en el IRPF.</p>
<!--mini:m303-->
<h2>Facturas con IVA y retención de IRPF</h2>
<p>Si tu actividad es profesional y tu cliente es una empresa u otro autónomo, en la factura sumas el IVA y restas la retención del IRPF. La retención es del ${H.pct(e.j.retenciones.profesional, 0)} y baja al ${H.pct(e.j.retenciones.profesional_inicio, 0)} el año de inicio y los dos siguientes, si no ejerciste ninguna actividad profesional el año anterior y se lo comunicas por escrito al cliente (art. 101 del ${H.src('rirpf', 'Reglamento del IRPF')}). Ambos se calculan sobre la base, nunca uno sobre el otro.</p>
${H.table(['Concepto', 'Retención general', 'Primeros años'], [
  ['Base', H.eur(e.prof.base, 2), H.eur(e.ini.base, 2)],
  [`IVA ${e.gen}`, H.eur(e.prof.iva, 2), H.eur(e.ini.iva, 2)],
  ['Retención IRPF', H.eur(-e.prof.retencion, 2), H.eur(-e.ini.retencion, 2)],
  ['Total a cobrar', H.eur(e.prof.total, 2), H.eur(e.ini.total, 2)],
], `Factura de ${H.eur(BASE)} de una diseñadora gráfica a una agencia`, ['l', 'r', 'r'])}
<p>El IVA lo declaras tú en el 303. La retención la ingresa tu cliente en su modelo 111 y tú la restas en tu pago fraccionado y en la renta. A particulares no se les aplica retención. Cómo encaja todo en tu impuesto sobre la renta lo cuenta ${H.a('irpf-autonomos', 'el IRPF de los autónomos')}.</p>
<h2>Clientes y proveedores de otros países</h2>
<p>Si prestas un servicio a una empresa de otro país de la UE, el servicio se entiende prestado donde está tu cliente (art. 69 LIVA). Facturas sin IVA español, con la mención «inversión del sujeto pasivo» y el NIF-IVA de tu cliente, y es él quien declara el IVA en su país. Para eso tú debes estar dado de alta en el registro de operadores intracomunitarios (ROI) y tu cliente en el sistema VIES. Las ventas de bienes a empresas de la UE son entregas intracomunitarias exentas (art. 25 LIVA). Todo ello se declara en el ${H.a('modelo-349', 'modelo 349')}.</p>
<p>Si el cliente es un particular de la UE, en general cobras IVA español, salvo en servicios digitales y ventas a distancia por encima del umbral europeo, que se declaran por la ventanilla única (OSS). Los servicios a empresas fuera de la UE tampoco llevan IVA español.</p>
<p>Al revés también funciona: si compras a una empresa de la UE, por ejemplo una suscripción de software o publicidad en redes, el proveedor no te cobra IVA y tú lo autorrepercutes y lo deduces en el mismo 303.</p>
<h2>Tres errores que salen caros</h2>
<p>Cobrar IVA en una actividad exenta: el cliente lo paga de más y tú tendrás que rectificar. Olvidar que el IVA cobrado no es tuyo: aparta cada mes la parte del 303, o el trimestre llega sin liquidez. Y deducir gastos mixtos sin poder probar su uso: si la AEAT lo revisa, pierdes la deducción y pagas intereses. El calendario de presentación está en ${H.a('declaracion-trimestral-iva', 'la declaración trimestral')}.</p>`;
    },
    faqs: (H) => [
      { q: '¿El IVA de autónomos se cobra aunque facture muy poco?', a: 'Sí. En territorio común no existe un mínimo de facturación por debajo del cual dejes de repercutir IVA. Si tu actividad no está exenta, cada factura lleva IVA desde la primera. Lo que cambia con un volumen pequeño es, desde 2027, la posibilidad de optar por un régimen anual con menos declaraciones, no la obligación de cobrar el impuesto.' },
      { q: '¿Un psicólogo autónomo cobra IVA?', a: 'Depende del servicio. La asistencia psicológica con fin sanitario a personas físicas, prestada por un psicólogo sanitario, está exenta (art. 20.Uno.3º LIVA). Un taller para empresas, un informe pericial o una formación de equipos no tienen ese fin y llevan IVA. Si haces de todo, aplicarás la prorrata en tus deducciones.' },
      { q: '¿El IVA de autónomos sobre la gasolina se deduce entero?', a: 'Normalmente no. La gasolina sigue la misma regla que el coche: si es un turismo, la ley presume una afectación del 50 % y deduces la mitad del IVA. Solo deduces el total si el vehículo está en uno de los casos de la ley, como taxis o representantes comerciales, o si pruebas que lo usas solo para trabajar.' },
      { q: '¿Puedo deducir el IVA de un ticket de restaurante como autónomo?', a: 'Con un ticket normal, no. Necesitas una factura completa o una simplificada con tu NIF, tu domicilio y la cuota desglosada. Además, la comida debe ser deducible en el IRPF, por ejemplo por estar ligada a un desplazamiento de trabajo o a una reunión con clientes que puedas acreditar. Si no, el art. 96 LIVA excluye la deducción.' },
      { q: '¿La retención del IRPF se calcula sobre el total con IVA?', a: 'No. La retención se aplica sobre la base de la factura, sin el IVA, y el IVA también se calcula sobre la base. Por eso el total a cobrar es base más IVA menos retención. Calcular la retención sobre el importe con IVA es un error frecuente que hace cuadrar mal la factura y el modelo 111 del cliente.' },
      { q: '¿Factura con IVA un autónomo que trabaja para una empresa de Alemania?', a: 'Si el cliente es una empresa con NIF-IVA válido en el VIES, no: el servicio se localiza en Alemania y facturas sin IVA con la mención «inversión del sujeto pasivo». Tienes que estar en el registro de operadores intracomunitarios y declarar la operación en el modelo 349. Si fuera un particular, la regla general es cobrar IVA español.' },
    ],
  },
  en: {
    slug: 'vat-for-self-employed-spain',
    nav: 'VAT for autónomos',
    card: 'Which VAT you charge, which VAT you deduct, how to invoice.',
    title: 'VAT for self-employed 2026: rates, exemptions, deductions',
    description: 'VAT (IVA) for autónomos in 2026: which rate you charge, exempt activities, equivalence surcharge, car and receipt VAT, invoices with withholding and EU clients.',
    h1: 'VAT for the self-employed: what you charge and deduct',
    intro: 'VAT for self-employed people in Spain (IVA, impuesto sobre el valor añadido) is not a cost for an autónomo: you charge it to your clients and hand it to the tax agency, minus the VAT you pay on expenses. Work out an invoice below.',
    resume: (H) => {
      const e = ej(H);
      return `<p>A self-employed person (autónomo) in Spain charges VAT on invoices from the first euro, unless the activity is exempt. The standard rate is ${e.gen} and covers almost every professional service; ${e.red} and ${e.sup} are reserved for specific goods and services listed in the VAT Act. Exempt activities include healthcare for individuals, regulated education and private tuition in official subjects: there you charge no VAT, and you cannot deduct the VAT you pay either. VAT on expenses is only deductible if they are used for the business and you hold an invoice in your name; for a car, the law presumes 50% business use. If you are a professional invoicing a business, you add VAT and subtract income tax withholding (IRPF): a ${H.eur(BASE)} invoice carries ${H.eur(e.prof.iva)} of VAT, ${H.eur(e.prof.retencion)} withheld, and you receive ${H.eur(e.prof.total)}. With business clients in other EU countries you normally charge no Spanish VAT.</p>`;
    },
    body: (H) => {
      const e = ej(H);
      return `<h2>VAT for self-employed: which rate you charge</h2>
<p>The ${H.src('liva', 'VAT Act 37/1992')} (LIVA) sets three rates. The standard ${e.gen} is the rule: lawyers, designers, developers, consultants, photographers and electricians apply it. The reduced ${e.red} (article 91.Uno LIVA) covers, among others, hotels and restaurants, passenger transport and certain renovation work on private homes. The super-reduced ${e.sup} (article 91.Dos) applies to bread, milk, eggs, fruit and vegetables, books and medicines for human use, among others. If in doubt, the AEAT (Agencia Tributaria, the tax agency) publishes its ${H.src('aeatTipos', 'table of VAT rates')}.</p>
<p>In the common tax territory there is no general turnover threshold below which an autónomo stops charging VAT. However little you invoice, if your activity is not exempt you charge VAT on every invoice.</p>
<h2>Exempt activities: no VAT charged, none deducted</h2>
<p>Article 20.Uno LIVA lists the exempt transactions. For an autónomo the most common are:</p>
<ul>
<li><strong>Healthcare</strong> (paragraph 3º): care for individuals by doctors, health psychologists, physiotherapists and other health professionals, where the aim is to diagnose, prevent or treat. Cosmetic treatments without that aim are not exempt.</li>
<li><strong>Education</strong> (9º and 10º): regulated teaching in authorised schools and private lessons given by an individual on subjects from official curricula. A marketing course for companies does not qualify.</li>
<li><strong>Authors and artists</strong> (26º): professional services of writers, visual artists, composers, scriptwriters, translators and adapters, among others, when they provide them personally. For translators, the Directorate-General for Taxes (DGT) limits it to copyright works: a technical or sworn translation carries VAT.</li>
<li><strong>Insurance, financial services and residential lettings</strong> (16º, 18º and 23º).</li>
</ul>
<p>Exemption has a price: the VAT you pay on purchases is not deductible, it becomes a cost. If you mix exempt and taxable activities you apply the pro rata rule and deduct only part. A fully exempt activity does not file ${H.a('modelo-303', 'modelo 303')}, although income tax still applies.</p>
<h2>Equivalence surcharge: the case of shops</h2>
<p>If you are an individual retailer selling to final consumers without transforming the goods, you fall under the equivalence surcharge scheme (recargo de equivalencia, article 148 LIVA onwards). You file no 303 for that activity and deduct no VAT. In exchange, your supplier charges VAT plus a surcharge on the invoice: ${H.pct(e.j.iva.recargo.general, 1)} with the standard rate, ${H.pct(e.j.iva.recargo.reducido, 1)} with the reduced rate and ${H.pct(e.j.iva.recargo.superreducido, 1)} with the super-reduced rate.</p>
${H.table(['Item', 'Amount'], [
  ['Order base', H.eur(e.rec.base, 2)],
  [`VAT ${e.gen}`, H.eur(e.rec.iva, 2)],
  [`Equivalence surcharge ${H.pct(e.j.iva.recargo.general, 1)}`, H.eur(e.rec.recargo, 2)],
  ['Total the shop pays', H.eur(e.rec.total, 2)],
], 'Wholesaler’s invoice to a shop under the equivalence surcharge', ['l', 'r'])}
<p>The shop then sells to its customers with VAT and keeps that VAT: it has already paid it, with the surcharge, to its supplier. The wholesaler pays the VAT and the surcharge to the agency through its own 303.</p>
<h2>Which VAT on expenses you can deduct</h2>
<p>To deduct input VAT you need four things (articles 92 to 99 LIVA): the expense is used in your business, you hold the invoice, you record it in your book of invoices received, and you deduct it within four years. The VAT goes in the input VAT boxes of the quarter in which you receive the invoice.</p>
<p><strong>Invoices and receipts.</strong> An ordinary till receipt is not enough. You need a full invoice, or a simplified invoice showing your tax number (NIF), your address and the VAT amount separately (article 7.2 of the invoicing regulation, Royal Decree 1619/2012). Ask for the invoice on the spot: it is harder later.</p>
<p><strong>The car.</strong> For cars, motorbikes and their trailers the law presumes 50% business use (article 95.Tres.2ª LIVA). If you spend ${H.eur(COCHE)} excluding VAT in a year on fuel, repairs and servicing, the input VAT is ${H.eur(e.cocheIva)} and you deduct ${H.eur(e.cocheIva * 0.5)}. Use of ${H.pct(1, 0)} is presumed for mixed goods vehicles, driving schools, taxis, security and vehicles used by sales representatives or agents for their travel. To deduct more than 50% in other cases you must prove the use. Note that income tax has its own rules and is stricter about cars.</p>
<p><strong>Never deductible</strong> (article 96 LIVA): jewellery, food and drink, tobacco, shows and leisure, gifts to clients other than low-value ones, and travel, hotels and restaurants that are not deductible for income tax.</p>
<!--mini:m303-->
<h2>Invoices with VAT and income tax withholding</h2>
<p>If your activity is professional and your client is a business or another autónomo, the invoice adds VAT and subtracts income tax withholding (retención). Withholding is ${H.pct(e.j.retenciones.profesional, 0)}, reduced to ${H.pct(e.j.retenciones.profesional_inicio, 0)} in the year you start and the next two, if you had no professional activity the year before and you tell the client in writing (article 101 of the ${H.src('rirpf', 'Income Tax Regulation')}). Both are worked out on the base, never one on top of the other.</p>
${H.table(['Item', 'Standard withholding', 'First years'], [
  ['Base', H.eur(e.prof.base, 2), H.eur(e.ini.base, 2)],
  [`VAT ${e.gen}`, H.eur(e.prof.iva, 2), H.eur(e.ini.iva, 2)],
  ['Income tax withheld', H.eur(-e.prof.retencion, 2), H.eur(-e.ini.retencion, 2)],
  ['Total received', H.eur(e.prof.total, 2), H.eur(e.ini.total, 2)],
], `A ${H.eur(BASE)} invoice from a graphic designer to an agency`, ['l', 'r', 'r'])}
<p>You report the VAT on your 303. Your client pays the withholding to the agency on its modelo 111, and you subtract it from your income tax instalments and your annual return. Private individuals do not withhold. How it all fits into your income tax is covered in ${H.a('irpf-autonomos', 'income tax for the self-employed')}.</p>
<h2>Clients and suppliers abroad</h2>
<p>When you supply a service to a business in another EU country, it is treated as supplied where the client is (article 69 LIVA). You invoice without Spanish VAT, with the words «inversión del sujeto pasivo» (reverse charge) and the client’s VAT number, and the client accounts for VAT in its own country. For this you must be on the register of intra-community operators (ROI) and the client must appear in VIES. Sales of goods to EU businesses are exempt intra-community supplies (article 25 LIVA). All of this is reported on ${H.a('modelo-349', 'modelo 349')}.</p>
<p>If the client is an EU consumer, you generally charge Spanish VAT, except for digital services and distance sales above the EU threshold, which go through the One Stop Shop (OSS). Services to businesses outside the EU carry no Spanish VAT either.</p>
<p>It works the other way round too: if you buy from an EU business, say a software subscription or social media advertising, the supplier charges no VAT and you self-assess and deduct it on the same 303.</p>
<h2>Three costly mistakes</h2>
<p>Charging VAT on an exempt activity: the client overpays and you will have to issue a correction. Forgetting that VAT collected is not yours: set aside the 303 share each month, or the quarter arrives without cash. And deducting mixed-use expenses you cannot prove: if the AEAT checks, you lose the deduction and pay interest. The filing calendar is in ${H.a('declaracion-trimestral-iva', 'the quarterly return guide')}.</p>`;
    },
    faqs: (H) => [
      { q: 'Does a self-employed person charge VAT even with very low turnover?', a: 'Yes. In the common tax territory there is no turnover floor below which you stop charging VAT. If your activity is not exempt, every invoice carries VAT from the first one. What a small turnover changes, from 2027, is the option of an annual scheme with fewer returns, not the duty to charge the tax.' },
      { q: 'Does a self-employed psychologist charge VAT in Spain?', a: 'It depends on the service. Psychological care with a health purpose for individuals, given by a health psychologist, is exempt (article 20.Uno.3º of the VAT Act). A workshop for companies, an expert report or team training lacks that purpose and carries VAT. If you do all of these, you apply the pro rata rule to your deductions.' },
      { q: 'Is all the VAT on fuel deductible for an autónomo?', a: 'Usually not. Fuel follows the same rule as the car: for an ordinary car the law presumes 50% business use, so you deduct half the VAT. You only deduct it all if the vehicle falls into one of the statutory cases, such as taxis or sales representatives, or if you prove you use it only for work.' },
      { q: 'Can an autónomo deduct VAT on a restaurant receipt?', a: 'Not with an ordinary receipt. You need a full invoice or a simplified one with your NIF, address and the VAT shown separately. The meal must also be deductible for income tax, for example linked to a business trip or a client meeting you can prove. Otherwise article 96 of the VAT Act rules out the deduction.' },
      { q: 'Is income tax withholding worked out on the total including VAT?', a: 'No. Withholding applies to the invoice base, without VAT, and VAT is also calculated on the base. So the total you receive is base plus VAT minus withholding. Working out withholding on the amount including VAT is a common mistake that throws off both the invoice and the client’s modelo 111.' },
      { q: 'Does an autónomo charge VAT to a company in Germany?', a: 'If the client is a business with a valid VAT number in VIES, no: the service is located in Germany and you invoice without VAT, marked «inversión del sujeto pasivo». You must be on the intra-community operators register and report the transaction on modelo 349. If the client were a private individual, the general rule is to charge Spanish VAT.' },
    ],
  },
});
