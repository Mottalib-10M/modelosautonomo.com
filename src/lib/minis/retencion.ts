import { tipoProfesional, exento130, c2, J } from '../engine';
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
    const umbral = pct(J(a).irpf130.exencion_retencion, l);
    // Art. 109.2 (último párrafo) y 109.5 RIRPF, leídos en boe.es el 27/11/2026 : año natural anterior ; al empezar, el propio trimestre.
    const r130 = v.anios === 0
      ? T(l, `Como empiezas este año, el 130 se mira trimestre a trimestre: no lo presentas en un trimestre en el que al menos el ${umbral} de tus ingresos lleve retención.`, `As you start this year, the 130 is tested quarter by quarter: you skip it in any quarter where at least ${umbral} of your income is withheld.`)
      : ex ? T(l, `Si estas cifras son las del año pasado, este año no presentas el 130: al menos el ${umbral} de tus ingresos llevó retención.`, `If these are last year’s figures, you do not file the 130 this year: at least ${umbral} of your income was withheld.`)
      : T(l, `Si estas cifras son las del año pasado, este año presentas el 130 cada trimestre: menos del ${umbral} de tus ingresos llevó retención.`, `If these are last year’s figures, you file the 130 every quarter this year: less than ${umbral} of your income was withheld.`);
    return {
      head: [T(l, 'Retenido por tus clientes en el año', 'Withheld by your clients in the year'), eur(ret, l)],
      rows: [
        [T(l, 'Cobras de tus clientes empresa, ya restada la retención (sin IVA)', 'You receive from business clients after withholding (excluding VAT)'), eur(v.emp - ret, l)],
        [T(l, 'Facturación total del año (sin IVA)', 'Total invoicing for the year (excluding VAT)'), eur(total, l)],
      ],
      details: [
        [T(l, 'Tipo de retención', 'Withholding rate'), pct(t, l)],
        [T(l, 'Parte de tu facturación con retención', 'Share of your invoicing with withholding'), pct(cuota, l)],
      ],
      note: r130,
      ensuite: { texte: T(l, 'Lo retenido no se pierde: lo restas en tu 130 (si lo presentas) y en tu declaración de la renta.', 'Withholding is not lost: you deduct it in your 130 (if you file one) and in your annual income-tax return.') },
    };
  },
});
