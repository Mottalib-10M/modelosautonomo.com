import { tipoAdministrador, J } from '../engine';
import { T, eur, pct, siNo, anioFeld, anioDe, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/**
 * Autónomo societario : présomptions de contrôle effectif de l'art. 305.2.b LGSS (50 % avec la famille vivant
 * avec soi, 33 % seul, 25 % avec fonctions de direction) et retención de l'administrateur (art. 80.1.3º RIRPF).
 */
export default (l: L): MiniSpec => ({
  title: T(l, '¿Eres autónomo societario?', 'Are you a company-director autónomo?'),
  cta: T(l, 'Ver los modelos de tu sociedad', 'See your company’s returns'),
  exemple: (v) => T(l, `Ejemplo: socio con el ${v.pct} % que además administra la sociedad`, `Example: partner with ${v.pct}% who also manages the company`),
  inputs: [
    { id: 'pct', label: T(l, 'Tu porcentaje del capital', 'Your share of the capital'), def: 30, unit: '%', max: 100 },
    { id: 'dir', label: T(l, '¿Diriges o gestionas la sociedad (administrador, gerente)?', 'Do you run or manage the company (director, manager)?'), def: 1, options: siNo(l) },
    { id: 'fam', label: T(l, 'Capital tuyo más el de familiares que viven contigo (hasta 2º grado)', 'Your capital plus relatives living with you (up to 2nd degree)'), def: 30, unit: '%', max: 100, avance: true },
    { id: 'cifra', label: T(l, 'Facturación anual de la sociedad', 'Company’s yearly turnover'), def: 80000, unit: '€', max: 1000000000, avance: true },
    anioFeld(l),
  ],
  run: (v) => {
    const a = anioDe(v);
    const fam = Math.max(v.fam, v.pct);
    const motivo = fam >= 50 ? T(l, 'Con tu familia conviviente llegas al 50 %', 'With relatives living with you you reach 50%')
      : v.pct >= 33 ? T(l, 'Tienes al menos un tercio del capital', 'You hold at least a third of the capital')
      : v.pct >= 25 && v.dir === 1 ? T(l, 'Tienes al menos el 25 % y diriges la sociedad', 'You hold at least 25% and run the company') : '';
    const t = tipoAdministrador(v.cifra, a);
    return {
      verdict: true,
      head: [T(l, 'Control efectivo presumido', 'Presumed effective control'), motivo ? T(l, 'Sí: autónomo societario', 'Yes: company-director autónomo') : T(l, 'No, en principio', 'Not on these figures')],
      rows: [
        ...(motivo ? [[T(l, 'Motivo', 'Reason'), motivo] as [string, string]] : []),
        [T(l, 'Retención sobre tu retribución de administrador', 'Withholding on your director’s pay'), pct(t, l)],
        [T(l, 'Umbral de facturación para el tipo reducido', 'Turnover threshold for the lower rate'), eur(J(a).retenciones.administrador_pyme_cifra, l)],
      ],
      note: T(l, 'Es una presunción: la Seguridad Social puede probar otra cosa en tu caso.', 'It is a presumption: Social Security may find otherwise in your case.'),
    };
  },
});
