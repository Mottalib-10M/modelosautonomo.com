/**
 * IVA du travailleur autónomo : modelo 303 (trimestriel), 390 (résumé annuel), facture.
 * Ley 37/1992 (LIVA) : art. 90-91 (taux), art. 92-114 (déductions), art. 154-163 (recargo de equivalencia) ;
 * art. 71 RIVA (périodes et délais) ; Orden du modelo 303 (casillas).
 */
import { J, c2, type Anio } from './params';

export type TipoIva = 'general' | 'reducido' | 'superreducido';
export const TIPOS: TipoIva[] = ['general', 'reducido', 'superreducido'];
export const tipoIva = (t: TipoIva, a: Anio = 2026) => J(a).iva[t];
/** Recargo de equivalencia correspondant au taux d'IVA (art. 161 LIVA). */
export const recargoDe = (t: TipoIva, a: Anio = 2026) => J(a).iva.recargo[t];

export interface Entrada303 {
  /** Bases imposables des ventes du trimestre, par taux. */
  ventas: Partial<Record<TipoIva, number>>;
  /** Bases des achats et frais du trimestre avec IVA déductible, par taux. */
  compras: Partial<Record<TipoIva, number>>;
  /** Cuotas a compensar de periodos anteriores encore disponibles (casilla 110). */
  compensarAnterior?: number;
  /** 1 à 4 ; seul le dernier trimestre permet de demander la devolución (art. 115 LIVA). */
  trimestre: 1 | 2 | 3 | 4;
  anio?: Anio;
}
export interface Resultado303 {
  devengado: number;
  deducible: number;
  regimenGeneral: number;
  compensado: number;
  resultado: number;
  /** a ingresar, a compensar (T1-T3, ou choix au T4), a devolver (T4), sin actividad / cero. */
  tipo: 'ingresar' | 'compensar' | 'devolver' | 'cero';
  /** Reste à compenser reporté au trimestre suivant. */
  pendiente: number;
}
/** Liquidation du modelo 303 : IVA devengado − IVA deducible − cuotas a compensar. */
export function liquidar303(e: Entrada303): Resultado303 {
  const a = e.anio ?? 2026;
  const sum = (m: Partial<Record<TipoIva, number>>) => TIPOS.reduce((s, t) => s + c2((m[t] ?? 0) * tipoIva(t, a)), 0);
  const devengado = c2(sum(e.ventas)), deducible = c2(sum(e.compras));
  const regimenGeneral = c2(devengado - deducible);
  const disp = Math.max(0, e.compensarAnterior ?? 0);
  // T1-T3 : on n'impute les cuotas a compensar que sur un résultat positif, sans le rendre négatif.
  // T4 : tout le solde peut être imputé, l'excédent se demande en devolución (art. 115 LIVA).
  const compensado = e.trimestre === 4 ? c2(disp) : regimenGeneral > 0 ? c2(Math.min(disp, regimenGeneral)) : 0;
  const resultado = c2(regimenGeneral - compensado);
  const tipo = resultado > 0 ? 'ingresar' : resultado === 0 ? 'cero' : e.trimestre === 4 ? 'devolver' : 'compensar';
  const pendiente = e.trimestre === 4 ? 0 : c2(disp - compensado + (resultado < 0 ? -resultado : 0));
  return { devengado, deducible, regimenGeneral, compensado, resultado, tipo, pendiente };
}

/** Facture : base, IVA, recargo de equivalencia éventuel et retención IRPF éventuelle. */
export function factura(o: { base: number; tipo: TipoIva | 'exento'; recargo?: boolean; retencion?: number; anio?: Anio }) {
  const a = o.anio ?? 2026;
  const iva = o.tipo === 'exento' ? 0 : c2(o.base * tipoIva(o.tipo, a));
  const recargo = o.recargo && o.tipo !== 'exento' ? c2(o.base * recargoDe(o.tipo, a)) : 0;
  const retencion = c2(o.base * (o.retencion ?? 0));
  return { base: c2(o.base), iva, recargo, retencion, total: c2(o.base + iva + recargo - retencion) };
}
/** Base à partir d'un prix TTC (IVA compris), sans retención. */
export const baseDesdeTotal = (total: number, t: TipoIva, a: Anio = 2026) => c2(total / (1 + tipoIva(t, a)));

/** Modelo 390 : somme des quatre 303 de l'année (contrôle de cohérence avant de le présenter). */
export function resumen390(trimestres: Resultado303[]) {
  const devengado = c2(trimestres.reduce((s, t) => s + t.devengado, 0));
  const deducible = c2(trimestres.reduce((s, t) => s + t.deducible, 0));
  const ingresado = c2(trimestres.reduce((s, t) => s + Math.max(0, t.resultado), 0));
  return { devengado, deducible, diferencia: c2(devengado - deducible), ingresado };
}
