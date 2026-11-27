import { modelo115, alquilerSinRetencion, plazo } from '../engine';
import { T, eur, pct, fecha, trimestreFeld, anioFeld, anioDe, trimDe, siNo, enSede, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Modelo 115 : retención sur le loyer d'un local. */
export default (l: L): MiniSpec => ({
  title: T(l, 'Calcula tu modelo 115', 'Work out your modelo 115'),
  cta: T(l, 'Ver el modelo 180, su resumen anual', 'See modelo 180, its annual summary'),
  exemple: (v) => T(l, `Ejemplo: alquiler de un local de ${eur(v.renta, l)} al mes, sin IVA`, `Example: renting premises for ${eur(v.renta, l)} a month, excluding VAT`),
  inputs: [
    { id: 'renta', label: T(l, 'Alquiler mensual del local, sin IVA', 'Monthly rent of the premises, excluding VAT'), def: 800, unit: '€', max: 1000000 },
    { id: 'neto', label: T(l, '¿El contrato fija lo que cobra el casero “limpio”, ya descontada la retención?', 'Does the lease set what the landlord receives “clear”, after withholding?'), def: 0, options: siNo(l), avance: true },
    trimestreFeld(l),
    anioFeld(l),
  ],
  run: (v) => {
    const t = trimDe(v), a = anioDe(v);
    const r = modelo115({ renta: v.renta, neto: v.neto === 1, anio: a });
    const exento = alquilerSinRetencion(r.base * 12, a);
    return {
      head: [T(l, `Modelo 115 del ${t}T: a pagar a Hacienda`, `Modelo 115 for Q${t}: to pay`), eur(exento ? 0 : r.trimestre, l)],
      rows: [
        [T(l, `Retención de cada mes (${pct(r.tipo, l)})`, `Withholding each month (${pct(r.tipo, l)})`), eur(r.mensual, l)],
        [T(l, 'Lo que transfieres al casero cada mes (más IVA)', 'What you transfer to the landlord each month (plus VAT)'), eur(r.alArrendador, l)],
        [T(l, 'Al año (modelo 180)', 'Per year (modelo 180)'), eur(r.anual, l)],
        [T(l, `Plazo del ${t}T`, `Q${t} deadline`), fecha(plazo('115', t, a).fin, l)],
      ],
      alert: exento ? T(l, 'Alquiler anual muy bajo: no hay retención con este casero.', 'Very low yearly rent: no withholding with this landlord.') : undefined,
      ensuite: exento ? { texte: T(l, 'Con este casero no hay retención ni modelo 115: le pagas el alquiler completo.', 'With this landlord there is no withholding and no modelo 115: you pay the full rent.') } : enSede(l, ['el 115', 'the 115'], plazo('115', t, a).fin),
    };
  },
});
