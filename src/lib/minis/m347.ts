import { en347, efectivo347, plazo } from '../engine';
import { T, eur, fecha, anioFeld, anioDe, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Modelo 347 : un client ou fournisseur dépasse-t-il le seuil annuel (IVA compris) ? */
export default (l: L): MiniSpec => ({
  title: T(l, '¿Este cliente o proveedor va al 347?', 'Does this client or supplier go in the 347?'),
  cta: T(l, 'Calcular el modelo 303', 'Work out modelo 303'),
  exemple: (v) => T(l, `Ejemplo: ${eur(v.total, l)} facturados en el año a un mismo cliente`, `Example: ${eur(v.total, l)} invoiced in the year to one client`),
  inputs: [
    { id: 'total', label: T(l, 'Total del año con ese cliente o proveedor, IVA incluido', 'Year total with that client or supplier, VAT included'), help: T(l, 'Sin las facturas con retención de IRPF ni las operaciones con la UE: esas ya van en otros modelos.', 'Leave out invoices with income-tax withholding and EU transactions: they are reported elsewhere.'), def: 4200, unit: '€', max: 100000000 },
    { id: 'efe', label: T(l, 'De eso, cobrado en efectivo', 'Of which received in cash'), def: 0, unit: '€', max: 100000000, avance: true },
    anioFeld(l),
  ],
  run: (v) => {
    const a = anioDe(v), r = en347(v.total, a), p = plazo('347', 0, a);
    return {
      head: [T(l, '¿Lo declaras en el 347?', 'Do you report it in the 347?'), r.declara ? T(l, 'Sí', 'Yes') : T(l, 'No', 'No')],
      rows: [
        [T(l, 'Umbral por cliente o proveedor y año', 'Threshold per client or supplier and year'), eur(r.umbral, l)],
        [r.declara ? T(l, 'Por encima del umbral en', 'Above the threshold by') : T(l, 'Te faltan para llegar', 'Room below the threshold'), eur(Math.abs(r.margen), l)],
        [T(l, `Plazo del 347 del ${a}`, `${a} modelo 347 deadline`), fecha(p.fin, l)],
      ],
      alert: efectivo347(v.efe, a) ? T(l, 'Cobros en efectivo por encima del límite: se declaran aparte en el 347.', 'Cash receipts above the limit: reported separately in the 347.') : undefined,
    };
  },
});
