import { periodicidad349, plazo, J } from '../engine';
import { T, eur, fecha, trimestreFeld, anioFeld, anioDe, trimDe, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Modelo 349 : périodicité (mensuelle ou trimestrielle) et délai. */
export default (l: L): MiniSpec => ({
  title: T(l, '¿Tu 349 es trimestral o mensual?', 'Is your 349 quarterly or monthly?'),
  cta: T(l, 'Calcular el modelo 303', 'Work out modelo 303'),
  exemple: T(l, 'Ejemplo: un diseñador que factura a clientes de Francia y Alemania', 'Example: a designer invoicing clients in France and Germany'),
  inputs: [
    { id: 'tri', label: T(l, 'Ventas y servicios a empresas de la UE este trimestre (sin IVA)', 'Sales and services to EU businesses this quarter (excluding VAT)'), def: 12000, unit: '€', max: 100000000 },
    { id: 'max', label: T(l, 'El trimestre más alto de los cuatro anteriores', 'The highest of the previous four quarters'), def: 10000, unit: '€', max: 100000000 },
    trimestreFeld(l),
    anioFeld(l),
  ],
  run: (v) => {
    const t = trimDe(v), a = anioDe(v), per = periodicidad349(v.tri, v.max, a);
    return {
      verdict: true,
      head: [T(l, 'Presentas el 349', 'You file the 349'), per === 'mensual' ? T(l, 'Cada mes', 'Every month') : T(l, 'Cada trimestre', 'Every quarter')],
      rows: [
        [T(l, 'Límite para seguir trimestral', 'Limit to stay quarterly'), eur(J(a).m349.mensual, l)],
        per === 'mensual' ? [T(l, 'Plazo de cada mes', 'Monthly deadline'), T(l, 'del 1 al 20 del mes siguiente', '1st to 20th of the next month')] : [T(l, `Plazo del ${t}T`, `Q${t} deadline`), fecha(plazo('349', t, a).fin, l)],
      ],
      alert: v.tri === 0 ? T(l, 'Sin operaciones con la UE en el periodo: no presentas el 349.', 'No EU transactions in the period: no 349 to file.') : undefined,
    };
  },
});
