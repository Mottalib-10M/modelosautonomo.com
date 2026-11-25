/**
 * Pagos fraccionados del IRPF : modelo 130 (estimación directa) et 131 (estimación objetiva, módulos).
 * Ley 35/2006 art. 99.1 ; RIRPF (RD 439/2007) art. 109 (dispense), 110 (montant), 111 (délais).
 */
import { J, c2, type Anio } from './params';

/** Minoración de l'art. 110.3.c RIRPF selon le rendement net de l'année précédente. */
export function minoracion(rendAnterior: number, a: Anio = 2026): number {
  for (const [hasta, euros] of J(a).irpf130.minoracion) if (rendAnterior <= hasta) return euros;
  return 0;
}

/** Dispense de 130 des profesionales : au moins 70 % des revenus de l'année précédente soumis à retención (art. 109.1 RIRPF). */
export const exento130 = (pctRetenido: number, a: Anio = 2026) => pctRetenido >= J(a).irpf130.exencion_retencion;

/**
 * Gastos de difícil justificación en estimación directa simplificada (art. 30.2.4ª RIRPF), sur le rendement cumulé.
 * 2026 : le RDL 43/2026 (DA 67ª LIRPF) porte le taux et le plafond pour l'année, pris en compte dans le pago du 4T.
 */
export function dificilJustificacion(rendPrevio: number, trimestre: 1 | 2 | 3 | 4 = 4, a: Anio = 2026): number {
  const e = J(a).eds as { dificil_justificacion: number; dificil_tope: number; dificil_t4?: number; dificil_tope_t4?: number };
  const t4 = trimestre === 4 && e.dificil_t4 != null;
  return c2(Math.min(Math.max(0, rendPrevio) * (t4 ? e.dificil_t4! : e.dificil_justificacion), t4 ? e.dificil_tope_t4! : e.dificil_tope));
}

/** Taux du pago fraccionado : 20 %, ou taux réduit (2027) si le chiffre d'affaires de l'année précédente est sous le seuil. */
export function tipo130(cifraAnterior: number | undefined, a: Anio = 2026): number {
  const w = J(a).irpf130 as { tipo: number; tipo_reducido?: number | null; tipo_reducido_cifra?: number | null };
  return w.tipo_reducido != null && cifraAnterior != null && cifraAnterior < w.tipo_reducido_cifra! ? w.tipo_reducido : w.tipo;
}

export interface Entrada130 {
  /** Ingresos computables du 1er janvier à la fin du trimestre (cumulés). */
  ingresos: number;
  /** Gastos fiscalmente deducibles cumulés (hors gastos de difícil justificación). */
  gastos: number;
  /** Estimación directa simplificada : ajoute les gastos de difícil justificación. */
  simplificada?: boolean;
  /** Casilla 05 : somme des casillas 07 positives des 130 antérieurs de l'année. */
  pagosAnteriores?: number;
  /** Casilla 06 : retenciones e ingresos a cuenta cumulés. */
  retenciones?: number;
  /** Rendement net de l'année précédente, pour la minoración (casilla 13) ; vide = pas de minoración. */
  rendAnterior?: number;
  /** Casilla 15 : résultats négatifs des trimestres antérieurs de l'année, non encore déduits. */
  negativosAnteriores?: number;
  /** Chiffre d'affaires de l'année précédente (taux réduit 2027). */
  cifraAnterior?: number;
  trimestre: 1 | 2 | 3 | 4;
  anio?: Anio;
}
/**
 * Casillas du modelo 130, section I (actividades distintas de las agrícolas), instructions AEAT :
 * 03 = 01 − 02 ; 04 = taux × 03 si positif ; 07 = 04 − 05 − 06 ; 13 minoración ; 14 = 07 − 13 ;
 * 15 négatifs antérieurs ; 17 = 14 − 15 (sans deducción vivienda, casilla 16) ; 19 = 17 hors complémentaire.
 */
export function pago130(e: Entrada130) {
  const a = e.anio ?? 2026;
  const tipo = tipo130(e.cifraAnterior, a);
  const dj = e.simplificada ? dificilJustificacion(e.ingresos - e.gastos, e.trimestre, a) : 0;
  const c01 = c2(e.ingresos), c02 = c2(e.gastos + dj), c03 = c2(c01 - c02);
  const c04 = c03 > 0 ? c2(c03 * tipo) : 0;
  const c05 = c2(Math.max(0, e.pagosAnteriores ?? 0)), c06 = c2(Math.max(0, e.retenciones ?? 0));
  const c07 = c2(c04 - c05 - c06);
  const c13 = e.rendAnterior == null ? 0 : minoracion(e.rendAnterior, a);
  const c14 = c2(c07 - c13);
  const c15 = c14 > 0 ? c2(Math.min(c14, Math.max(0, e.negativosAnteriores ?? 0))) : 0;
  const c19 = c2(c14 - c15);
  return { tipo, c01, c02, c03, c04, c05, c06, c07, c13, c14, c15, c19, dificil: dj, resultado: Math.max(0, c19), negativo: c19 < 0 ? c19 : 0 };
}

/**
 * Modelo 131 (módulos) : pourcentage du rendement net annuel des módulos selon le nombre de salariés
 * (art. 110.1.b RIRPF), moins les retenciones du trimestre (1 %) et la minoración (casilla 09).
 */
export function pago131(o: { rendModulos: number; asalariados: number; retenciones?: number; rendAnterior?: number; anio?: Anio }) {
  const w = J(o.anio ?? 2026).irpf131;
  const tipo = o.asalariados >= 2 ? w.tipo_general : o.asalariados === 1 ? w.tipo_un_asalariado : w.tipo_sin_asalariado;
  const cuota = c2(Math.max(0, o.rendModulos) * tipo);
  const ret = c2(Math.max(0, o.retenciones ?? 0));
  const minor = o.rendAnterior == null ? 0 : minoracion(o.rendAnterior, o.anio ?? 2026);
  const neto = c2(cuota - ret - minor);
  return { tipo, cuota, retenciones: ret, minoracion: minor, resultado: Math.max(0, neto), negativo: neto < 0 ? neto : 0 };
}
