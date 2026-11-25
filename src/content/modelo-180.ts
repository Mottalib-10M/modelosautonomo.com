import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

// Año de ejemplo (hipótesis, no valores legales): un taller alquilado todo el año y un almacén desde abril.
const TALLER_ENE = 9.5e2; // renta mensual del taller de enero a junio, sin IVA
const TALLER_JUL = 9.8e2; // renta mensual del taller tras la actualización de julio
const ALMACEN = 4.2e2; // renta mensual del almacén, alquilado desde el 1 de abril a otro casero

const ej = (H: Helpers) => {
  const m = (renta: number) => H.M.modelo115({ renta });
  const tEne = m(TALLER_ENE), tJul = m(TALLER_JUL), alm = m(ALMACEN);
  const q = [
    { taller: tEne.trimestre, almacen: 0 },
    { taller: tEne.trimestre, almacen: alm.trimestre },
    { taller: tJul.trimestre, almacen: alm.trimestre },
    { taller: tJul.trimestre, almacen: alm.trimestre },
  ];
  const tallerBase = tEne.base * 6 + tJul.base * 6, almacenBase = alm.base * 9;
  const tallerRet = q.reduce((s, x) => s + x.taller, 0), almacenRet = q.reduce((s, x) => s + x.almacen, 0);
  return {
    tipo: tEne.tipo, q, tallerBase, almacenBase, tallerRet, almacenRet,
    total: H.M.resumenAnual(q.map((x) => x.taller + x.almacen)),
    almacenSujeto: !H.M.alquilerSinRetencion(almacenBase),
    limite: H.M.J(2026).retenciones.alquiler_exento_hasta,
    p: H.M.plazo('180', 0, 2026),
  };
};

export default defineGuide({
  id: 'modelo-180',
  group: 'retenciones',
  order: 40,
  mini: 'm180',
  tool: 'mini',
  related: ['modelo-115', 'modelo-190', 'home'],
  sources: ['rirpf', 'lirpf', 'aeatCal', 'ley39'],
  es: {
    slug: 'modelo-180',
    nav: 'Modelo 180 (resumen anual del 115)',
    card: 'El resumen anual de tus 115: un registro por casero y local.',
    title: 'Modelo 180 2026: resumen anual de retenciones del alquiler',
    description: 'Modelo 180 de 2026: un registro por casero, referencia catastral del local, cómo cuadrarlo con tus cuatro 115, plazo de enero de 2027 y un ejemplo de un año.',
    h1: 'Modelo 180: el resumen anual del alquiler de tus locales',
    intro: 'El modelo 180 recoge en enero lo que retuviste durante el año a cada casero en tus modelos 115. No se paga: informa. Calcula abajo la cifra que debe salir para un local.',
    resume: (H) => {
      const { tipo, total, p } = ej(H);
      return `<p>El modelo 180 es la declaración informativa anual de las retenciones sobre alquileres de inmuebles urbanos. Lo presenta el autónomo que durante el año presentó algún ${H.a('modelo-115', 'modelo 115')}, es decir, que retuvo el ${H.pct(tipo, 0)} del alquiler de un local, una oficina o un almacén. No tiene importe a ingresar: identifica a cada casero (NIF, el número de identificación fiscal, y nombre), lo pagado sin IVA (impuesto sobre el valor añadido), la retención practicada y el inmueble, con su dirección y su referencia catastral. La suma de las retenciones del 180 tiene que coincidir con la suma de los cuatro 115 del año: en el ejemplo de esta página, un taller y un almacén con dos caseros distintos, son ${H.eur(total, 2)}. El 180 del ejercicio 2026 se presenta en enero de 2027; como el 31 es domingo, el plazo termina el ${H.date(p.fin)}. Si todos tus alquileres estaban exentos de retención, no presentaste ningún 115 y tampoco presentas el 180. La Agencia Tributaria (AEAT) usa sus datos para la renta de tus caseros.</p>`;
    },
    body: (H) => {
      const { tipo, q, tallerBase, almacenBase, tallerRet, almacenRet, total, almacenSujeto, limite, p } = ej(H);
      return `<h2>Quién presenta el 180</h2>
<p>El ${H.src('rirpf', 'art. 108.3 del Reglamento del IRPF')} (impuesto sobre la renta de las personas físicas) obliga a quien retiene sobre alquileres a presentar un resumen anual con la relación de arrendadores. En la práctica: si presentaste un 115 en cualquier trimestre del año, presentas el 180 en enero. Si el alquiler de tu local estaba exento de retención (por ejemplo, porque lo pagado a ese casero no pasa de ${H.eur(limite)} al año o porque él lo acreditó por su epígrafe del Impuesto sobre Actividades Económicas, IAE), no hubo 115 y no hay 180 por ese casero.</p>
<h2>Qué datos pide, casero por casero</h2>
<ul>
<li><strong>Del casero:</strong> NIF, apellidos y nombre o razón social, y provincia de su domicilio fiscal.</li>
<li><strong>De la renta:</strong> modalidad (dineraria o en especie), base de retención del año (todo lo pagado sin IVA), porcentaje aplicado y retenciones. Si pagas atrasos de un año anterior, el ejercicio de devengo.</li>
<li><strong>Del inmueble:</strong> situación (territorio común, País Vasco o Navarra, o sin referencia catastral), referencia catastral y dirección completa.</li>
</ul>
<p>La referencia catastral tiene veinte caracteres y está en el recibo del IBI (impuesto sobre bienes inmuebles), en la escritura o en la Sede Electrónica del Catastro. Pídela al casero al firmar el contrato: es el dato que más retrasa el 180. Si alquilas dos inmuebles al mismo casero, cada uno lleva su registro con su referencia.</p>
<h2>Ejemplo: un año con dos caseros</h2>
<p>Un autónomo alquila un taller a un casero todo el año: ${H.eur(TALLER_ENE)} al mes hasta junio y ${H.eur(TALLER_JUL)} desde julio, tras la actualización pactada. En abril alquila además un almacén a otro casero por ${H.eur(ALMACEN)} al mes. El almacén suma ${H.eur(almacenBase)} en el año, ${almacenSujeto ? 'por encima' : 'por debajo'} del límite de ${H.eur(limite)}, así que ${almacenSujeto ? 'lleva' : 'no lleva'} retención. Estos son sus 115:</p>
${H.table(['Trimestre', 'Taller', 'Almacén', 'Total del 115'], q.map((x, i) => [`${i + 1}T`, H.eur(x.taller, 2), H.eur(x.almacen, 2), H.eur(x.taller + x.almacen, 2)]).concat([['Año', H.eur(tallerRet, 2), H.eur(almacenRet, 2), H.eur(total, 2)]]), `Modelos 115 de 2026 del ejemplo (retención del ${H.pct(tipo, 0)})`, ['l', 'r', 'r', 'r'])}
<p>Y así queda el 180, un registro por casero e inmueble:</p>
${H.table(['Casero', 'Inmueble', 'Base del año', 'Retenciones'], [
  ['Casero del taller', 'Taller (con referencia catastral)', H.eur(tallerBase, 2), H.eur(tallerRet, 2)],
  ['Casero del almacén', 'Almacén (con referencia catastral)', H.eur(almacenBase, 2), H.eur(almacenRet, 2)],
  ['Total', '', H.eur(tallerBase + almacenBase, 2), H.eur(tallerRet + almacenRet, 2)],
], 'Modelo 180 de 2026 del ejemplo', ['l', 'l', 'r', 'r'])}
<p>El total coincide con la suma de los cuatro 115. Que la base cambie a mitad de año no importa: el 180 recoge lo pagado en el año, no la renta del contrato.</p>
<h2>Cuadrar el 180 con los 115 antes de presentarlo</h2>
<p>Revisa tres puntos. Primero, que no falte ningún mes y que cada uno esté en su año: la retención nace al pagar, así que una mensualidad de diciembre pagada con retraso en enero va al 115 y al 180 del año siguiente, con el ejercicio de devengo indicado. Segundo, que la base incluya los conceptos que pagas al casero además de la renta, como el IBI repercutido, y excluya el IVA. Tercero, que la renta pactada como neta esté elevada al íntegro: el 180 lleva la base íntegra, no lo que el casero cobra. Si un 115 estaba mal, corrígelo con una complementaria antes del 180.</p>
<h2>Plazo y lo que ve tu casero</h2>
<p>El 180 se presenta del 1 al 31 de enero, por internet en la sede de la AEAT. Para el ejercicio 2026 el último día cae en domingo y el plazo pasa al ${H.date(p.fin)} (${H.src('ley39', 'art. 30.5 de la Ley 39/2015')}); el calendario del contribuyente de 2027 aún no se ha publicado, así que confirma la fecha en el ${H.src('aeatCal', 'calendario oficial')} cuando salga.</p>
<p>Con tu 180, la AEAT carga en los datos fiscales de cada casero los alquileres cobrados y la retención que puede restar en su renta o en su Impuesto sobre Sociedades. Si declaras una referencia catastral errónea, el inmueble aparece mal en su declaración. Además, debes darle un certificado de las retenciones del año antes de que empiece el plazo de la renta. Por su lado, los alquileres con retención no van en tu ${H.a('modelo-347', 'modelo 347')}; los exentos de retención sí, si ese casero pasa del umbral. Las retenciones de nóminas y profesionales tienen su propio resumen, el ${H.a('modelo-190', 'modelo 190')}.</p>`;
    },
    faqs: (H) => {
      const { p, limite } = ej(H);
      return [
        { q: '¿El modelo 180 se presenta si dejé el local en marzo?', a: 'Sí. Si en el primer trimestre pagaste alquiler con retención y presentaste el 115, en enero del año siguiente presentas el 180 con lo pagado hasta marzo. El 180 resume el año natural completo, aunque el contrato solo durara unos meses. Si ese año no hubo ningún 115, no hay 180.' },
        { q: '¿Qué pongo en el modelo 180 si el local no tiene referencia catastral?', a: 'El diseño del 180 prevé una situación para inmuebles sin referencia catastral asignada; en ese caso consignas la dirección completa. Es raro en locales: antes de usar esa opción, busca la referencia en el recibo del IBI, en la escritura o en la Sede Electrónica del Catastro con la dirección, o pídesela al casero por escrito.' },
        { q: '¿Hasta cuándo se presenta el modelo 180 del ejercicio 2026?', a: `Hasta el ${H.date(p.fin)}. La regla general es el 31 de enero, pero en 2027 cae en domingo y el plazo pasa al primer día hábil siguiente. Es la fecha que resulta de la Ley 39/2015; la AEAT aún no ha publicado el calendario del contribuyente de 2027, que la confirmará.` },
        { q: `¿El modelo 180 incluye un trastero de menos de ${H.eur(limite)} al año?`, a: `No, si lo pagado en el año a ese casero no supera ${H.eur(limite)}: no hay retención, ni 115, ni 180 por él. Pero el límite se cuenta por casero, no por inmueble. Si el mismo casero te alquila el local y el trastero, sumas las dos rentas y, superado el límite, retienes en ambas y las dos van al 180.` },
        { q: '¿El modelo 180 lo presento yo o mi casero?', a: 'Lo presentas tú, como inquilino que retiene. El casero no presenta ningún resumen de retenciones: se limita a declarar los alquileres en su renta o en su Impuesto sobre Sociedades y a restar las retenciones que le practicaste. Si el casero es empresario, además puede tener que incluirte en su propio modelo 347 como cliente.' },
      ];
    },
  },
  en: {
    slug: 'modelo-180-annual-rent-summary',
    nav: 'Modelo 180 (annual 115 summary)',
    card: 'The annual summary of your 115s: one record per landlord and property.',
    title: 'Modelo 180 2026: annual summary of withholding on rent',
    description: 'Modelo 180 for 2026: one record per landlord, the cadastral reference, reconciling it with your four 115s, the January 2027 deadline and a full-year example.',
    h1: 'Modelo 180: the annual summary of rent on your premises',
    intro: 'Modelo 180 sets out in January what you withheld from each landlord over the year in your modelo 115 returns. Nothing is paid: it informs. Work out below the figure it should show for one property.',
    resume: (H) => {
      const { tipo, total, p } = ej(H);
      return `<p>Modelo 180 is the annual information return for withholding on rent of urban property in Spain. It is filed by an autónomo (self-employed person) who filed any ${H.a('modelo-115', 'modelo 115')} during the year, that is, who withheld ${H.pct(tipo, 0)} from the rent of a shop, office or storeroom. There is nothing to pay: it identifies each landlord (NIF, the Spanish tax ID, and name), the rent paid excluding VAT, the withholding and the property, with its address and cadastral reference (referencia catastral). Total withholding on the 180 must equal the sum of the year's four 115s: in this page's example, a workshop and a storeroom with two different landlords, that is ${H.eur(total, 2)}. The 2026 return is filed in January 2027; since the 31st is a Sunday, the deadline ends on ${H.date(p.fin)}. If all your rents were exempt from withholding, you filed no 115 and you file no 180 either. The tax agency, the AEAT, uses its data for your landlords' returns.</p>`;
    },
    body: (H) => {
      const { tipo, q, tallerBase, almacenBase, tallerRet, almacenRet, total, almacenSujeto, limite, p } = ej(H);
      return `<h2>Who files the 180</h2>
<p>${H.src('rirpf', 'Article 108.3 of the Income Tax Regulation')} requires anyone who withholds on rent to file an annual summary listing the landlords. In practice: if you filed a 115 in any quarter of the year, you file the 180 in January. If the rent on your premises was exempt from withholding (say, because what you paid that landlord does not exceed ${H.eur(limite)} a year, or because they proved their IAE business-tax heading), there was no 115 and there is no 180 for that landlord.</p>
<h2>What it asks for, landlord by landlord</h2>
<ul>
<li><strong>The landlord:</strong> NIF, surname and name or company name, and province of their tax address.</li>
<li><strong>The rent:</strong> form (cash or in kind), the year's withholding base (everything paid excluding VAT), rate applied and withholding. For arrears from an earlier year, the accrual year.</li>
<li><strong>The property:</strong> location type (common territory, Basque Country or Navarre, or no cadastral reference), cadastral reference and full address.</li>
</ul>
<p>The cadastral reference has twenty characters and appears on the IBI (local property tax) bill, in the title deed or on the Land Registry office's website (Sede Electrónica del Catastro). Ask the landlord for it when signing the lease: it is the item that most often holds up the 180. If you rent two properties from the same landlord, each gets its own record with its own reference.</p>
<h2>Example: a year with two landlords</h2>
<p>An autónomo rents a workshop from one landlord all year: ${H.eur(TALLER_ENE)} a month until June and ${H.eur(TALLER_JUL)} from July, after the agreed update. In April they also rent a storeroom from another landlord at ${H.eur(ALMACEN)} a month. The storeroom totals ${H.eur(almacenBase)} over the year, ${almacenSujeto ? 'above' : 'below'} the ${H.eur(limite)} limit, so withholding ${almacenSujeto ? 'applies' : 'does not apply'}. These are the 115s:</p>
${H.table(['Quarter', 'Workshop', 'Storeroom', '115 total'], q.map((x, i) => [`Q${i + 1}`, H.eur(x.taller, 2), H.eur(x.almacen, 2), H.eur(x.taller + x.almacen, 2)]).concat([['Year', H.eur(tallerRet, 2), H.eur(almacenRet, 2), H.eur(total, 2)]]), `Example 2026 modelo 115 returns (withholding at ${H.pct(tipo, 0)})`, ['l', 'r', 'r', 'r'])}
<p>And this is the 180, one record per landlord and property:</p>
${H.table(['Landlord', 'Property', 'Year’s base', 'Withholding'], [
  ['Workshop landlord', 'Workshop (with cadastral reference)', H.eur(tallerBase, 2), H.eur(tallerRet, 2)],
  ['Storeroom landlord', 'Storeroom (with cadastral reference)', H.eur(almacenBase, 2), H.eur(almacenRet, 2)],
  ['Total', '', H.eur(tallerBase + almacenBase, 2), H.eur(tallerRet + almacenRet, 2)],
], 'Example 2026 modelo 180', ['l', 'l', 'r', 'r'])}
<p>The total matches the sum of the four 115s. A mid-year change in rent does not matter: the 180 reports what was paid in the year, not the rent in the lease.</p>
<h2>Reconciling the 180 with the 115s before filing</h2>
<p>Check three points. First, no month is missing and each sits in its year: withholding arises on payment, so a December rent paid late in January goes on the next year's 115 and 180, with the accrual year shown. Second, the base includes items you pay the landlord besides rent, such as IBI passed on, and excludes VAT. Third, a rent agreed as net has been grossed up: the 180 carries the gross base, not what the landlord receives. If a 115 was wrong, correct it with a supplementary return before the 180.</p>
<h2>Deadline and what your landlord sees</h2>
<p>The 180 is filed from 1 to 31 January, online on the AEAT website. For tax year 2026 the last day is a Sunday and the deadline moves to ${H.date(p.fin)} (${H.src('ley39', 'article 30.5 of Act 39/2015')}); the 2027 taxpayer calendar is not yet published, so confirm the date in the ${H.src('aeatCal', 'official calendar')} when it comes out.</p>
<p>With your 180, the AEAT loads into each landlord's tax data the rent received and the withholding they can deduct in their income tax or corporate tax return. A wrong cadastral reference puts the property wrongly in their return. You must also give them a certificate of the year's withholding before the income tax filing period opens. On your side, rents with withholding stay out of your ${H.a('modelo-347', 'modelo 347')}; rents exempt from withholding go in it if that landlord exceeds the threshold. Withholding on wages and professionals has its own summary, ${H.a('modelo-190', 'modelo 190')}.</p>`;
    },
    faqs: (H) => {
      const { p, limite } = ej(H);
      return [
        { q: 'Do I file modelo 180 if I gave up the premises in March?', a: 'Yes. If you paid rent with withholding in the first quarter and filed the 115, you file the 180 the following January with what you paid up to March. The 180 covers the whole calendar year, even if the lease lasted only a few months. If there was no 115 that year, there is no 180.' },
        { q: 'What do I enter in modelo 180 if the premises have no cadastral reference?', a: 'The 180 layout provides a location type for property with no cadastral reference assigned; you then give the full address. It is rare for business premises: before using that option, look for the reference on the IBI bill, in the title deed or on the Catastro website by address, or ask the landlord in writing.' },
        { q: 'What is the deadline for modelo 180 for tax year 2026?', a: `${H.date(p.fin)}. The general rule is 31 January, but in 2027 that is a Sunday and the deadline moves to the next working day. That date results from Act 39/2015; the AEAT has not yet published the 2027 taxpayer calendar, which will confirm it.` },
        { q: `Does modelo 180 include a storeroom costing under ${H.eur(limite)} a year?`, a: `No, if what you paid that landlord in the year does not exceed ${H.eur(limite)}: no withholding, no 115 and no 180 for them. But the limit counts per landlord, not per property. If the same landlord lets you both the premises and the storeroom, you add both rents and, above the limit, withhold on both, and both go in the 180.` },
        { q: 'Who files modelo 180, me or my landlord?', a: 'You do, as the tenant who withholds. The landlord files no withholding summary: they simply report the rent in their income tax or corporate tax return and deduct the withholding you made. If the landlord is in business, they may also have to list you as a client in their own modelo 347.' },
      ];
    },
  },
});
