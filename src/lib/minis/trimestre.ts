import { liquidar303, pago130, plazo, c2 } from '../engine';
import { T, eur, pct, fecha, trimestreFeld, anioFeld, anioDe, trimDe, siNo, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Calculatrice de l'accueil : le trimestre complet d'un autónomo en estimación directa (303 + 130) et son délai. */
export default (l: L): MiniSpec => ({
  title: T(l, 'Tu trimestre: IVA (303) e IRPF (130)', 'Your quarter: VAT (303) and income tax (130)'),
  cta: T(l, 'Ver el detalle del modelo 303', 'See modelo 303 in detail'),
  exemple: (v) => T(l, `Ejemplo, no son tus datos: ${eur(v.ventas, l)} facturados y ${eur(v.gastos, l)} de gastos con IVA en el trimestre`, `Example, not your figures: ${eur(v.ventas, l)} invoiced and ${eur(v.gastos, l)} of expenses with VAT in the quarter`),
  inputs: [
    { id: 'ventas', label: T(l, 'Lo que has vendido o facturado este trimestre, sin IVA', 'What you sold or invoiced this quarter, excluding VAT'), help: T(l, 'Suma de tus ventas antes de IVA. ¿Tienda en recargo de equivalencia? No presentas el 303: mira solo el 130.', 'Your sales before VAT. Shop under the equivalence surcharge? You file no 303 for your sales: look only at the 130.'), def: 9000, unit: '€', max: 10000000 },
    { id: 'ret', label: T(l, '¿Quién te paga? (cambia el IRPF)', 'Who pays you? (changes income tax)'), help: T(l, 'Si facturas a empresas o autónomos como profesional, te retienen IRPF en cada factura.', 'If you invoice businesses as a professional, they withhold income tax on each invoice.'), def: 0, options: [{ value: '0', label: T(l, 'A particulares (sin retención)', 'Individuals (no withholding)') }, { value: '15', label: T(l, `A empresas o autónomos (retención ${pct(15 / 100, l)})`, `Businesses (${pct(15 / 100, l)} withholding)`) }, { value: '7', label: T(l, `A empresas, en mis 3 primeros años (${pct(7 / 100, l)})`, `Businesses, in my first 3 years (${pct(7 / 100, l)})`) }] },
    { id: 'gastos', label: T(l, 'Gastos del trimestre con factura que lleva IVA (pon la base)', 'Expenses this quarter on invoices that carry VAT (enter the base)'), help: T(l, 'Material, gestoría, móvil, alquiler… la base es el importe antes de sumar el IVA.', 'Materials, accountant, phone, rent… the base is the amount before VAT is added.'), def: 2500, unit: '€', max: 10000000 },
    { id: 'cuota', label: T(l, 'Otros gastos que no llevan IVA (cuota de autónomo, seguros…)', 'Other expenses that carry no VAT (autónomo fee, insurance…)'), help: T(l, 'No cambian el IVA, pero bajan el IRPF del 130.', 'They do not change VAT but lower the 130 income tax.'), def: 900, unit: '€', max: 10000000 },
    trimestreFeld(l),
    { id: 'tipo', label: T(l, 'IVA de tus ventas', 'VAT on your sales'), def: 21, options: [{ value: '21', label: pct(21 / 100, l) }, { value: '10', label: pct(10 / 100, l) }, { value: '4', label: pct(4 / 100, l) }], avance: true },
    { id: 'ingPrev', label: T(l, 'Facturado antes este año (desde enero hasta el trimestre anterior), sin IVA', 'Invoiced earlier this year (January to last quarter), excluding VAT'), help: T(l, 'Pon 0 si empezaste este trimestre.', 'Enter 0 if you started this quarter.'), def: 27000, unit: '€', max: 10000000, showIf: (v) => v.trimestre > 1 },
    { id: 'gasPrev', label: T(l, 'Gastos de esos trimestres anteriores, sin IVA', 'Expenses in those earlier quarters, excluding VAT'), def: 10200, unit: '€', max: 10000000, showIf: (v) => v.trimestre > 1 },
    { id: 'comp', label: T(l, 'IVA a compensar de trimestres anteriores', 'VAT to offset from earlier quarters'), def: 0, unit: '€', max: 10000000, avance: true },
    { id: 'eds', label: T(l, 'Estimación directa simplificada', 'Simplified direct assessment'), def: 1, options: siNo(l), avance: true },
    anioFeld(l),
  ],
  run: (v) => {
    const t = trimDe(v), a = anioDe(v);
    const tipo = v.tipo === 10 ? 'reducido' : v.tipo === 4 ? 'superreducido' : 'general';
    const conIva = v.gastos;
    const iva = liquidar303({ ventas: { [tipo]: v.ventas }, compras: { general: conIva }, compensarAnterior: v.comp, trimestre: t, anio: a });
    const prev = t > 1;
    const ingresos = v.ventas + (prev ? v.ingPrev : 0), gastos = v.gastos + v.cuota + (prev ? v.gasPrev : 0);
    // Les 130 antérieurs déjà payés = le 130 cumulé du trimestre précédent sur les mêmes chiffres (le visiteur ne les connaît pas).
    const pagPrev = prev ? Math.max(0, pago130({ ingresos: v.ingPrev, gastos: v.gasPrev, simplificada: v.eds === 1, pagosAnteriores: 0, retenciones: c2(v.ingPrev * v.ret / 100), trimestre: t - 1, anio: a }).resultado) : 0;
    const irpf = pago130({ ingresos, gastos, simplificada: v.eds === 1, pagosAnteriores: pagPrev, retenciones: c2(ingresos * v.ret / 100), trimestre: t, anio: a });
    const total = c2(Math.max(0, iva.resultado) + irpf.resultado);
    const p = plazo('303', t, a);
    return {
      head: [T(l, `A pagar en el ${t}T (303 + 130)`, `To pay for Q${t} (303 + 130)`), eur(total, l)],
      rows: [
        [T(l, 'Modelo 303 (IVA)', 'Modelo 303 (VAT)'), iva.resultado >= 0 ? eur(iva.resultado, l) : T(l, `${eur(-iva.resultado, l)} a tu favor`, `${eur(-iva.resultado, l)} in your favour`)],
        [T(l, 'Modelo 130 (IRPF)', 'Modelo 130 (income tax)'), eur(irpf.resultado, l)],
        [T(l, 'Retenciones que ya te hicieron tus clientes (año)', 'Withholding your clients already made (year)'), eur(irpf.c06, l)],
        [T(l, 'Plazo de los dos', 'Deadline for both'), fecha(p.fin, l)],
      ],
      alert: v.ret > 0 && irpf.resultado === 0 ? T(l, 'Tus retenciones ya cubren el 130: lo presentas a cero. Si el 70 % de tus ingresos lleva retención, no lo presentas.', 'Your withholding already covers the 130: you file it at zero. If 70% of your income is withheld, you do not file it.') : undefined,
      note: T(l, `El IVA no es un gasto: es el de tus clientes menos el de tus compras.${prev ? ' El 130 es acumulado: ya descuenta lo que pagaste en los 130 anteriores de este año.' : ''} Los dos se presentan en la sede electrónica de la Agencia Tributaria. Todo se calcula en tu teléfono: no guardamos ni enviamos nada.`, `VAT is not a cost: it is your clients’ VAT minus the VAT on your purchases.${prev ? ' The 130 is cumulative: it already deducts what you paid in this year’s earlier 130s.' : ''} Both are filed on the tax agency (AEAT) website. Everything is worked out on your phone: nothing is stored or sent.`),
    };
  },
});
