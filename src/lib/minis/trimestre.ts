import { liquidar303, pago130, plazo, c2, J } from '../engine';
import { T, eur, pct, fecha, trimestreFeld, anioFeld, anioDe, trimDe, siNo, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Calculatrice de l'accueil : le trimestre complet d'un autónomo en estimación directa (303 + 130) et son délai. */
export default (l: L): MiniSpec => ({
  title: T(l, 'Tu trimestre: IVA (303) e IRPF (130)', 'Your quarter: VAT (303) and income tax (130)'),
  cta: T(l, 'Ver el detalle del modelo 303', 'See modelo 303 in detail'),
  exemple: (v) => T(l, `Ejemplo, no son tus datos: ${eur(v.ventas, l)} facturados y ${eur(v.gastos, l)} de gastos con IVA en el trimestre`, `Example, not your figures: ${eur(v.ventas, l)} invoiced and ${eur(v.gastos, l)} of expenses with VAT in the quarter`),
  inputs: [
    { id: 'ret', label: T(l, '¿Tus facturas restan un 15 % o un 7 % de IRPF? (mira una factura tuya)', 'Do your invoices deduct 15% or 7% income tax? (check one of your invoices)'), help: T(l, 'Solo a los profesionales (consultoría, diseño, abogacía…) que facturan a empresas. Comercios y oficios (fontanero, electricista…) no tienen retención.', 'Only professionals (consulting, design, law…) invoicing businesses. Shops and trades (plumber, electrician…) have none.'), def: -1, options: [{ value: '-1', label: T(l, 'Elige una respuesta', 'Pick an answer') }, { value: '0', label: T(l, 'No: vendo a particulares o soy comercio u oficio', 'No: I sell to individuals or run a shop or trade') }, { value: '15', label: T(l, `Sí, ${pct(15 / 100, l)}: soy profesional y facturo a empresas`, `Yes, ${pct(15 / 100, l)}: professional invoicing businesses`) }, { value: '7', label: T(l, `Sí, ${pct(7 / 100, l)}: profesional en mis 3 primeros años`, `Yes, ${pct(7 / 100, l)}: professional in my first 3 years`) }] },
    { id: 'ventas', label: T(l, 'Lo que has vendido o facturado este trimestre, sin IVA', 'What you sold or invoiced this quarter, excluding VAT'), help: T(l, `Sin IVA: si tu factura dice ${eur(1000 * 1.21, l)} con IVA, aquí pones ${eur(1000, l)}.`, `Before VAT: if your invoice says ${eur(1000 * 1.21, l)} with VAT, enter ${eur(1000, l)} here.`), def: 9000, unit: '€', max: 10000000 },
    { id: 'gastos', label: T(l, 'Gastos del trimestre con factura que lleva IVA (pon la base)', 'Expenses this quarter on invoices that carry VAT (enter the base)'), help: T(l, 'Material, gestoría, móvil, alquiler… la base es el importe antes de sumar el IVA.', 'Materials, accountant, phone, rent… the base is the amount before VAT is added.'), def: 2500, unit: '€', max: 10000000 },
    { id: 'cuota', label: T(l, 'Otros gastos del trimestre que no llevan IVA (tus tres cuotas de autónomo, seguros…)', 'Other expenses this quarter with no VAT (your three monthly autónomo fees, insurance…)'), help: T(l, 'No cambian el IVA, pero bajan el IRPF del 130.', 'They do not change VAT but lower the 130 income tax.'), def: 900, unit: '€', max: 10000000 },
    trimestreFeld(l),
    { id: 'antes', label: T(l, '¿Y en los trimestres anteriores de este año?', 'And in the earlier quarters of this year?'), help: T(l, 'El 130 suma todo el año: lo facturado antes cambia lo que pagas ahora.', 'The 130 adds up the whole year: what you invoiced earlier changes what you pay now.'), def: 1, options: [{ value: '1', label: T(l, 'Facturé más o menos lo mismo cada trimestre', 'I invoiced about the same each quarter') }, { value: '0', label: T(l, 'Nada: empecé este trimestre', 'Nothing: I started this quarter') }, { value: '2', label: T(l, 'Otra cifra: la escribo yo', 'A different amount: I will enter it') }], showIf: (v) => v.trimestre > 1 },
    { id: 'tipo', label: T(l, 'IVA de tus ventas', 'VAT on your sales'), def: 21, options: [{ value: '21', label: pct(21 / 100, l) }, { value: '10', label: pct(10 / 100, l) }, { value: '4', label: pct(4 / 100, l) }], help: T(l, 'El general es el 21 %; el 10 % es, por ejemplo, hostelería, alimentos elaborados y algunas reformas de vivienda para particulares; el 4 %, pan y venta de libros. Escritores, traductores y artistas que ceden derechos de autor pueden facturar sin IVA: mira qué pones en tus facturas.', 'Standard is 21%; 10% covers e.g. catering and prepared food; 4% bread and book sales. Writers, translators and artists assigning copyright may invoice without VAT: check your invoices.') },
    { id: 'ingPrev', label: T(l, 'Facturado en los trimestres anteriores de este año, sin IVA', 'Invoiced in the earlier quarters of this year, excluding VAT'), def: 27000, unit: '€', max: 10000000, showIf: (v) => v.trimestre > 1 && v.antes === 2 },
    { id: 'gasPrev', label: T(l, 'Gastos de esos trimestres, sin IVA (cuotas incluidas)', 'Expenses in those quarters, excluding VAT (fees included)'), def: 10200, unit: '€', max: 10000000, showIf: (v) => v.trimestre > 1 && v.antes === 2 },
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
    const ret = Math.max(0, v.ret);
    // Par défaut, les trimestres antérieurs reprennent les chiffres de ce trimestre (testeurs naïfs 2026-11-25 : personne n'a ces cumuls en tête) ; le visiteur le voit et peut répondre « rien » ou saisir.
    const ingPrev = v.antes === 0 ? 0 : v.antes === 2 ? v.ingPrev : v.ventas * (t - 1), gasPrev = v.antes === 0 ? 0 : v.antes === 2 ? v.gasPrev : (v.gastos + v.cuota) * (t - 1);
    const ingresos = v.ventas + (prev ? ingPrev : 0), gastos = v.gastos + v.cuota + (prev ? gasPrev : 0);
    // Les 130 antérieurs déjà payés = le 130 cumulé du trimestre précédent sur les mêmes chiffres (le visiteur ne les connaît pas).
    const pagPrev = prev ? Math.max(0, pago130({ ingresos: ingPrev, gastos: gasPrev, simplificada: v.eds === 1, pagosAnteriores: 0, retenciones: c2(ingPrev * ret / 100), trimestre: t - 1, anio: a }).resultado) : 0;
    const irpf = pago130({ ingresos, gastos, simplificada: v.eds === 1, pagosAnteriores: pagPrev, retenciones: c2(ingresos * ret / 100), trimestre: t, anio: a });
    const total = c2(Math.max(0, iva.resultado) + irpf.resultado);
    const p = plazo('303', t, a);
    return {
      head: v.ret < 0 ? [T(l, `A pagar en el ${t}T (303 + 130)`, `To pay for Q${t} (303 + 130)`), T(l, 'Responde primero a la pregunta del IRPF', 'First answer the income-tax question')] : [T(l, `A pagar en el ${t}T (303 + 130)`, `To pay for Q${t} (303 + 130)`), eur(total, l)],
      rows: [
        [T(l, 'Modelo 303 (IVA, casilla 71)', 'Modelo 303 (VAT, box 71)'), iva.resultado >= 0 ? eur(iva.resultado, l) : T(l, `${eur(-iva.resultado, l)} a tu favor`, `${eur(-iva.resultado, l)} in your favour`)],
        ...(prev && v.antes === 1 ? [[T(l, `Supuesto: lo mismo en los ${t - 1} trimestres anteriores (${eur(ingPrev, l)} facturados); cámbialo arriba`, `Assumed: the same in the ${t - 1} earlier quarters (${eur(ingPrev, l)} invoiced); change it above`), ''] as [string, string]] : []),
        [T(l, `IRPF del año: ${pct(J(a).irpf130.tipo, l)} de ${eur(irpf.c03, l)} (ingresos menos gastos desde enero${irpf.dificil ? `, y menos ${eur(irpf.dificil, l)} de gastos de difícil justificación que la ley te deja restar sin factura` : ''})`, `Income tax for the year: ${pct(J(a).irpf130.tipo, l)} of ${eur(irpf.c03, l)} (income less expenses since January${irpf.dificil ? `, less ${eur(irpf.dificil, l)} of hard-to-document expenses the law lets you deduct without invoices` : ''})`), eur(irpf.c04, l)],
        ...(prev ? [[T(l, 'Menos lo ya pagado en los 130 anteriores de este año (calculado con lo facturado antes)', 'Less the 130s due earlier this year (from your earlier invoicing)'), eur(-pagPrev, l)] as [string, string]] : []),
        [T(l, 'Modelo 130 (IRPF, casilla 19)', 'Modelo 130 (income tax, box 19)'), eur(irpf.resultado, l)],
        [T(l, 'Retenciones que ya te hicieron tus clientes (año)', 'Withholding your clients already made (year)'), eur(irpf.c06, l)],
        [T(l, 'Plazo de los dos', 'Deadline for both'), fecha(p.fin, l)],
      ],
      alert: v.ret < 0 ? T(l, 'Elige arriba si tus facturas restan IRPF (mira una factura tuya): sin esa respuesta, el 130 no es fiable. Abajo, el cálculo sin retención.', 'Pick above whether your invoices deduct income tax (check one): without it the 130 is unreliable. Below, the figures with no withholding.') : v.ret > 0 && irpf.resultado === 0 ? T(l, 'Tus retenciones ya cubren el 130: lo presentas a cero. Si el 70 % de tus ingresos lleva retención, no lo presentas.', 'Your withholding already covers the 130: you file it at zero. If 70% of your income is withheld, you do not file it.') : undefined,
      note: T(l, `El IVA no es un gasto: es el de tus clientes menos el de tus compras.${prev ? ' El 130 es acumulado: ya descuenta los 130 anteriores de este año, calculados con lo que facturaste antes.' : ''} Para revisar lo que te prepara tu gestoría, compara con esas casillas. Si un mismo cliente te paga más de ${eur(J(a).m347.umbral, l)} al año, IVA incluido, y sus facturas no llevan retención de IRPF, presentas además el modelo 347. Los dos se presentan en la sede electrónica de la Agencia Tributaria. Todo se calcula en tu teléfono: no guardamos ni enviamos nada.`, `VAT is not a cost: it is your clients’ VAT minus the VAT on your purchases.${prev ? ' The 130 is cumulative: it already deducts this year’s earlier 130s, worked out from your earlier invoicing.' : ''} To check what your accountant prepares, compare those boxes. If one client pays you more than ${eur(J(a).m347.umbral, l)} a year, VAT included, and its invoices carry no withholding, you also file modelo 347. Both are filed on the tax agency (AEAT) website. Everything is worked out on your phone: nothing is stored or sent.`),
    };
  },
});
