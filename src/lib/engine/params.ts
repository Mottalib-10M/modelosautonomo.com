/** Paramètres 2026 et 2027, lus une seule fois dans `data/params-2026.json` (RECETTE §4). */
import raw from '../../data/params-2026.json';
export const P = raw;
export type Params = typeof raw;
export type SourceKey = keyof typeof raw.sources;
export type Anio = 2026 | 2027;
export const ANIOS: Anio[] = [2026, 2027];
export type ValoresAnio = (typeof raw.anios)['2026'];
/** Valeurs d'une année. */
export const J = (a: Anio): ValoresAnio => raw.anios[String(a) as '2026'] as ValoresAnio;
/** Arrondi au centime (les casillas de la AEAT sont en euros et centimes). */
export const c2 = (x: number) => Math.round((x + Number.EPSILON) * 100) / 100;
