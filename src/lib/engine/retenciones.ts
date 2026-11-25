/**
 * Retenciones : modelo 111 (travail et activités professionnelles), 115 (loyers de locaux), résumés annuels 190 et 180.
 * RIRPF art. 95 (actividades profesionales), 100-101 (arrendamientos), art. 101 (administradores), art. 108 (délais).
 */
import { J, c2, type Anio } from './params';

/** Taux de retención sur une facture de profesional : réduit l'année de début et les deux suivantes (art. 95.1 RIRPF). */
export function tipoProfesional(aniosDesdeInicio: number, a: Anio = 2026): number {
  const r = J(a).retenciones;
  return aniosDesdeInicio < r.inicio_anios ? r.profesional_inicio : r.profesional;
}

/** Modelo 111 du trimestre : retenciones practicadas sur nóminas et sur factures de profesionales. */
export function modelo111(o: { nominasRetenido?: number; nominasPerceptores?: number; profesionalesBase?: number; profesionalesTipo?: number; profesionalesPerceptores?: number }) {
  const trabajo = c2(Math.max(0, o.nominasRetenido ?? 0));
  const base = c2(Math.max(0, o.profesionalesBase ?? 0));
  const actividades = c2(base * (o.profesionalesTipo ?? 0));
  return { trabajo, base, actividades, perceptores: (o.nominasPerceptores ?? 0) + (o.profesionalesPerceptores ?? 0), total: c2(trabajo + actividades) };
}

/** Modelo 115 : retención sur le loyer d'un local (base = loyer hors IVA). `neto` : le contrat fixe ce que touche le bailleur. */
export function modelo115(o: { renta: number; meses?: number; neto?: boolean; anio?: Anio }) {
  const t = J(o.anio ?? 2026).retenciones.alquiler;
  const base = o.neto ? c2(o.renta / (1 - t)) : c2(o.renta);
  const mensual = c2(base * t);
  const meses = o.meses ?? 3;
  return { base, mensual, trimestre: c2(mensual * meses), anual: c2(mensual * 12), alArrendador: c2(base - mensual), tipo: t };
}

/** Dispense de retención sur un loyer (art. 75.3.g RIRPF) : loyers annuels au même bailleur ≤ seuil. */
export const alquilerSinRetencion = (rentaAnual: number, a: Anio = 2026) => rentaAnual <= J(a).retenciones.alquiler_exento_hasta;

/** Taux de retención d'un administrateur (art. 101.2 RIRPF) selon le chiffre d'affaires de la société. */
export function tipoAdministrador(cifraNegocios: number, a: Anio = 2026): number {
  const r = J(a).retenciones;
  return cifraNegocios < r.administrador_pyme_cifra ? r.administrador_pyme : r.administrador;
}

/** Résumé annuel (190 ou 180) : somme des quatre trimestres. */
export const resumenAnual = (trimestres: number[]) => c2(trimestres.reduce((s, x) => s + x, 0));
