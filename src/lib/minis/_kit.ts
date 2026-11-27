/** Petits outils communs aux mini-simulateurs (fichier ignoré par le registre : préfixe « _ »). */
import { formatMoney, formatPercent, formatNumber, displayDate } from '../format';
import type { MiniInput } from '../mini-types';
import { P, type Anio } from '../engine/params';
/** Le personnage d'exemple unique du site (params-2026.json, trame 2026-11-26). */
export const EX = P.exemple.valeurs;
export type L = 'es' | 'en';
export const T = <A>(l: L, es: A, en: A) => (l === 'en' ? en : es);
// `x || 0` : jamais « -0 € » (testeurs du tour 07).
export const eur = (x: number, l: L, d = 2) => formatMoney(x || 0, Number.isInteger(x) && d === 2 ? 0 : d, l);
export const pct = (x: number, l: L, d = 0) => formatPercent(x, d, l);
export const num = (x: number, l: L, d = 0) => formatNumber(x, d, l);
/** « 20 de abril de 2026 » / « 20 April 2026 ». */
export const fecha = (iso: string, l: L) => displayDate(iso, l === 'en' ? 'en-GB' : 'es-ES');
export const siNo = (l: L) => [{ value: '0', label: T(l, 'No', 'No') }, { value: '1', label: T(l, 'Sí', 'Yes') }];
export const trimestreFeld = (l: L, def = 4): MiniInput => ({ id: 'trimestre', label: T(l, 'Trimestre que declaras', 'Quarter you are filing'), def, options: [1, 2, 3, 4].map((t) => ({ value: String(t), label: T(l, `${t}T (${['enero-marzo', 'abril-junio', 'julio-septiembre', 'octubre-diciembre'][t - 1]})`, `Q${t} (${['January-March', 'April-June', 'July-September', 'October-December'][t - 1]})`) })) });
export const anioFeld = (l: L, avance = true): MiniInput => ({ id: 'anio', label: T(l, 'Ejercicio', 'Tax year'), def: 2026, options: [{ value: '2026', label: '2026' }, { value: '2027', label: '2027' }], avance });
export const anioDe = (v: Record<string, number>): Anio => (v.anio === 2027 ? 2027 : 2026);
export const trimDe = (v: Record<string, number>) => (Math.min(4, Math.max(1, Math.round(v.trimestre || 1))) as 1 | 2 | 3 | 4);
const MESES = { es: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'], en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] };
export const mesOpciones = (l: L) => MESES[l].map((m, i) => ({ value: String(i + 1), label: m.charAt(0).toUpperCase() + m.slice(1) }));
export const isoDe = (y: number, m: number, d: number) => { const fin = new Date(Date.UTC(y, m, 0)).getUTCDate(); return `${y}-${String(m).padStart(2, '0')}-${String(Math.min(Math.max(1, d), fin)).padStart(2, '0')}`; };
import { trimestreEnCurso } from '../engine/plazos';
import { BUILD_TODAY } from '../today';
/** Trimestre que se declara ahora (même règle que le calendrier du site ; date du build, comme calendario). */
export const trimestreHoy = () => trimestreEnCurso(BUILD_TODAY).trimestre;
/** Étape suivante d'un modelo à presenter (calendrier officiel de la AEAT, déjà cité dans les pages). */
export const enSede = (l: L, que: [string, string], fin: string) => ({
  texte: T(l, `Presenta ${que[0]} en la sede electrónica de la Agencia Tributaria (tú o tu gestoría) antes del ${fecha(fin, l)}.`, `File ${que[1]} on the tax agency (AEAT) website, yourself or through your accountant, by ${fecha(fin, l)}.`),
  lien: [T(l, 'Calendario oficial de la AEAT', 'Official AEAT calendar'), P.sources.aeatCal.url] as [string, string],
});
