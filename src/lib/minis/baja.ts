import { plazoDesde, plazo, J } from '../engine';
import { T, fecha, mesOpciones, isoDe, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Baja de autónomo : délais Seguridad Social (RETA), censo (036) et derniers modelos. */
export default (l: L): MiniSpec => ({
  title: T(l, 'Tus plazos para darte de baja', 'Your deadlines to close as autónomo'),
  cta: T(l, 'Calcular el último trimestre (303 y 130)', 'Work out your last quarter (303 and 130)'),
  exemple: T(l, 'Ejemplo: cese de la actividad el 31 de diciembre', 'Example: business closes on 31 December'),
  inputs: [
    { id: 'dia', label: T(l, 'Último día de actividad', 'Last day of activity'), def: 31, max: 31 },
    { id: 'mes', label: T(l, 'Mes', 'Month'), def: 12, options: mesOpciones(l) },
    { id: 'anio', label: T(l, 'Año', 'Year'), def: 2026, options: [{ value: '2026', label: '2026' }, { value: '2027', label: '2027' }] },
  ],
  run: (v) => {
    const a = v.anio === 2027 ? 2027 : 2026, cese = isoDe(a, v.mes, v.dia), c = J(a).censo;
    const t = (Math.ceil(v.mes / 3) as 1 | 2 | 3 | 4);
    const reta = plazoDesde(cese, c.baja_reta_dias, 'dias');
    return {
      head: [T(l, 'Baja en la Seguridad Social, como tarde', 'Social Security closing, at the latest'), fecha(reta, l)],
      rows: [
        [T(l, 'Baja en Hacienda (modelo 036)', 'Tax-agency closing (modelo 036)'), fecha(plazoDesde(cese, c.baja_meses, 'meses'), l)],
        [T(l, `Último 303 y 130 (${t}T)`, `Last 303 and 130 (Q${t})`), fecha(plazo('303', t, a).fin, l)],
        [T(l, 'Resumen anual del IVA (390), y el 190 o el 180 solo si retuviste a alguien', 'Annual VAT summary (390), plus 190 or 180 only if you withheld'), fecha(plazo('390', 0, a).fin, l)],
        [T(l, 'Declaración de la renta', 'Income-tax return'), T(l, `primavera de ${a + 1}`, `spring ${a + 1}`)],
      ],
      ensuite: { texte: T(l, 'Pide la baja en la Seguridad Social por Import@ss y presenta el 036 de baja en la sede electrónica de la Agencia Tributaria, cada una antes de su fecha.', 'Close with Social Security via Import@ss and file the closing 036 on the tax agency (AEAT) website, each by its date.') },
      note: T(l, `Tienes ${c.baja_reta_dias} días naturales desde el cese (si el último es festivo, pasa al siguiente día hábil). Si la pides a tiempo, dejas de pagar la cuota desde el día en que cierras. Si te jubilas, pide la pensión aparte en la Seguridad Social.`, `You have ${c.baja_reta_dias} calendar days from closing (moved to the next working day after a holiday). If you request it in time, you stop paying the fee from your last day. If you retire, claim the pension separately from Social Security.`),
    };
  },
});
