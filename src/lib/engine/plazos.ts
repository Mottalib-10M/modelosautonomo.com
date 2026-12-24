/**
 * Délais de présentation. Trimestriels : art. 71.4 RIVA (303), art. 109-111 RIRPF (130, 131), art. 108 RIRPF (111, 115) ;
 * annuels : Ordres des modelos 390, 190, 180, 347. Un dernier jour samedi, dimanche ou férié national passe au
 * premier jour ouvrable suivant (art. 30.5 Ley 39/2015, applicable via la disposición adicional 1ª LGT).
 * Les jours sont dans `params` (aucune date écrite dans le code).
 */
import { J, P, type Anio } from './params';

export type Modelo = '303' | '130' | '131' | '111' | '115' | '349' | '390' | '190' | '180' | '347';
export type Periodo = 1 | 2 | 3 | 4 | 0; // 0 = annuel
export const TRIMESTRALES: Modelo[] = ['303', '130', '131', '111', '115', '349'];
export const ANUALES: Modelo[] = ['390', '190', '180', '347'];

const iso = (y: number, m: number, d: number) => `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
const finDeMes = (y: number, m: number) => new Date(Date.UTC(y, m, 0)).getUTCDate();
const sumarDias = (s: string, n: number) => { const d = new Date(`${s}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
/** Samedi, dimanche ou férié national (liste de params). */
export function inhabil(s: string): boolean {
  const dow = new Date(`${s}T12:00:00Z`).getUTCDay();
  return dow === 0 || dow === 6 || (P.festivos_nacionales as string[]).includes(s);
}
export function siguienteHabil(s: string): string { let d = s; while (inhabil(d)) d = sumarDias(d, 1); return d; }

/**
 * Délai d'un modelo pour une période de l'exercice `ejercicio` (trimestre 1-4, ou 0 pour l'annuel).
 * `finLegal` : dernier jour du texte ; `fin` : après report au jour ouvrable ; `domiciliacion` : dernier jour pour
 * payer par prélèvement (jour fixe de l'Orden, non reporté).
 */
export function plazo(modelo: Modelo, periodo: Periodo, ejercicio: number) {
  const regla = (P.plazos as Record<string, { mes_offset?: number; dia_fin: number | 'fin_mes'; dia_fin_t4?: number; dom?: number; dom_t4?: Record<string, number>; mes?: number }>)[modelo];
  let y = ejercicio, m: number, diaFin: number, dom: number | undefined;
  if (periodo === 0) {
    y = ejercicio + 1; m = regla.mes!;
    diaFin = regla.dia_fin === 'fin_mes' ? finDeMes(y, m) : regla.dia_fin; dom = regla.dom;
  } else if (periodo === 4) {
    y = ejercicio + 1; m = 1; diaFin = regla.dia_fin_t4 ?? (regla.dia_fin as number); dom = regla.dom_t4?.[ejercicio]; // 4T : jour fixé chaque année par le calendrier AEAT ; absent tant qu'il n'est pas lu
  } else {
    m = periodo * 3 + 1; diaFin = regla.dia_fin as number; dom = regla.dom;
  }
  const finLegal = iso(y, m, diaFin);
  return { modelo, periodo, ejercicio, inicio: iso(y, m, 1), finLegal, fin: siguienteHabil(finLegal), domiciliacion: dom ? iso(y, m, dom) : undefined };
}

/** Jours calendaires entre deux dates ISO (négatif si `hasta` est passé). */
export const diasEntre = (desde: string, hasta: string) => Math.round((Date.parse(`${hasta}T12:00:00Z`) - Date.parse(`${desde}T12:00:00Z`)) / 86_400_000);

/** Trimestre dont le délai est en cours ou le prochain à venir à la date `hoy`. */
export function trimestreEnCurso(hoy: string): { trimestre: 1 | 2 | 3 | 4; ejercicio: number } {
  const [y, m] = hoy.split('-').map(Number);
  // Janvier : 4T de l'année précédente ; février-avril : 1T ; mai-juillet : 2T ; août-octobre : 3T ; novembre-décembre : 4T.
  if (m === 1) return { trimestre: 4, ejercicio: y - 1 };
  if (m <= 4) return { trimestre: 1, ejercicio: y };
  if (m <= 7) return { trimestre: 2, ejercicio: y };
  if (m <= 10) return { trimestre: 3, ejercicio: y };
  return { trimestre: 4, ejercicio: y };
}

/** Délais des modelos donnés pour un trimestre, triés par date de fin. */
export function calendarioTrimestre(modelos: Modelo[], trimestre: 1 | 2 | 3 | 4, ejercicio: number) {
  const out = modelos.filter((m) => TRIMESTRALES.includes(m)).map((m) => plazo(m, trimestre, ejercicio));
  if (trimestre === 4) out.push(...modelos.filter((m) => ANUALES.includes(m)).map((m) => plazo(m, 0, ejercicio)));
  return out.sort((a, b) => a.fin.localeCompare(b.fin) || a.modelo.localeCompare(b.modelo));
}

/** Délai d'une déclaration censale ou de baja comptée depuis un fait (jours ou mois). */
export function plazoDesde(hecho: string, cantidad: number, unidad: 'dias' | 'meses'): string {
  if (unidad === 'dias') return siguienteHabil(sumarDias(hecho, cantidad));
  const [y, m, d] = hecho.split('-').map(Number);
  const mm = m - 1 + cantidad, yy = y + Math.floor(mm / 12), mo = (mm % 12) + 1;
  return siguienteHabil(iso(yy, mo, Math.min(d, finDeMes(yy, mo))));
}
export const anioValido = (a: number): Anio => (a >= 2027 ? 2027 : 2026);
export { J };
