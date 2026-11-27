import { calendarioTrimestre, trimestreEnCurso, type Modelo } from '../engine';
import { BUILD_TODAY } from '../today';
import { T, fecha, siNo, enSede, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Déclaration trimestrielle : quels modelos ce trimestre selon ton profil, et jusqu'à quand. */
const enCurso = trimestreEnCurso(BUILD_TODAY);
export default (l: L): MiniSpec => ({
  title: T(l, '¿Qué presentas este trimestre y hasta cuándo?', 'What do you file this quarter, and by when?'),
  cta: T(l, 'Calcular el modelo 303', 'Work out modelo 303'),
  exemple: T(l, 'Ejemplo: profesional en estimación directa, sin empleados ni local', 'Example: professional on direct assessment, no staff or premises'),
  inputs: [
    { id: 'periodo', label: T(l, 'Trimestre', 'Quarter'), def: enCurso.ejercicio * 10 + enCurso.trimestre, options: [2026, 2027].flatMap((y) => [1, 2, 3, 4].map((t) => ({ value: String(y * 10 + t), label: T(l, `${t}T de ${y}`, `Q${t} ${y}`) }))) },
    { id: 'iva', label: T(l, 'Tu régimen de IVA', 'Your VAT scheme'), def: 0, options: [{ value: '0', label: T(l, 'General (cobro IVA en mis facturas)', 'Standard (I charge VAT)') }, { value: '1', label: T(l, 'Recargo de equivalencia (comercio minorista)', 'Equivalence surcharge (retailer)') }, { value: '2', label: T(l, 'Exento (sanidad, formación…)', 'Exempt (healthcare, training…)') }] },
    { id: 'irpf', label: T(l, 'Tu IRPF', 'Your income tax'), def: 0, options: [{ value: '0', label: T(l, 'Estimación directa: pago el 130', 'Direct assessment: I pay the 130') }, { value: '1', label: T(l, 'Directa, pero el 70 % o más lleva retención', 'Direct, but 70% or more is withheld') }, { value: '2', label: T(l, 'Módulos: pago el 131', 'Módulos: I pay the 131') }] },
    { id: 'emp', label: T(l, '¿Pagas nóminas o facturas de profesionales con retención?', 'Do you pay salaries or professionals’ invoices with withholding?'), def: 0, options: siNo(l), avance: true },
    { id: 'loc', label: T(l, '¿Alquilas un local u oficina?', 'Do you rent premises or an office?'), def: 0, options: siNo(l), avance: true },
    { id: 'ue', label: T(l, '¿Vendes o prestas servicios a empresas de otros países de la UE?', 'Do you sell to businesses in other EU countries?'), def: 0, options: siNo(l), avance: true },
  ],
  run: (v) => {
    const y = Math.floor(v.periodo / 10), t = (v.periodo % 10) as 1 | 2 | 3 | 4;
    const m: Modelo[] = [];
    if (v.iva === 0) m.push('303', '390');
    if (v.irpf === 0) m.push('130'); if (v.irpf === 2) m.push('131');
    if (v.emp === 1) m.push('111', '190');
    if (v.loc === 1) m.push('115', '180');
    if (v.ue === 1) m.push('349');
    if (v.iva === 0 || v.irpf === 0) m.push('347');
    const lista = calendarioTrimestre(m, t, y);
    return {
      head: lista.length ? [T(l, 'Primer plazo', 'First deadline'), fecha(lista[0].fin, l)] : [T(l, 'Este trimestre', 'This quarter'), T(l, 'Nada que presentar', 'Nothing to file')],
      rows: lista.map((p) => [T(l, `Modelo ${p.modelo}${p.periodo === 0 ? ' (anual)' : ''}`, `Modelo ${p.modelo}${p.periodo === 0 ? ' (annual)' : ''}`), fecha(p.fin, l)] as [string, string]),
      ensuite: lista.length ? enSede(l, [`primero el ${lista[0].modelo}`, `the ${lista[0].modelo} first`], lista[0].fin) : { texte: T(l, 'Con este perfil no presentas nada este trimestre. Si cambia tu régimen o empiezas a pagar nóminas o un alquiler, vuelve a hacer la cuenta.', 'With this profile you file nothing this quarter. If your scheme changes or you start paying staff or rent, run the check again.') },
      note: m.includes('347') ? T(l, 'El 347 solo si superas el umbral con algún cliente o proveedor.', 'The 347 only if you exceed the threshold with a client or supplier.') : undefined,
    };
  },
});
