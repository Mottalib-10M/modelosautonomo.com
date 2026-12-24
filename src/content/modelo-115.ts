import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

// Hipótesis de los ejemplos (no son valores legales).
const RENTA = 1_100; // alquiler mensual de un local, sin IVA
const NETO = 8.1e2; // renta mensual "limpia" pactada en otro contrato
const TRASTERO = 70; // alquiler mensual de un trastero para la mercancía

const ej = (H: Helpers) => {
  const iva = H.M.J(2026).iva.general;
  const r = H.M.modelo115({ renta: RENTA });
  const n = H.M.modelo115({ renta: NETO, neto: true });
  return {
    iva, r, n,
    t: H.M.J(2026).retenciones,
    ivaMes: RENTA * iva,
    transferencia: RENTA * (1 + iva) - r.mensual,
    trasteroAnual: TRASTERO * 12,
    trasteroExento: H.M.alquilerSinRetencion(TRASTERO * 12),
    p: [1, 2, 3, 4].map((q) => H.M.plazo('115', q as 1 | 2 | 3 | 4, 2026)),
  };
};

export default defineGuide({
  id: 'modelo-115',
  group: 'retenciones',
  order: 20,
  mini: 'm115',
  tool: 'mini',
  related: ['modelo-180', 'modelo-111', 'modelo-303', 'home'],
  sources: ['rirpf', 'lirpf', 'liva', 'aeatCal', 'ley39'],
  es: {
    slug: 'modelo-115',
    nav: 'Modelo 115 (si alquilas un local)',
    card: 'Alquilas un local: la retención del 19 % y cuándo ingresarla.',
    title: 'Modelo 115 2026: retención del alquiler de tu local',
    description: 'Modelo 115 en 2026: retención del 19 % sobre el alquiler del local sin IVA, excepciones, renta pactada neta, factura del casero, plazos y el resumen anual 180.',
    h1: 'Modelo 115: la retención del alquiler de tu local',
    intro: 'Si alquilas un local, una oficina o una nave urbana para tu actividad, descuentas una retención del alquiler y la ingresas cada trimestre con el modelo 115. Calcula abajo la de tu trimestre.',
    resume: (H) => {
      const { r, t, p } = ej(H);
      return `<p>El modelo 115 lo presenta el autónomo que alquila un inmueble urbano (local, oficina, despacho, nave) para su actividad. Al pagar cada mensualidad descuentas al casero una retención del ${H.pct(t.alquiler, 0)} sobre todo lo que le pagas, sin contar el IVA, el impuesto sobre el valor añadido, y la ingresas en la Agencia Tributaria (AEAT) cada trimestre. Con un alquiler de ${H.eur(RENTA)} al mes, retienes ${H.eur(r.mensual, 2)} mensuales y declaras ${H.eur(r.trimestre, 2)} por trimestre. Hay excepciones: alquileres a un mismo casero que no pasan de ${H.eur(t.alquiler_exento_hasta)} al año, caseros dados de alta en el epígrafe 861 del Impuesto sobre Actividades Económicas (IAE) que acreditan cumplir la condición del valor catastral, y viviendas que una empresa alquila para sus empleados. El plazo son los veinte primeros días del mes siguiente al trimestre: el 4T de 2026 vence el ${H.date(p[3].fin)}. Sin alquiler en el trimestre, no hay 115. En enero, el ${H.a('modelo-180', 'modelo 180')} resume el año por casero.</p>`;
    },
    body: (H) => {
      const { iva, r, n, t, ivaMes, transferencia, trasteroAnual, trasteroExento, p } = ej(H);
      return `<h2>Quién presenta el 115 y sobre qué alquileres</h2>
<p>El ${H.src('rirpf', 'art. 75.2.a del Reglamento del IRPF')} (impuesto sobre la renta de las personas físicas) somete a retención las rentas del arrendamiento o subarrendamiento de inmuebles urbanos. Estás obligado si eres empresario o profesional y el inmueble está afecto a tu actividad: un local comercial, una oficina, un despacho, un almacén o una nave en suelo urbano. Da igual que el casero sea un particular o una sociedad: los dos sufren la retención.</p>
<p>Quedan fuera los inmuebles rústicos, el alquiler de bienes muebles (una máquina, un vehículo) y el alquiler que pagas como particular. Si el casero no reside en España y no tiene aquí establecimiento permanente, la retención no va por el 115, sino por el Impuesto sobre la Renta de No Residentes.</p>
<h2>La base: todo lo que pagas al casero, sin IVA</h2>
<p>Según el art. 100 del Reglamento, la base son todos los conceptos que satisfaces al arrendador, excluido el IVA. Si el contrato te repercute el IBI (impuesto sobre bienes inmuebles) o los gastos de comunidad y se los pagas al casero, también entran en la base. La fianza no es renta: no lleva retención.</p>
<p>Ejemplo con un local de ${H.eur(RENTA)} al mes:</p>
${H.table(['Concepto de la factura mensual', 'Importe'], [
  ['Base (renta del local)', H.eur(RENTA, 2)],
  [`IVA (${H.pct(iva, 0)})`, H.eur(ivaMes, 2)],
  [`Retención (${H.pct(t.alquiler, 0)} de la base)`, `-${H.eur(r.mensual, 2)}`],
  ['Lo que transfieres al casero', H.eur(transferencia, 2)],
], 'Factura del casero con retención', ['l', 'r'])}
<p>El casero, aunque sea un particular, emite factura con IVA: el alquiler de un local es una operación sujeta y no exenta (${H.src('liva', 'Ley del IVA')}). Tú deduces ese IVA en tu ${H.a('modelo-303', 'modelo 303')} y el gasto deducible en tu renta es la base completa, ${H.eur(RENTA, 2)}, no lo que transfieres. Al trimestre ingresas ${H.eur(r.trimestre, 2)}; al año, ${H.eur(r.anual, 2)}.</p>
<h2>Cuando el contrato fija una renta neta</h2>
<p>Algunos contratos dicen que el casero cobra una cantidad “libre de retenciones”. Entonces la retención la asumes tú, y la base se eleva al íntegro: renta neta dividida entre uno menos el tipo. Con ${H.eur(NETO)} netos al mes, la base es ${H.eur(n.base, 2)} y la retención ${H.eur(n.mensual, 2)}. El casero recibe sus ${H.eur(n.alArrendador, 2)} y tú declaras ${H.eur(n.trimestre, 2)} por trimestre. Tu gasto deducible es esa base elevada, y la factura del casero debe reflejarla.</p>
<!--mini:m180-->
<h2>Alquileres sin retención</h2>
<p>El art. 75.3.g del Reglamento enumera los casos en que no retienes:</p>
<ul>
<li><strong>Importe pequeño.</strong> Si lo que pagas en el año a un mismo casero no supera ${H.eur(t.alquiler_exento_hasta)}. Un trastero de ${H.eur(TRASTERO)} al mes suma ${H.eur(trasteroAnual)} al año: ${trasteroExento ? 'sin retención' : 'con retención'}.</li>
<li><strong>Casero en el epígrafe 861.</strong> Cuando su actividad está en el epígrafe 861 del IAE (alquiler de inmuebles urbanos) o en otro que faculte para alquilar, y, aplicando las reglas de cuota de ese grupo de epígrafes al valor catastral de los inmuebles alquilados, no resulta cuota cero. El casero debe acreditártelo; guarda el justificante, porque sin él la AEAT te exigirá la retención.</li>
<li><strong>Vivienda para empleados.</strong> El alquiler de una vivienda que una empresa contrata para sus trabajadores.</li>
</ul>
<p>Si trabajas desde casa, distingue dos casos. En una vivienda de tu propiedad no pagas alquiler, así que no hay 115. Si vives de alquiler y afectas una habitación a tu actividad, el contrato es de vivienda; la Dirección General de Tributos (DGT) ha analizado en consultas si la parte proporcional del alquiler afecta a la actividad lleva retención. Antes de deducir ese gasto o de dejar de retener, revisa la doctrina vigente en su buscador de consultas.</p>
<h2>Plazos y declaración negativa</h2>
${H.table(['Trimestre', 'Plazo de 2026', 'Domiciliación hasta'], [
  ['1T', H.date(p[0].fin), p[0].domiciliacion ? H.date(p[0].domiciliacion) : '-'],
  ['2T', H.date(p[1].fin), p[1].domiciliacion ? H.date(p[1].domiciliacion) : '-'],
  ['3T', H.date(p[2].fin), p[2].domiciliacion ? H.date(p[2].domiciliacion) : '-'],
  ['4T', H.date(p[3].fin), H.date(p[3].domiciliacion!)],
], 'Plazos del modelo 115 (art. 108 del Reglamento del IRPF)', ['l', 'r', 'r'])}
<p>Un último día en sábado, domingo o festivo nacional pasa al siguiente día hábil (${H.src('ley39', 'art. 30.5 de la Ley 39/2015')}); la fecha de domiciliación del 4T es la del ${H.src('aeatCal', 'calendario del contribuyente de 2027')}. En el formulario, la casilla 01 es el número de caseros, la 02 la base, la 03 las retenciones, la 04 lo ingresado en una declaración anterior si presentas una complementaria y la 05 el resultado. Si en un trimestre no pagas alquileres sujetos, no presentas declaración negativa. La obligación de retener nace cuando pagas la renta (art. 78.1 del Reglamento): si pagas tarde, la retención va al 115 del trimestre en que pagas. Las retenciones de nóminas y de profesionales van aparte, en el ${H.a('modelo-111', 'modelo 111')}.</p>`;
    },
    faqs: (H) => {
      const { t } = ej(H);
      return [
        { q: '¿El modelo 115 se presenta si el casero es un particular?', a: 'Sí. La retención depende de quién paga y de qué inmueble se alquila, no de quién cobra. Si eres autónomo y alquilas un local urbano para tu actividad, retienes tanto si el casero es una persona física como si es una sociedad. Solo te libras en los casos tasados del art. 75.3 del Reglamento del IRPF, que el casero debe acreditarte.' },
        { q: '¿En el modelo 115 entran el IBI y la comunidad que me repercute el casero?', a: 'Sí, si se los pagas al casero. La base de retención son todos los conceptos que le satisfaces, salvo el IVA. El IBI o los gastos de comunidad repercutidos en la factura suben la base y, con ella, la retención. Si pagas tú directamente a la comunidad o al ayuntamiento, ese importe no pasa por el casero y no entra.' },
        { q: '¿El modelo 115 se presenta en los meses en que el local está vacío o en carencia?', a: 'Si el contrato pacta meses de carencia sin renta, en esos meses no hay retención porque no pagas nada. Si un trimestre entero no hay renta exigible, no presentas el 115: no existe declaración negativa obligatoria. Cuando empiezas a pagar de nuevo, vuelves a presentarlo en el trimestre correspondiente.' },
        { q: `¿Con el modelo 115 se retiene a un garaje de menos de ${H.eur(t.alquiler_exento_hasta)} al año?`, a: `No, si el total anual pagado a ese mismo casero no supera ${H.eur(t.alquiler_exento_hasta)}. El límite se mide por arrendador y año, no por contrato: si el mismo casero te alquila también el local, sumas las dos rentas y, si pasas del límite, retienes en ambas.` },
        { q: '¿Qué hago con el modelo 115 si el contrato no menciona la retención?', a: 'Retienes igualmente: la obligación viene del Reglamento del IRPF, no del contrato. Si el contrato fija la renta sin más, esa cifra es la base y le transfieres la renta más IVA menos la retención. Si dice que el casero cobra una cantidad neta, elevas la base al íntegro. Conviene aclararlo por escrito para evitar discusiones.' },
      ];
    },
  },
  en: {
    slug: 'modelo-115-rent-withholding',
    nav: 'Modelo 115 (if you rent premises)',
    card: 'Renting premises: the 19% withholding and when to pay it in.',
    title: 'Modelo 115 2026: withholding on the rent of your premises',
    description: 'Modelo 115 in 2026: 19% withholding on business rent excluding VAT, exceptions, leases with a net rent, the landlord’s invoice, deadlines and the annual 180.',
    h1: 'Modelo 115: withholding on the rent of your premises',
    intro: 'If you rent a shop, office or urban warehouse in Spain for your business, you deduct withholding from the rent and pay it in every quarter with modelo 115. Work out your quarter below.',
    resume: (H) => {
      const { r, t, p } = ej(H);
      return `<p>Modelo 115 is filed by an autónomo (self-employed person in Spain) who rents urban property (a shop, office, consulting room, warehouse) for the business. On each monthly payment you deduct ${H.pct(t.alquiler, 0)} withholding (retención) from everything you pay the landlord, leaving out IVA, Spanish VAT, and pay it in to the tax agency, the AEAT, every quarter. With rent of ${H.eur(RENTA)} a month you withhold ${H.eur(r.mensual, 2)} monthly and report ${H.eur(r.trimestre, 2)} per quarter. There are exceptions: rents paid to one landlord that do not exceed ${H.eur(t.alquiler_exento_hasta)} a year, landlords registered under heading 861 of the IAE, the business activity tax, who prove they meet the cadastral value condition, and flats a company rents for its staff. The deadline is the first twenty days of the month after the quarter: Q4 2026 is due on ${H.date(p[3].fin)}. No rent in the quarter, no 115. In January, ${H.a('modelo-180', 'modelo 180')} summarises the year per landlord.</p>`;
    },
    body: (H) => {
      const { iva, r, n, t, ivaMes, transferencia, trasteroAnual, trasteroExento, p } = ej(H);
      return `<h2>Who files the 115 and on which rents</h2>
<p>${H.src('rirpf', 'Article 75.2.a of the Income Tax Regulation')} makes rent from leasing or subleasing urban property subject to withholding. You are caught if you are in business and the property is used for your activity: a shop, office, consulting room, storeroom or warehouse on urban land. Whether the landlord is a private individual or a company makes no difference: both suffer withholding.</p>
<p>Rural property, rented equipment (a machine, a vehicle) and rent you pay as a private person are outside the rule. If the landlord is not resident in Spain and has no permanent establishment here, the withholding does not go through the 115 but through non-resident income tax.</p>
<h2>The base: everything you pay the landlord, excluding VAT</h2>
<p>Under article 100 of the Regulation, the base is every item you pay the landlord, excluding VAT. If the lease passes on the IBI (local property tax) or service charges and you pay them to the landlord, they join the base. The deposit (fianza) is not rent and carries no withholding.</p>
<p>Example with premises at ${H.eur(RENTA)} a month:</p>
${H.table(['Item on the monthly invoice', 'Amount'], [
  ['Base (rent)', H.eur(RENTA, 2)],
  [`VAT (${H.pct(iva, 0)})`, H.eur(ivaMes, 2)],
  [`Withholding (${H.pct(t.alquiler, 0)} of the base)`, `-${H.eur(r.mensual, 2)}`],
  ['What you transfer to the landlord', H.eur(transferencia, 2)],
], 'Landlord’s invoice with withholding', ['l', 'r'])}
<p>The landlord, even a private individual, issues an invoice with VAT: renting business premises is a taxable, non-exempt supply (${H.src('liva', 'VAT Act')}). You reclaim that VAT in your ${H.a('modelo-303', 'modelo 303')}, and the deductible expense in your income tax is the full base, ${H.eur(RENTA, 2)}, not what you transfer. Each quarter you pay in ${H.eur(r.trimestre, 2)}; over the year, ${H.eur(r.anual, 2)}.</p>
<h2>When the lease sets a net rent</h2>
<p>Some leases say the landlord receives a sum “free of withholding”. You then bear the withholding, and the base is grossed up: net rent divided by one minus the rate. With ${H.eur(NETO)} net a month, the base is ${H.eur(n.base, 2)} and the withholding ${H.eur(n.mensual, 2)}. The landlord receives their ${H.eur(n.alArrendador, 2)} and you report ${H.eur(n.trimestre, 2)} per quarter. Your deductible expense is that grossed-up base, and the landlord's invoice should show it.</p>
<!--mini:m180-->
<h2>Rents without withholding</h2>
<p>Article 75.3.g of the Regulation lists the cases where you do not withhold:</p>
<ul>
<li><strong>Small amounts.</strong> If what you pay one landlord in the year does not exceed ${H.eur(t.alquiler_exento_hasta)}. A storeroom at ${H.eur(TRASTERO)} a month adds up to ${H.eur(trasteroAnual)} a year: ${trasteroExento ? 'no withholding' : 'withholding applies'}.</li>
<li><strong>Landlord under heading 861.</strong> When their activity is classified under heading 861 of the IAE (renting urban property) or another heading allowing lettings, and, applying the quota rules of that heading to the cadastral value of the let property, the quota is not zero. The landlord must prove it to you; keep the evidence, because without it the AEAT will claim the withholding from you.</li>
<li><strong>Staff housing.</strong> A flat a company rents for its employees.</li>
</ul>
<p>If you work from home, two cases differ. In a home you own there is no rent, so no 115. If you rent your home and use one room for the business, the lease is a residential one; the DGT, the tax rulings directorate, has looked in binding rulings at whether the share of rent used for the business carries withholding. Before deducting that expense or deciding not to withhold, check current doctrine in its rulings database.</p>
<h2>Deadlines and nil returns</h2>
${H.table(['Quarter', '2026 deadline', 'Direct debit until'], [
  ['Q1', H.date(p[0].fin), p[0].domiciliacion ? H.date(p[0].domiciliacion) : '-'],
  ['Q2', H.date(p[1].fin), p[1].domiciliacion ? H.date(p[1].domiciliacion) : '-'],
  ['Q3', H.date(p[2].fin), p[2].domiciliacion ? H.date(p[2].domiciliacion) : '-'],
  ['Q4', H.date(p[3].fin), H.date(p[3].domiciliacion!)],
], 'Modelo 115 deadlines (article 108 of the Income Tax Regulation)', ['l', 'r', 'r'])}
<p>A last day on a Saturday, Sunday or national holiday moves to the next working day (${H.src('ley39', 'article 30.5 of Act 39/2015')}); the Q4 direct debit date is the one in the ${H.src('aeatCal', '2027 taxpayer calendar')}. On the form, box (casilla) 01 is the number of landlords, 02 the base, 03 the withholding, 04 what an earlier return already paid if you file a supplementary one, and 05 the result. If you pay no rent subject to withholding in a quarter, you file no nil return. The duty to withhold arises when you pay the rent (article 78.1 of the Regulation): if you pay late, the withholding goes on the 115 for the quarter in which you pay. Withholding on wages and professionals goes separately, on ${H.a('modelo-111', 'modelo 111')}.</p>`;
    },
    faqs: (H) => {
      const { t } = ej(H);
      return [
        { q: 'Do I file modelo 115 if my landlord is a private individual?', a: 'Yes. Withholding depends on who pays and what is rented, not on who receives the rent. If you are an autónomo renting urban premises for your business, you withhold whether the landlord is an individual or a company. You are only spared in the specific cases of article 75.3 of the Income Tax Regulation, which the landlord must prove.' },
        { q: 'Does modelo 115 include the IBI and service charges the landlord passes on?', a: 'Yes, if you pay them to the landlord. The withholding base is every item you pay them, except VAT. IBI or service charges passed on in the invoice raise the base and so the withholding. If you pay the owners’ association or the town hall directly, that amount does not go through the landlord and stays out.' },
        { q: 'Is modelo 115 filed for rent-free months while the premises are being fitted out?', a: 'If the lease agrees rent-free months, there is no withholding in them because you pay nothing. If a whole quarter has no rent due, you file no 115: there is no compulsory nil return. Once you start paying again, you file again for that quarter.' },
        { q: `Under modelo 115, do I withhold on a garage costing under ${H.eur(t.alquiler_exento_hasta)} a year?`, a: `No, if the yearly total paid to that same landlord does not exceed ${H.eur(t.alquiler_exento_hasta)}. The limit is measured per landlord and year, not per lease: if the same landlord also lets you the premises, you add both rents and, above the limit, withhold on both.` },
        { q: 'What do I do about modelo 115 if the lease says nothing about withholding?', a: 'You withhold anyway: the duty comes from the Income Tax Regulation, not from the lease. If the lease simply states the rent, that figure is the base and you transfer rent plus VAT minus withholding. If it says the landlord receives a net sum, you gross the base up. Put it in writing to avoid disputes.' },
      ];
    },
  },
});
