import { periodicidad349, plazo, J } from '../engine';
import { T, eur, fecha, enSede, trimestreFeld, anioFeld, anioDe, trimDe, type L } from './_kit';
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
      reponse: v.tri === 0 ? T(l, 'Este periodo no presentas el 349', 'No 349 to file this period') : per === 'mensual' ? T(l, 'Presentas el 349 cada mes', 'You file the 349 every month') : T(l, 'Presentas el 349 cada trimestre', 'You file the 349 every quarter'),
      head: [T(l, 'Límite para seguir trimestral', 'Limit to stay quarterly'), eur(J(a).m349.mensual, l)],
      rows: [
        per === 'mensual' ? [T(l, 'Plazo de cada mes', 'Monthly deadline'), T(l, 'del 1 al 20 del mes siguiente', '1st to 20th of the next month')] : [T(l, `Plazo del ${t}T`, `Q${t} deadline`), fecha(plazo('349', t, a).fin, l)],
      ],
      ensuite: v.tri === 0 ? { texte: T(l, 'Sin operaciones con la UE en el periodo no hay 349. Vuelve a hacer la cuenta cuando factures a una empresa de otro país de la UE.', 'No EU transactions in the period means no 349. Run the check again when you invoice a business in another EU country.') }
        : per === 'mensual' ? { texte: T(l, 'Presenta el 349 en la sede electrónica de la Agencia Tributaria cada mes, del 1 al 20 del mes siguiente.', 'File the 349 on the tax agency (AEAT) website every month, from the 1st to the 20th of the next month.') }
        : enSede(l, ['el 349', 'the 349'], plazo('349', t, a).fin),
    };
  },
});
