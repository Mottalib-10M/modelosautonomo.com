import { factura, tipoIva, recargoDe, type TipoIva } from '../engine';
import { T, eur, pct, anioFeld, anioDe, siNo, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
const TIPOS: Array<TipoIva | 'exento'> = ['general', 'reducido', 'superreducido', 'exento'];
/** Facture d'autónomo : IVA, recargo de equivalencia et retención IRPF. */
export default (l: L): MiniSpec => ({
  title: T(l, 'Tu factura: IVA, retención y total', 'Your invoice: VAT, withholding and total'),
  cta: T(l, 'Calcular el modelo 303 del trimestre', 'Work out this quarter’s modelo 303'),
  exemple: (v) => T(l, `Ejemplo: factura de ${eur(v.base, l)} a una empresa`, `Example: a ${eur(v.base, l)} invoice to a business`),
  inputs: [
    { id: 'base', label: T(l, 'Importe de tu trabajo, sin IVA', 'Amount for your work, excluding VAT'), def: 1000, unit: '€', max: 10000000 },
    { id: 'tipo', label: T(l, 'Tipo de IVA', 'VAT rate'), def: 0, options: TIPOS.map((t, i) => ({ value: String(i), label: t === 'exento' ? T(l, 'Exento (formación reglada, sanidad…)', 'Exempt (regulated training, healthcare…)') : `${pct(tipoIva(t), l)} ${T(l, { general: 'general', reducido: 'reducido', superreducido: 'superreducido' }[t], { general: 'standard', reducido: 'reduced', superreducido: 'super-reduced' }[t])}` })) },
    { id: 'ret', label: T(l, '¿Tu cliente es empresa o autónomo y tú eres profesional?', 'Is your client a business and are you a professional?'), help: T(l, 'Entonces tu cliente te retiene IRPF: 15 %, o 7 % en tus primeros años.', 'Then your client withholds income tax: 15%, or 7% in your first years.'), def: 15, options: [{ value: '0', label: T(l, 'No: sin retención', 'No: no withholding') }, { value: '15', label: T(l, 'Sí: retención 15 %', 'Yes: 15% withholding') }, { value: '7', label: T(l, 'Sí, y empecé hace menos de 3 años: 7 %', 'Yes, and I started under 3 years ago: 7%') }] },
    { id: 'rec', label: T(l, '¿Vendes a un comercio minorista en recargo de equivalencia?', 'Selling to a retailer under the equivalence surcharge?'), def: 0, options: siNo(l), avance: true },
    anioFeld(l),
  ],
  run: (v) => {
    const t = TIPOS[Math.max(0, Math.min(3, v.tipo))], a = anioDe(v);
    const f = factura({ base: v.base, tipo: t, recargo: v.rec === 1, retencion: v.ret / 100, anio: a });
    return {
      head: [T(l, 'Total que te paga el cliente', 'Total your client pays'), eur(f.total, l)],
      rows: [
        [T(l, 'Base imponible', 'Tax base'), eur(f.base, l)],
        [t === 'exento' ? T(l, 'IVA (exento)', 'VAT (exempt)') : T(l, `IVA (${pct(tipoIva(t, a), l)})`, `VAT (${pct(tipoIva(t, a), l)})`), eur(f.iva, l)],
        ...(f.recargo ? [[T(l, `Recargo de equivalencia (${pct(recargoDe(t as TipoIva, a), l, 1)})`, `Equivalence surcharge (${pct(recargoDe(t as TipoIva, a), l, 1)})`), eur(f.recargo, l)] as [string, string]] : []),
        ...(f.retencion ? [[T(l, `Retención IRPF (−${v.ret} %)`, `Income-tax withholding (−${v.ret}%)`), eur(-f.retencion, l)] as [string, string]] : []),
      ],
      note: f.iva ? T(l, `El IVA (${eur(f.iva + f.recargo, l)}) no es tuyo: lo ingresas en el modelo 303.`, `The VAT (${eur(f.iva + f.recargo, l)}) is not yours: you pay it over in modelo 303.`) : undefined,
      ensuite: { texte: f.retencion ? T(l, 'Emite la factura con estas cifras. El IVA lo declaras en el 303 del trimestre y la retención la restas en tu 130 y en la renta.', 'Issue the invoice with these figures. You report the VAT in that quarter’s 303 and deduct the withholding in your 130 and annual return.') : T(l, 'Emite la factura con estas cifras. El IVA lo declaras en el 303 del trimestre.', 'Issue the invoice with these figures. You report the VAT in that quarter’s 303.') },
    };
  },
});
