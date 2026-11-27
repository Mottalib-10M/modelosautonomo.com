import { liquidar303, pago130, plazo, c2, J } from '../engine';
import { T, eur, pct, fecha, trimestreFeld, anioFeld, anioDe, trimDe, siNo, EX, enSede, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Calculatrice de l'accueil : le trimestre complet d'un autónomo en estimación directa (303 + 130) et son délai. */
export default (l: L): MiniSpec => ({
  title: T(l, 'Tu trimestre: IVA (303) e IRPF (130)', 'Your quarter: VAT (303) and income tax (130)'),
  cta: T(l, 'Ver el detalle del modelo 303', 'See modelo 303 in detail'),
  exemple: (v) => T(l, `Ejemplo, no son tus datos: ${eur(v.ventas, l)} facturados y ${eur(v.gastos, l)} de gastos con IVA en el trimestre`, `Example, not your figures: ${eur(v.ventas, l)} invoiced and ${eur(v.gastos, l)} of expenses with VAT in the quarter`),
  inputs: [
    { id: 'ret', label: T(l, '¿Tus facturas restan un 15 % o un 7 % de IRPF? (mira una factura tuya)', 'Do your invoices deduct 15% or 7% income tax? (check one of your invoices)'), help: T(l, 'Solo a los profesionales (consultoría, diseño, abogacía…) que facturan a empresas. Comercios y oficios (fontanero, electricista…) no tienen retención.', 'Only professionals (consulting, design, law…) invoicing businesses. Shops and trades (plumber, electrician…) have none.'), def: 0, choisir: T(l, 'Elige una respuesta', 'Pick an answer'), options: [{ value: '1', label: T(l, 'No: vendo a particulares o soy comercio u oficio', 'No: I sell to individuals or run a shop or trade') }, { value: '15', label: T(l, `Sí, ${pct(15 / 100, l)}: soy profesional y facturo a empresas`, `Yes, ${pct(15 / 100, l)}: professional invoicing businesses`) }, { value: '7', label: T(l, `Sí, ${pct(7 / 100, l)}: profesional en mis 3 primeros años`, `Yes, ${pct(7 / 100, l)}: professional in my first 3 years`) }] },
    { id: 'ventas', label: T(l, 'Lo que has vendido o facturado este trimestre, sin IVA', 'What you sold or invoiced this quarter, excluding VAT'), help: T(l, `Sin IVA: si tu factura dice ${eur(1000 * 1.21, l)} con IVA, aquí pones ${eur(1000, l)}.`, `Before VAT: if your invoice says ${eur(1000 * 1.21, l)} with VAT, enter ${eur(1000, l)} here.`), def: EX.ventas, unit: '€', max: 10000000 },
    { id: 'gastos', label: T(l, 'Gastos del trimestre con factura que lleva IVA (pon la base)', 'Expenses this quarter on invoices that carry VAT (enter the base)'), help: T(l, 'Material, gestoría, móvil, alquiler… la base es el importe antes de sumar el IVA.', 'Materials, accountant, phone, rent… the base is the amount before VAT is added.'), def: EX.gastos, unit: '€', max: 10000000 },
    { id: 'cuota', label: T(l, 'Otros gastos del trimestre que no llevan IVA (tus tres cuotas de autónomo, seguros…)', 'Other expenses this quarter with no VAT (your three monthly autónomo fees, insurance…)'), help: T(l, 'No cambian el IVA, pero bajan el IRPF del 130.', 'They do not change VAT but lower the 130 income tax.'), def: EX.cuota, unit: '€', max: 10000000 },
    trimestreFeld(l),
    { id: 'antes', label: T(l, '¿Y en los trimestres anteriores de este año?', 'And in the earlier quarters of this year?'), help: T(l, 'El 130 suma todo el año: lo facturado antes cambia lo que pagas ahora.', 'The 130 adds up the whole year: what you invoiced earlier changes what you pay now.'), def: 1, options: [{ value: '1', label: T(l, 'Facturé más o menos lo mismo cada trimestre', 'I invoiced about the same each quarter') }, { value: '0', label: T(l, 'Nada: empecé este trimestre', 'Nothing: I started this quarter') }, { value: '2', label: T(l, 'Otra cifra: la escribo yo', 'A different amount: I will enter it') }], showIf: (v) => v.trimestre > 1 },
    { id: 'tipo', label: T(l, 'IVA de tus ventas', 'VAT on your sales'), def: 21, options: [{ value: '21', label: pct(21 / 100, l) }, { value: '10', label: pct(10 / 100, l) }, { value: '4', label: pct(4 / 100, l) }], help: T(l, 'El general es el 21 %; el 10 % es, por ejemplo, hostelería, alimentos elaborados y algunas reformas de vivienda para particulares; el 4 %, pan y venta de libros. Escritores, traductores y artistas que ceden derechos de autor pueden facturar sin IVA: mira qué pones en tus facturas.', 'Standard is 21%; 10% covers e.g. catering and prepared food; 4% bread and book sales. Writers, translators and artists assigning copyright may invoice without VAT: check your invoices.') },
    { id: 'ingPrev', label: T(l, 'Facturado en los trimestres anteriores de este año, sin IVA', 'Invoiced in the earlier quarters of this year, excluding VAT'), def: EX.ventas * 3, unit: '€', max: 10000000, showIf: (v) => v.trimestre > 1 && v.antes === 2 },
    { id: 'gasPrev', label: T(l, 'Gastos de esos trimestres, sin IVA (cuotas incluidas)', 'Expenses in those quarters, excluding VAT (fees included)'), def: (EX.gastos + EX.cuota) * 3, unit: '€', max: 10000000, showIf: (v) => v.trimestre > 1 && v.antes === 2 },
    { id: 'comp', label: T(l, 'IVA a compensar de trimestres anteriores', 'VAT to offset from earlier quarters'), def: 0, unit: '€', max: 10000000, avance: true },
    { id: 'eds', label: T(l, 'Estimación directa simplificada (la de casi todos los autónomos)', 'Simplified direct assessment (the one almost every autónomo uses)'), def: 1, options: siNo(l), avance: true },
    anioFeld(l),
  ],
  run: (v) => {
    const t = trimDe(v), a = anioDe(v);
    const tipo = v.tipo === 10 ? 'reducido' : v.tipo === 4 ? 'superreducido' : 'general';
    const conIva = v.gastos;
    const iva = liquidar303({ ventas: { [tipo]: v.ventas }, compras: { general: conIva }, compensarAnterior: v.comp, trimestre: t, anio: a });
    const prev = t > 1;
    const ret = v.ret === 1 ? 0 : v.ret; // « 1 » = sin retención (0 est le choix vide de la trame)
    // Par défaut, les trimestres antérieurs reprennent les chiffres de ce trimestre (testeurs naïfs 2026-11-25 : personne n'a ces cumuls en tête) ; le visiteur le voit et peut répondre « rien » ou saisir.
    const ingPrev = v.antes === 0 ? 0 : v.antes === 2 ? v.ingPrev : v.ventas * (t - 1), gasPrev = v.antes === 0 ? 0 : v.antes === 2 ? v.gasPrev : (v.gastos + v.cuota) * (t - 1);
    const ingresos = v.ventas + (prev ? ingPrev : 0), gastos = v.gastos + v.cuota + (prev ? gasPrev : 0);
    // Les 130 antérieurs déjà payés = le 130 cumulé du trimestre précédent sur les mêmes chiffres (le visiteur ne les connaît pas).
    const pagPrev = prev ? Math.max(0, pago130({ ingresos: ingPrev, gastos: gasPrev, simplificada: v.eds === 1, pagosAnteriores: 0, retenciones: c2(ingPrev * ret / 100), trimestre: (t - 1) as 1 | 2 | 3 | 4, anio: a }).resultado) : 0;
    const irpf = pago130({ ingresos, gastos, simplificada: v.eds === 1, pagosAnteriores: pagPrev, retenciones: c2(ingresos * ret / 100), trimestre: t, anio: a });
    const total = c2(Math.max(0, iva.resultado) + irpf.resultado);
    const p = plazo('303', t, a);
    const supuesto = prev && v.antes === 1 ? T(l, `Supuesto: lo mismo en los ${t - 1} trimestres anteriores (${eur(ingPrev, l)} facturados); cámbialo arriba. `, `Assumed: the same in the ${t - 1} earlier quarters (${eur(ingPrev, l)} invoiced); change it above. `) : '';
    const exento = pct(J(a).irpf130.exencion_retencion, l);
    return {
      head: [T(l, `A pagar en el ${t}T (303 + 130)`, `To pay for Q${t} (303 + 130)`), eur(total, l)],
      rows: [
        [T(l, 'IVA (modelo 303)', 'VAT (modelo 303)'), iva.resultado >= 0 ? eur(iva.resultado, l) : T(l, `${eur(-iva.resultado, l)} a tu favor`, `${eur(-iva.resultado, l)} in your favour`)],
        [T(l, 'IRPF (modelo 130)', 'Income tax (modelo 130)'), eur(irpf.resultado, l)],
        [T(l, 'Plazo de los dos', 'Deadline for both'), fecha(p.fin, l)],
      ],
      // Barème et casillas (jargon relevé par les 3 testeurs du tour 07) : dans « Detalles ».
      details: [
        [T(l, `IRPF del año: ${pct(J(a).irpf130.tipo, l)} de ${eur(irpf.c03, l)} (ingresos menos gastos desde enero${irpf.dificil ? `, y menos ${eur(irpf.dificil, l)} de gastos de difícil justificación que la ley te deja restar sin factura` : ''})`, `Income tax for the year: ${pct(J(a).irpf130.tipo, l)} of ${eur(irpf.c03, l)} (income less expenses since January${irpf.dificil ? `, less ${eur(irpf.dificil, l)} of hard-to-document expenses the law lets you deduct without invoices` : ''})`), eur(irpf.c04, l)],
        ...(prev && pagPrev > 0 ? [[T(l, 'Menos lo ya pagado en los 130 anteriores de este año (calculado con lo facturado antes)', 'Less the 130s due earlier this year (from your earlier invoicing)'), eur(-pagPrev, l)] as [string, string]] : []),
        ...(irpf.c06 > 0 ? [[T(l, 'Menos las retenciones que ya te hicieron tus clientes (año)', 'Less the withholding your clients already made (year)'), eur(-irpf.c06, l)] as [string, string]] : []),
        [T(l, 'Para comparar con tu gestoría: casilla 71 del 303 y casilla 19 del 130', 'To check your accountant’s figures: box 71 of the 303 and box 19 of the 130'), T(l, `${eur(iva.resultado, l)} y ${eur(irpf.resultado, l)}`, `${eur(iva.resultado, l)} and ${eur(irpf.resultado, l)}`)],
      ],
      // Art. 109.2 y 109.5 RIRPF (boe.es, leído el 27/11/2026) : la dispensa de los profesionales mira el año natural anterior ; al empezar, el propio trimestre.
      alert: ret > 0 && irpf.resultado === 0 ? T(l, `Tus retenciones ya cubren el 130: este trimestre sale a 0 € y lo presentas sin pagar. Solo dejas de presentarlo si el año pasado al menos el ${exento} de tus ingresos de la actividad llevó retención (si empezaste este año, cuenta el propio trimestre).`, `Your withholding already covers the 130: this quarter comes to €0 and you file it without paying. You only stop filing it if last year at least ${exento} of your business income was withheld (if you started this year, the quarter itself counts).`) : undefined,
      note: T(l, `${supuesto}El IVA no es un gasto: es el de tus clientes menos el de tus compras. Si un mismo cliente te paga más de ${eur(J(a).m347.umbral, l)} al año, IVA incluido, y sus facturas no llevan retención de IRPF, presentas además el modelo 347. Todo se calcula en tu teléfono: no guardamos ni enviamos nada.`, `${supuesto}VAT is not a cost: it is your clients’ VAT minus the VAT on your purchases. If one client pays you more than ${eur(J(a).m347.umbral, l)} a year, VAT included, and its invoices carry no withholding, you also file modelo 347. Everything is worked out on your phone: nothing is stored or sent.`),
      ensuite: enSede(l, ['el 303 y el 130', 'the 303 and the 130'], p.fin),
    };
  },
});
