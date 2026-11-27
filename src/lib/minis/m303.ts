import { liquidar303, plazo } from '../engine';
import { T, eur, fecha, trimestreFeld, anioFeld, anioDe, trimDe, EX, trimestreHoy, enSede, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Modelo 303 : IVA devengado − IVA deducible − cuotas a compensar, avec le délai du trimestre. */
export default (l: L): MiniSpec => ({
  title: T(l, 'Calcula tu modelo 303', 'Work out your modelo 303'),
  cta: T(l, 'Calcular también el modelo 130', 'Also work out modelo 130'),
  exemple: (v) => T(l, `Ejemplo: ${eur(v.v21, l)} facturados al 21 % y ${eur(v.c21, l)} de gastos con IVA en el trimestre`, `Example: ${eur(v.v21, l)} invoiced at 21% and ${eur(v.c21, l)} of expenses with VAT in the quarter`),
  inputs: [
    { id: 'v21', label: T(l, 'Ventas del trimestre al 21 %, sin IVA (base imponible)', 'Sales this quarter at 21%, excluding VAT (tax base)'), help: T(l, 'Suma de las bases de tus facturas emitidas, sin el IVA ni la retención.', 'Total of the bases of the invoices you issued, without VAT or withholding.'), def: EX.ventas, unit: '€', max: 10000000 },
    { id: 'c21', label: T(l, 'Gastos del trimestre con IVA al 21 %, sin IVA', 'Expenses this quarter with 21% VAT, excluding VAT'), help: T(l, 'Solo facturas a tu nombre y ligadas a la actividad (no tickets).', 'Only invoices in your name and linked to the business (not till receipts).'), def: EX.gastos, unit: '€', max: 10000000 },
    // Trimestre à déclarer aujourd'hui (tour 07 : le 1T par défaut montrait des délais passés, 3 testeurs sur 3).
    trimestreFeld(l, trimestreHoy()),
    { id: 'v10', label: T(l, 'Ventas al 10 % (base)', 'Sales at 10% (base)'), def: 0, unit: '€', max: 10000000, avance: true },
    { id: 'v4', label: T(l, 'Ventas al 4 % (base)', 'Sales at 4% (base)'), def: 0, unit: '€', max: 10000000, avance: true },
    { id: 'c10', label: T(l, 'Gastos con IVA al 10 % (base)', 'Expenses with 10% VAT (base)'), def: 0, unit: '€', max: 10000000, avance: true },
    { id: 'comp', label: T(l, 'IVA a compensar de trimestres anteriores (casilla 110)', 'VAT to offset from earlier quarters (box 110)'), def: 0, unit: '€', max: 10000000, avance: true },
    anioFeld(l),
  ],
  run: (v) => {
    const t = trimDe(v), a = anioDe(v);
    const r = liquidar303({ ventas: { general: v.v21, reducido: v.v10, superreducido: v.v4 }, compras: { general: v.c21, reducido: v.c10 }, compensarAnterior: v.comp, trimestre: t, anio: a });
    const p = plazo('303', t, a);
    const head: [string, string] = r.tipo === 'ingresar' ? [T(l, 'Resultado: a pagar a Hacienda', 'Result: to pay'), eur(r.resultado, l)]
      : r.tipo === 'devolver' ? [T(l, 'Resultado: a devolver (o a compensar)', 'Result: refund (or carry forward)'), eur(-r.resultado, l)]
      : r.tipo === 'compensar' ? [T(l, 'Resultado: a compensar', 'Result: to carry forward'), eur(-r.resultado, l)]
      : [T(l, 'Resultado', 'Result'), eur(0, l)];
    return {
      head,
      rows: [
        [T(l, 'IVA que cobras a tus clientes', 'VAT you charge your clients'), eur(r.devengado, l)],
        [T(l, 'Menos el IVA de tus gastos', 'Less the VAT on your expenses'), eur(-r.deducible, l)],
        [T(l, `Plazo del ${t}T`, `Q${t} deadline`), fecha(p.fin, l)],
      ],
      details: [
        [T(l, 'IVA devengado (casilla 27)', 'Output VAT (box 27)'), eur(r.devengado, l)],
        [T(l, 'IVA deducible (casilla 45)', 'Input VAT (box 45)'), eur(r.deducible, l)],
        ...(r.compensado ? [[T(l, 'Compensado de trimestres anteriores', 'Offset from earlier quarters'), eur(r.compensado, l)] as [string, string]] : []),
        ...(p.domiciliacion && r.tipo === 'ingresar' ? [[T(l, 'Pagar por domiciliación, hasta', 'Pay by direct debit by'), fecha(p.domiciliacion, l)] as [string, string]] : []),
      ],
      ensuite: enSede(l, ['el 303', 'the 303'], p.fin),
      alert: r.tipo === 'compensar' ? T(l, `No pagas nada este trimestre: los ${eur(-r.resultado, l)} se restan del IVA de los siguientes.`, `Nothing to pay this quarter: the ${eur(-r.resultado, l)} is deducted from the next quarters' VAT.`)
        : r.tipo === 'devolver' ? T(l, 'En el 4T eliges: pedir la devolución o compensar el año que viene.', 'In Q4 you choose: claim a refund or carry it into next year.') : undefined,
    };
  },
});
