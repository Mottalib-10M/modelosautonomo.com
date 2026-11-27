import { modelo111, plazo } from '../engine';
import { T, eur, pct, fecha, trimestreFeld, anioFeld, anioDe, trimDe, enSede, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Modelo 111 : retenciones des salariés et des profesionales payés dans le trimestre. */
export default (l: L): MiniSpec => ({
  title: T(l, 'Calcula tu modelo 111', 'Work out your modelo 111'),
  cta: T(l, 'Ver el modelo 190, su resumen anual', 'See modelo 190, its annual summary'),
  exemple: (v) => T(l, `Ejemplo: has pagado ${eur(v.prof, l)} a un diseñador autónomo con retención del ${v.tipo} %`, `Example: you paid ${eur(v.prof, l)} to a freelance designer with ${v.tipo}% withholding`),
  inputs: [
    { id: 'prof', label: T(l, 'Facturas de profesionales que has pagado este trimestre (base, sin IVA)', 'Invoices from professionals you paid this quarter (base, excluding VAT)'), help: T(l, 'Asesor, diseñador, abogado… cuya factura lleva retención.', 'Adviser, designer, lawyer… whose invoice carries withholding.'), def: 1500, unit: '€', max: 10000000 },
    { id: 'tipo', label: T(l, 'Retención de esas facturas', 'Withholding rate on those invoices'), def: 15, options: [{ value: '15', label: pct(15 / 100, l) }, { value: '7', label: T(l, '7 % (profesional en sus primeros años)', '7% (professional in their first years)') }] },
    { id: 'nom', label: T(l, 'IRPF retenido en las nóminas de tus empleados', 'Income tax withheld from your employees’ payslips'), def: 0, unit: '€', max: 10000000 },
    trimestreFeld(l),
    anioFeld(l),
  ],
  run: (v) => {
    const t = trimDe(v), a = anioDe(v);
    const r = modelo111({ nominasRetenido: v.nom, profesionalesBase: v.prof, profesionalesTipo: v.tipo / 100 });
    const p = plazo('111', t, a);
    return {
      head: [T(l, 'Modelo 111: a pagar a Hacienda', 'Modelo 111: to pay'), eur(r.total, l)],
      rows: [
        [T(l, 'Retenciones de profesionales (casillas 07 a 09)', 'Withholding on professionals (boxes 07 to 09)'), eur(r.actividades, l)],
        [T(l, 'Retenciones de nóminas (casillas 01 a 03)', 'Withholding on payslips (boxes 01 to 03)'), eur(r.trabajo, l)],
        [T(l, `Plazo del ${t}T`, `Q${t} deadline`), fecha(p.fin, l)],
      ],
      note: T(l, `Ese dinero no es un gasto tuyo: lo descontaste al pagar y ahora lo ingresas a Hacienda. ¿Dudas con tu gestoría? Mira su factura: si resta un ${pct(15 / 100, l)} de IRPF, ese importe lo ingresas tú con el 111. Ojo: el 111 del 4T vence el ${fecha(plazo('111', 4, anioDe(v)).fin, l)}, antes que el 303.`, 'This money is not your cost: you deducted it when paying and now pass it to the tax agency.'),
      alert: r.total === 0 ? T(l, 'Sin retenciones en el trimestre: no presentas el 111 (no hay declaración negativa obligatoria).', 'No withholding this quarter: no 111 to file.') : undefined,
      ensuite: r.total === 0 ? { texte: T(l, 'Este trimestre no presentas el 111. Vuelve a hacer la cuenta el trimestre en que pagues una nómina o una factura con retención.', 'No 111 to file this quarter. Run the check again in a quarter when you pay a payslip or an invoice with withholding.') } : enSede(l, ['el 111', 'the 111'], p.fin),
    };
  },
});
