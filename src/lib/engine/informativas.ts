/**
 * Déclarations informatives : modelo 347 (opérations avec des tiers, art. 31-35 RD 1065/2007, RGAT)
 * et modelo 349 (opérations intracommunautaires, art. 78-81 RIVA).
 */
import { J, c2, type Anio } from './params';

/** Un tiers entre dans le 347 si le total annuel (IVA compris) dépasse le seuil (art. 33.1 RGAT). */
export function en347(totalAnualIvaIncluido: number, a: Anio = 2026) {
  const u = J(a).m347.umbral;
  return { declara: totalAnualIvaIncluido > u, umbral: u, margen: c2(u - totalAnualIvaIncluido) };
}
/** Répartition trimestrielle déclarée dans le 347 : la somme des trimestres égale le total. */
export function trimestres347(importes: number[]) {
  const total = c2(importes.reduce((s, x) => s + x, 0));
  return { total, trimestres: importes.map(c2) };
}
/** Cobros en efectivo d'un même client au-delà du seuil : déclarés à part (art. 34.1.h RGAT). */
export const efectivo347 = (cobradoEfectivo: number, a: Anio = 2026) => cobradoEfectivo > J(a).m347.efectivo;

/** Périodicité du 349 (art. 81 RIVA) : mensuelle si les livraisons de biens UE dépassent le seuil sur le trimestre ou l'un des quatre précédents. */
export function periodicidad349(entregasTrimestre: number, maxCuatroAnteriores: number, a: Anio = 2026): 'mensual' | 'trimestral' {
  const u = J(a).m349.mensual;
  return entregasTrimestre > u || maxCuatroAnteriores > u ? 'mensual' : 'trimestral';
}
