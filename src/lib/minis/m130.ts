import { pago130, plazo, J } from '../engine';
import { T, eur, pct, fecha, trimestreFeld, anioFeld, anioDe, trimDe, siNo, EX, enSede, type L } from './_kit';
// Personnage d'exemple au 4T : quatre trimestres comme celui de l'accueil ; pagado = le 130 cumulé du 3T sur les mêmes chiffres.
const ING4 = EX.ventas * 4, GAS4 = (EX.gastos + EX.cuota) * 4;
const PAG3 = Math.max(0, pago130({ ingresos: EX.ventas * 3, gastos: (EX.gastos + EX.cuota) * 3, simplificada: true, pagosAnteriores: 0, retenciones: 0, trimestre: 3, anio: 2026 }).resultado);
import type { MiniSpec } from '../mini-types';
/** Modelo 130 : 20 % du rendement cumulé, moins les 130 déjà payés et les retenciones, moins la minoración. */
export default (l: L): MiniSpec => ({
  title: T(l, 'Calcula tu modelo 130', 'Work out your modelo 130'),
  cta: T(l, 'Calcular el trimestre completo (303 y 130)', 'Work out the full quarter (303 and 130)'),
  exemple: (v) => T(l, `Ejemplo: ${eur(v.ing, l)} de ingresos y ${eur(v.gas, l)} de gastos sumados desde el 1 de enero (aquí va lo acumulado; para poner solo el trimestre, usa la calculadora de la portada)`, `Example: ${eur(v.ing, l)} income and ${eur(v.gas, l)} expenses from 1 January to the end of the quarter`),
  inputs: [
    { id: 'ing', label: T(l, 'Ingresos desde el 1 de enero hasta el final de este trimestre (sin IVA)', 'Income from 1 January to the end of this quarter (excluding VAT)'), help: T(l, 'Acumulado del año: desde enero hasta el final del trimestre que declaras.', 'Year to date: from January to the end of the quarter you are filing.'), def: ING4, unit: '€', max: 10000000 },
    { id: 'gas', label: T(l, 'Gastos deducibles desde el 1 de enero (sin IVA)', 'Deductible expenses since 1 January (excluding VAT)'), help: T(l, 'Incluye tu cuota de autónomo y los gastos con factura de la actividad.', 'Include your autónomo social-security fee and business expenses with invoices.'), def: GAS4, unit: '€', max: 10000000 },
    trimestreFeld(l),
    { id: 'pag', label: T(l, 'Pagado en los 130 anteriores de este año', 'Already paid in this year’s earlier 130s'), def: PAG3, unit: '€', max: 10000000, showIf: (v) => v.trimestre > 1 },
    { id: 'ret', label: T(l, 'Retenciones que te han hecho tus clientes en el año', 'Withholding your clients deducted this year'), help: T(l, 'Si facturas a empresas como profesional, suma la retención de tus facturas; pon 0 si facturas a particulares.', 'If you invoice businesses as a professional, add up the withholding on your invoices; 0 if you sell to individuals.'), def: 0, unit: '€', max: 10000000 },
    { id: 'eds', label: T(l, 'Estimación directa simplificada (la habitual)', 'Simplified direct assessment (the usual one)'), help: T(l, 'Suma un porcentaje fijo de gastos de difícil justificación.', 'Adds a fixed allowance for hard-to-document expenses.'), def: 1, options: siNo(l), avance: true },
    { id: 'ant', label: T(l, 'Lo que ganaste el año pasado como autónomo (rendimiento neto)', 'What you earned last year as an autónomo (net income)'), help: T(l, 'Solo sirve para una pequeña rebaja (casilla 13) si ganaste 12 000 € o menos.', 'If it was €12,000 or less, you deduct a fixed amount each quarter.'), def: 20000, unit: '€', max: 10000000, avance: true },
    { id: 'cifra', label: T(l, 'Cifra de negocios de tu última renta presentada (2025, para el tipo de 2027)', 'Turnover in your last filed return (2025, for the 2027 rate)'), help: T(l, `Por debajo de ${eur(J(2027).irpf130.tipo_reducido_cifra ?? 0, l)}, el pago de 2027 baja al ${pct(J(2027).irpf130.tipo_reducido ?? 0, l)}.`, `Below ${eur(J(2027).irpf130.tipo_reducido_cifra ?? 0, l)}, the 2027 rate drops to ${pct(J(2027).irpf130.tipo_reducido ?? 0, l)}.`), def: 40000, unit: '€', max: 100000000, avance: true, showIf: (v) => v.anio === 2027 },
    anioFeld(l),
  ],
  run: (v) => {
    const t = trimDe(v), a = anioDe(v);
    const r = pago130({ ingresos: v.ing, gastos: v.gas, simplificada: v.eds === 1, pagosAnteriores: t > 1 ? v.pag : 0, retenciones: v.ret, rendAnterior: v.ant, cifraAnterior: v.cifra, trimestre: t, anio: a });
    const p = plazo('130', t, a);
    return {
      head: [T(l, 'Modelo 130: a pagar a Hacienda', 'Modelo 130: to pay'), eur(r.resultado, l)],
      rows: [
        [T(l, 'IRPF de lo ganado desde el 1 de enero', 'Income tax on what you earned since 1 January'), eur(r.c04, l)],
        [T(l, `Menos lo ya pagado en el año, tus retenciones${r.c13 ? ' y la rebaja por rendimientos bajos' : ''}`, `Less what you already paid this year, your withholding${r.c13 ? ' and the low-income reduction' : ''}`), eur(-(r.c05 + r.c06 + r.c13), l)],
        [T(l, `Plazo del ${t}T`, `Q${t} deadline`), fecha(p.fin, l)],
      ],
      // Casillas en « Detalles » (jargon relevé au tour 07).
      details: [
        ...(r.dificil ? [[T(l, 'Gastos que la ley te deja restar sin factura (difícil justificación), ya incluidos', 'Allowance the law lets you deduct without invoices (hard-to-document expenses), already included'), eur(r.dificil, l)] as [string, string]] : []),
        [T(l, 'Rendimiento neto acumulado (casilla 03)', 'Year-to-date net income (box 03)'), eur(r.c03, l)],
        [T(l, `${pct(r.tipo, l)} de ese rendimiento (casilla 04)`, `${pct(r.tipo, l)} of that income (box 04)`), eur(r.c04, l)],
        [T(l, 'Pagos anteriores y retenciones (casillas 05 y 06)', 'Earlier payments and withholding (boxes 05 and 06)'), eur(-(r.c05 + r.c06), l)],
        ...(r.c13 ? [[T(l, 'Minoración por rendimientos bajos (casilla 13)', 'Low-income reduction (box 13)'), eur(-r.c13, l)] as [string, string]] : []),
      ],
      ensuite: enSede(l, ['el 130', 'the 130'], p.fin),
      alert: r.negativo ? T(l, `Sale negativo (${eur(r.negativo, l)}): presentas el 130 sin pagar y lo restas en los próximos trimestres del año.`, `Negative (${eur(r.negativo, l)}): you file the 130 with nothing to pay and deduct it in the year’s next quarters.`) : undefined,
    };
  },
});
