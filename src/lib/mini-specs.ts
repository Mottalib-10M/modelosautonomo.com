/**
 * Registre des mini-simulateurs (RECETTE §9.3) : un fichier par sujet dans `lib/minis/<kind>.ts`,
 * chargé ici automatiquement. Chaque fichier exporte `default` : (lang) => MiniSpec, et appelle le
 * moteur du site (lib/engine), jamais un second calcul.
 */
import type { MiniSpec } from './mini-types';
export type Lang = 'es' | 'en';
type Factory = (l: Lang) => MiniSpec;
const mods = import.meta.glob<{ default: Factory }>(['./minis/*.ts', '!./minis/_*.ts'], { eager: true });
export const MINIS: Record<string, Factory> = Object.fromEntries(
  Object.entries(mods).map(([f, m]) => [f.split('/').pop()!.replace(/\.ts$/, ''), m.default]),
);

/** Sujets décrits (tests/trame-2026-11-26c.test.ts : chaque spec part de params.exemple). */
export const KINDS = () => Object.keys(MINIS);

/** Une spec par sujet et langue, toujours le même objet (trame 2026-11-27, défauts 34, 37). */
const DEJA = new Map<string, MiniSpec>();
export function getSpec(kind: string, lang: string): MiniSpec {
  const f = MINIS[kind];
  if (!f) throw new Error(`Mini-simulateur inconnu : ${kind} (créer src/lib/minis/${kind}.ts)`);
  const l: Lang = lang === 'en' ? 'en' : 'es';
  const k = `${kind}|${l}`;
  if (!DEJA.has(k)) DEJA.set(k, f(l));
  return DEJA.get(k)!;
}
