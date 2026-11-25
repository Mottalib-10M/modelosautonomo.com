import { tipoProfesional, exento130, c2 } from '../engine';
import { T, eur, pct, anioFeld, anioDe, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** IRPF del autónomo profesional : retención de l'année et dispense du 130 (70 %). */
export default (l: L): MiniSpec => ({
  title: T(l, 'Tu retención de IRPF y el modelo 130', 'Your income-tax withholding and modelo 130'),
  cta: T(l, 'Calcular el modelo 130', 'Work out modelo 130'),
  exemple: (v) => T(l, `Ejemplo: ${eur(v.emp, l)} facturados a empresas y ${eur(v.par, l)} a particulares`, `Example: ${eur(v.emp, l)} invoiced to businesses and ${eur(v.par, l)} to individuals`),
  inputs: [
    { id: 'emp', label: T(l, 'Facturación anual a empresas y autónomos (sin IVA)', 'Yearly invoicing to businesses and sole traders (excluding VAT)'), help: T(l, 'Son los clientes que te retienen IRPF.', 'These clients withhold income tax from you.'), def: 28000, unit: '€', max: 100000000 },
    { id: 'par', label: T(l, 'Facturación anual a particulares (sin IVA)', 'Yearly invoicing to individuals (excluding VAT)'), def: 8000, unit: '€', max: 100000000 },
    { id: 'anios', label: T(l, '¿Cuándo empezaste como profesional?', 'When did you start as a professional?'), def: 3, options: [{ value: '0', label: T(l, 'Este año', 'This year') }, { value: '1', label: T(l, 'El año pasado', 'Last year') }, { value: '2', label: T(l, 'Hace dos años', 'Two years ago') }, { value: '3', label: T(l, 'Hace tres años o más', 'Three or more years ago') }] },
    anioFeld(l),
  ],
  run: (v) => {
    const a = anioDe(v), t = tipoProfesional(v.anios, a), ret = c2(v.emp * t), total = v.emp + v.par;
    const cuota = total > 0 ? v.emp / total : 0, ex = exento130(cuota, a);
    return {
      head: [T(l, 'Retenido por tus clientes en el año', 'Withheld by your clients in the year'), eur(ret, l)],
      rows: [
        [T(l, 'Tipo de retención', 'Withholding rate'), pct(t, l)],
        [T(l, 'Parte de tu facturación con retención', 'Share of your invoicing with withholding'), pct(cuota, l)],
        [T(l, '¿Presentas el modelo 130?', 'Do you file modelo 130?'), ex ? T(l, 'No, estás exento (70 % o más)', 'No, exempt (70% or more)') : T(l, 'Sí, cada trimestre', 'Yes, every quarter')],
      ],
      note: T(l, 'La exención del 130 se mide con los ingresos del año anterior.', 'The 130 exemption is measured on the previous year’s income.'),
    };
  },
});
