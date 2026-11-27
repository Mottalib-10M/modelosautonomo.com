import { plazoDesde, J, P } from '../engine';
import { T, fecha, mesOpciones, isoDe, enSede, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Modelo 037 : supprimé ; quel formulaire selon la date du changement, et jusqu'à quand. */
export default (l: L): MiniSpec => {
  const fin037 = P.supresion_037;
  return {
    title: T(l, '¿037 o 036? Según la fecha de tu cambio', '037 or 036? It depends on the date of your change'),
    cta: T(l, 'Ver cómo se rellena el 036', 'See how to fill in the 036'),
    exemple: T(l, 'Ejemplo: cambio de actividad en septiembre de 2026', 'Example: change of activity in September 2026'),
    inputs: [
      { id: 'dia', label: T(l, 'Día del cambio', 'Day of the change'), def: 15, max: 31 },
      { id: 'mes', label: T(l, 'Mes', 'Month'), def: 9, options: mesOpciones(l) },
      { id: 'anio', label: T(l, 'Año', 'Year'), def: 2026, options: ['2024', '2025', '2026', '2027'].map((y) => ({ value: y, label: y })) },
    ],
    run: (v) => {
      const hecho = isoDe(v.anio, v.mes, v.dia), antes = hecho < fin037;
      const fin = plazoDesde(hecho, J(v.anio >= 2027 ? 2027 : 2026).censo.modificacion_meses, 'meses');
      return {
        head: [T(l, 'Modelo que usas', 'Form you use'), antes ? T(l, '037 o 036 (entonces vigentes)', '037 or 036 (both valid then)') : T(l, 'Solo el 036', '036 only')],
        rows: [
          [T(l, 'El 037 dejó de existir el', 'The 037 ceased to exist on'), fecha(fin037, l)],
          [T(l, 'Plazo para comunicar el cambio', 'Deadline to report the change'), fecha(fin, l)],
        ],
        alert: antes ? undefined : T(l, 'Si buscas un “037” en la sede, ya no aparece: es el 036.', 'If you look for a “037” on the tax-agency site, it is gone: use the 036.'),
        ensuite: antes ? { texte: T(l, `Comunica el cambio con el 036 en la sede electrónica de la Agencia Tributaria: el plazo era hasta el ${fecha(fin, l)}.`, `Report the change with the 036 on the tax agency (AEAT) website: the deadline was ${fecha(fin, l)}.`) } : enSede(l, ['el 036', 'the 036'], fin),
      };
    },
  };
};
