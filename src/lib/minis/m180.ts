import { modelo115, plazo } from '../engine';
import { T, eur, fecha, anioFeld, anioDe, enSede, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Modelo 180 : résumé annuel des retenciones sur loyers (somme des 115), par bailleur. */
export default (l: L): MiniSpec => ({
  title: T(l, 'Tu modelo 180 en una cifra', 'Your modelo 180 in one figure'),
  cta: T(l, 'Calcular el modelo 115 del trimestre', 'Work out this quarter’s modelo 115'),
  exemple: (v) => T(l, `Ejemplo: local de ${eur(v.renta, l)} al mes alquilado ${v.meses} meses`, `Example: premises at ${eur(v.renta, l)} a month rented for ${v.meses} months`),
  inputs: [
    { id: 'renta', label: T(l, 'Alquiler mensual del local, sin IVA', 'Monthly rent of the premises, excluding VAT'), def: 900, unit: '€', max: 1000000 },
    { id: 'meses', label: T(l, 'Meses alquilados en el año', 'Months rented during the year'), def: 12, max: 12 },
    anioFeld(l, false),
  ],
  run: (v) => {
    const a = anioDe(v), meses = Math.max(0, Math.min(12, Math.round(v.meses)));
    const r = modelo115({ renta: v.renta, meses, anio: a });
    const p = plazo('180', 0, a);
    return {
      head: [T(l, `Retenciones del ${a} en el 180`, `${a} withholding in the 180`), eur(r.mensual * meses, l)],
      rows: [
        [T(l, 'Base de retención del año (alquileres)', 'Year’s withholding base (rents)'), eur(r.base * meses, l)],
        [T(l, 'Debe cuadrar con la suma de tus cuatro 115', 'Must equal the sum of your four 115s'), eur(r.mensual * meses, l)],
        [T(l, `Plazo del 180 del ${a}`, `${a} modelo 180 deadline`), fecha(p.fin, l)],
      ],
      note: T(l, 'El 180 no se paga: informa de lo ya ingresado y de quién es el casero.', 'The 180 involves no payment: it reports what you paid in and who the landlord is.'),
      ensuite: enSede(l, ['el 180', 'the 180'], p.fin),
    };
  },
});
