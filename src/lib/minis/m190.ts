import { resumenAnual, plazo } from '../engine';
import { T, eur, fecha, anioFeld, anioDe, enSede, type L } from './_kit';
import type { MiniSpec, MiniInput } from '../mini-types';
/** Modelo 190 : résumé annuel des 111, à rapprocher trimestre par trimestre. */
export default (l: L): MiniSpec => ({
  title: T(l, 'Cuadra tu modelo 190 con tus 111', 'Reconcile your modelo 190 with your 111s'),
  cta: T(l, 'Calcular un modelo 111', 'Work out a modelo 111'),
  exemple: T(l, 'Ejemplo: un autónomo que paga a una gestoría y a un diseñador', 'Example: a sole trader paying an accountant and a designer'),
  inputs: [1, 2, 3, 4].map((t): MiniInput => ({ id: `t${t}`, label: T(l, `Retenciones ingresadas en el 111 del ${t}T`, `Withholding paid in the Q${t} 111`), def: [225, 225, 300, 225][t - 1], unit: '€', max: 10000000 })).concat([anioFeld(l)]),
  run: (v) => {
    const a = anioDe(v), total = resumenAnual([v.t1, v.t2, v.t3, v.t4]);
    return {
      head: [T(l, 'Total de retenciones en el 190', 'Total withholding in the 190'), eur(total, l)],
      rows: [
        [T(l, `Plazo del 190 del ${a}`, `${a} modelo 190 deadline`), fecha(plazo('190', 0, a).fin, l)],
      ],
      details: [[T(l, 'Trimestres con retenciones', 'Quarters with withholding'), String([v.t1, v.t2, v.t3, v.t4].filter((x) => x > 0).length)]],
      ensuite: enSede(l, ['el 190', 'the 190'], plazo('190', 0, a).fin),
      note: T(l, 'El 190 detalla cada perceptor (NIF, importe, retención); el total debe ser la suma de tus 111.', 'The 190 lists each payee (tax ID, amount, withholding); its total must equal your 111s.'),
    };
  },
});
