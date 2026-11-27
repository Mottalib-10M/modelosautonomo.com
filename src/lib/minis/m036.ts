import { plazoDesde, J } from '../engine';
import { T, fecha, mesOpciones, isoDe, enSede, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Modelo 036 : délai de la declaración censal selon le cas (art. 9, 10 et 11 RGAT). */
export default (l: L): MiniSpec => ({
  title: T(l, '¿Hasta cuándo tienes para presentar el 036?', 'By when must you file the 036?'),
  cta: T(l, 'Ver qué modelos presentarás cada trimestre', 'See which returns you will file each quarter'),
  exemple: (v) => T(l, `Ejemplo: cambio de domicilio fiscal el ${fecha(isoDe(v.anio === 2027 ? 2027 : 2026, v.mes, v.dia), l)}`, `Example: change of tax address on ${fecha(isoDe(v.anio === 2027 ? 2027 : 2026, v.mes, v.dia), l)}`),
  inputs: [
    { id: 'caso', label: T(l, '¿Qué comunicas?', 'What are you reporting?'), def: 1, options: [{ value: '0', label: T(l, 'Alta: empiezo la actividad', 'Start: I am starting the business') }, { value: '1', label: T(l, 'Modificación: domicilio, actividad, IVA, local…', 'Change: address, activity, VAT, premises…') }, { value: '2', label: T(l, 'Baja: cierro la actividad', 'Closing: I am stopping the business') }] },
    { id: 'dia', label: T(l, 'Día del hecho (inicio, cambio o cese)', 'Day of the event (start, change or closing)'), def: 10, max: 31, dateExemple: { joursAvant: 0, partie: 'j' } },
    { id: 'mes', label: T(l, 'Mes', 'Month'), def: 12, options: mesOpciones(l), dateExemple: { joursAvant: 0, partie: 'm' } },
    { id: 'anio', label: T(l, 'Año', 'Year'), def: 2026, options: [{ value: '2026', label: '2026' }, { value: '2027', label: '2027' }], dateExemple: { joursAvant: 0, partie: 'a' } },
  ],
  run: (v) => {
    const a = v.anio === 2027 ? 2027 : 2026, hecho = isoDe(a, v.mes, v.dia), c = J(a).censo;
    if (v.caso === 0) return {
      head: [T(l, 'Presenta el 036', 'File the 036'), T(l, `Antes del ${fecha(hecho, l)}`, `Before ${fecha(hecho, l)}`)],
      rows: [[T(l, 'Regla', 'Rule'), T(l, 'El alta censal va antes de empezar a facturar', 'Registration comes before you start invoicing')], [T(l, 'Alta en el RETA (Seguridad Social)', 'Social Security (RETA) registration'), T(l, 'También antes de empezar, por Import@ss', 'Also before you start, via Import@ss')]],
      ensuite: { texte: T(l, 'Presenta el 036 en la sede electrónica de la Agencia Tributaria y date de alta en el RETA por Import@ss, los dos antes de empezar a facturar.', 'File the 036 on the tax agency (AEAT) website and register with RETA via Import@ss, both before you start invoicing.') },
    };
    const fin = plazoDesde(hecho, v.caso === 2 ? c.baja_meses : c.modificacion_meses, 'meses');
    return {
      head: [T(l, 'Fecha límite del 036', '036 deadline'), fecha(fin, l)],
      rows: [
        [T(l, 'Hecho', 'Event'), fecha(hecho, l)],
        [T(l, 'Plazo', 'Time limit'), T(l, 'un mes', 'one month')],
        ...(v.caso === 2 ? [[T(l, 'Baja en el RETA', 'Social Security (RETA) closing'), fecha(plazoDesde(hecho, c.baja_reta_dias, 'dias'), l)] as [string, string]] : []),
      ],
      ensuite: enSede(l, ['el 036', 'the 036'], fin),
    };
  },
});
