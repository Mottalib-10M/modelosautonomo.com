import { en347, efectivo347, plazo } from '../engine';
import { T, eur, fecha, anioFeld, anioDe, type L } from './_kit';
import { P } from '../engine/params';
import type { MiniSpec } from '../mini-types';
/** Modelo 347 : un client ou fournisseur dépasse-t-il le seuil annuel (IVA compris) ? */
export default (l: L): MiniSpec => ({
  title: T(l, '¿Este cliente o proveedor va al 347?', 'Does this client or supplier go in the 347?'),
  cta: T(l, 'Calcular el modelo 303', 'Work out modelo 303'),
  exemple: (v) => T(l, `Ejemplo: ${eur(v.total, l)} facturados en el año a un mismo cliente`, `Example: ${eur(v.total, l)} invoiced in the year to one client`),
  inputs: [
    { id: 'ret', label: T(l, '¿Las facturas a este cliente llevan retención de IRPF (15 % o 7 %)?', 'Do your invoices to this client carry income-tax withholding (15% or 7%)?'), help: T(l, 'Si es así, no van al 347: tu cliente ya las declara en su modelo 190.', 'If so, they stay out of the 347: your client already reports them in its modelo 190.'), def: 0, choisir: T(l, '¿Llevan retención?', 'Do they carry withholding?'), options: [{ value: '1', label: T(l, 'No llevan retención', 'No withholding') }, { value: '2', label: T(l, 'Sí llevan retención', 'Yes, withholding') }] },
    { id: 'total', label: T(l, 'Total del año con ese cliente o proveedor, IVA incluido', 'Year total with that client or supplier, VAT included'), help: T(l, 'Sin las facturas con retención de IRPF ni las operaciones con la UE: esas ya van en otros modelos.', 'Leave out invoices with income-tax withholding and EU transactions: they are reported elsewhere.'), def: 4200, unit: '€', max: 100000000 },
    { id: 'efe', label: T(l, 'De eso, cobrado en efectivo', 'Of which received in cash'), def: 0, unit: '€', max: 100000000, avance: true },
    anioFeld(l),
  ],
  run: (v) => {
    const a = anioDe(v), r = en347(v.total, a), p = plazo('347', 0, a);
    const umbral: [string, string] = [T(l, 'Umbral por cliente o proveedor y año, IVA incluido', 'Threshold per client or supplier and year, VAT included'), eur(r.umbral, l)];
    const cal = [T(l, 'Calendario oficial de la AEAT', 'Official AEAT calendar'), P.sources.aeatCal.url] as [string, string];
    if (v.ret === 2) return {
      verdict: true,
      reponse: T(l, 'No: ya va en el 190 de tu cliente', 'No: it is already in your client’s 190'),
      head: umbral,
      rows: [[T(l, 'Motivo', 'Reason'), T(l, 'Facturas con retención: tu cliente ya las declara en su modelo 190', 'Invoices with withholding: your client already reports them in its modelo 190')]],
      ensuite: { texte: T(l, 'Nada que hacer por este cliente. Repite la cuenta con tus otros clientes y con tus proveedores: basta uno por encima del umbral para presentar el 347.', 'Nothing to do for this client. Run the check for your other clients and your suppliers: one above the threshold is enough to file the 347.') },
    };
    return {
      verdict: true,
      reponse: r.declara ? T(l, 'Sí, va al 347', 'Yes, it goes in the 347') : T(l, 'No: no llega al umbral', 'No: it is below the threshold'),
      head: umbral,
      rows: [
        [r.declara ? T(l, 'Por encima del umbral en', 'Above the threshold by') : T(l, 'Te faltan para llegar', 'Room below the threshold'), eur(Math.abs(r.margen), l)],
        [T(l, `Plazo del 347 del ${a}`, `${a} modelo 347 deadline`), fecha(p.fin, l)],
      ],
      alert: efectivo347(v.efe, a) ? T(l, 'Cobros en efectivo por encima del límite: se declaran aparte en el 347.', 'Cash receipts above the limit: reported separately in the 347.') : undefined,
      ensuite: r.declara
        ? { texte: T(l, `Tú o tu gestoría presentáis el 347 en la sede electrónica de la Agencia Tributaria antes del ${fecha(p.fin, l)}, con el NIF y el nombre de este cliente o proveedor, el total del año y lo de cada trimestre.`, `You or your accountant file the 347 on the tax agency (AEAT) website by ${fecha(p.fin, l)}, with this client’s or supplier’s tax ID (NIF) and name, the year total and each quarter’s amount.`), lien: cal }
        : { texte: T(l, 'Por este cliente no presentas nada. Si nadie supera el umbral, no hay 347: no existe declaración negativa.', 'Nothing to file for this client. If nobody is above the threshold, there is no 347: there is no nil return.') },
    };
  },
});
