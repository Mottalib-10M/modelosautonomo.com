import { pago131, plazo, J } from '../engine';
import { T, eur, pct, fecha, trimestreFeld, anioFeld, anioDe, trimDe, enSede, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Modelo 131 : pourcentage du rendement annuel des módulos selon les salariés, moins retenciones et minoración. */
export default (l: L): MiniSpec => ({
  title: T(l, 'Calcula tu modelo 131 (módulos)', 'Work out your modelo 131 (módulos)'),
  cta: T(l, 'Comparar con el modelo 130', 'Compare with modelo 130'),
  exemple: (v) => T(l, `Ejemplo: rendimiento por módulos de ${eur(v.rend, l)} al año, sin empleados`, `Example: ${eur(v.rend, l)} yearly módulos income, no employees`),
  inputs: [
    { id: 'rend', label: T(l, 'Rendimiento neto anual por módulos (calculado a 1 de enero)', 'Yearly net income from módulos (worked out at 1 January)'), help: T(l, 'Sale de aplicar los módulos de tu actividad (personal, superficie, potencia…) de la Orden del año.', 'It comes from applying your activity’s módulos (staff, floor area, power…) in the year’s Order.'), def: 18000, unit: '€', max: 10000000 },
    { id: 'asal', label: T(l, 'Personas asalariadas en tu actividad', 'Employees in your business'), def: 0, options: [{ value: '0', label: T(l, 'Ninguna', 'None') }, { value: '1', label: T(l, 'Una', 'One') }, { value: '2', label: T(l, 'Dos o más', 'Two or more') }] },
    trimestreFeld(l),
    { id: 'ret', label: T(l, 'Retenciones del 1 % que te han hecho en el trimestre', '1% withholding deducted from you this quarter'), def: 0, unit: '€', max: 10000000, avance: true },
    { id: 'ant', label: T(l, 'Rendimiento neto del año pasado', 'Last year’s net income'), def: 18000, unit: '€', max: 10000000, avance: true },
    anioFeld(l),
  ],
  run: (v) => {
    const t = trimDe(v), a = anioDe(v);
    const r = pago131({ rendModulos: v.rend, asalariados: v.asal, retenciones: v.ret, rendAnterior: v.ant, anio: a });
    return {
      head: [T(l, `Modelo 131 del ${t}T: a pagar a Hacienda`, `Modelo 131 for Q${t}: to pay`), eur(r.resultado, l)],
      rows: [
        [T(l, `${pct(r.tipo, l)} del rendimiento anual`, `${pct(r.tipo, l)} of yearly income`), eur(r.cuota, l)],
        ...(r.retenciones ? [[T(l, 'Menos retenciones', 'Less withholding'), eur(-r.retenciones, l)] as [string, string]] : []),
        ...(r.minoracion ? [[T(l, 'Menos minoración (casilla 09)', 'Less low-income reduction (box 09)'), eur(-r.minoracion, l)] as [string, string]] : []),
        [T(l, 'Al año, con 4 trimestres iguales', 'Per year, 4 equal quarters'), eur(r.resultado * 4, l)],
        [T(l, `Plazo del ${t}T`, `Q${t} deadline`), fecha(plazo('131', t, a).fin, l)],
      ],
      note: T(l, `Módulos solo hasta ${eur(J(a).irpf131.limite_rendimientos, l)} de rendimientos íntegros al año.`, `Módulos only up to ${eur(J(a).irpf131.limite_rendimientos, l)} of gross yearly income.`),
      ensuite: enSede(l, ['el 131', 'the 131'], plazo('131', t, a).fin),
    };
  },
});
