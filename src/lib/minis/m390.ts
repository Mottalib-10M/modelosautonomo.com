import { plazo, c2 } from '../engine';
import { T, eur, fecha, anioFeld, anioDe, siNo, enSede, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Modelo 390 : résumé annuel de l'IVA ; contrôle de cohérence avec les 303 et dispense. */
export default (l: L): MiniSpec => ({
  title: T(l, 'Comprueba tu modelo 390', 'Check your modelo 390'),
  cta: T(l, 'Calcular un modelo 303', 'Work out a modelo 303'),
  exemple: T(l, 'Ejemplo: un año con cuatro 303 a ingresar', 'Example: a year with four 303s to pay'),
  inputs: [
    { id: 'dev', label: T(l, 'IVA devengado del año (suma de las casillas 27 de tus 303)', 'Output VAT for the year (sum of box 27 of your 303s)'), def: 7560, unit: '€', max: 100000000 },
    { id: 'ded', label: T(l, 'IVA deducible del año (suma de las casillas 45)', 'Input VAT for the year (sum of box 45)'), def: 2100, unit: '€', max: 100000000 },
    { id: 'ing', label: T(l, 'Lo que has ingresado con tus cuatro 303', 'What you paid with your 303s'), def: 5460, unit: '€', max: 100000000 },
    { id: 'solo', label: T(l, '¿Solo alquilas locales o estás en módulos de IVA (régimen simplificado)?', 'Do you only rent out premises or use the VAT módulos scheme?'), def: 0, options: siNo(l), avance: true, decisif: true },
    anioFeld(l),
  ],
  run: (v) => {
    const a = anioDe(v), dif = c2(v.dev - v.ded), descuadre = c2(dif - v.ing);
    const p = plazo('390', 0, a);
    return {
      head: [v.solo === 1 ? T(l, 'Modelo 390', 'Modelo 390') : T(l, 'Resultado anual del 390', 'Annual result of the 390'), v.solo === 1 ? T(l, 'No lo presentas', 'You do not file it') : eur(dif, l)],
      rows: [
        [T(l, 'Diferencia con lo ingresado en los 303', 'Difference from what you paid with the 303s'), eur(descuadre, l)],
        [T(l, `Plazo del 390 del ${a}`, `${a} modelo 390 deadline`), fecha(p.fin, l)],
      ],
      alert: v.solo === 1 ? T(l, 'Exonerado: rellenas en su lugar el apartado anual del último 303.', 'Exempt: you fill in the annual section of your last 303 instead.')
        : Math.abs(descuadre) >= 1 ? T(l, 'No cuadra: revisa si te falta un 303, una compensación o una rectificación.', 'It does not add up: check for a missing 303, an offset or a correction.') : undefined,
      note: T(l, 'El 390 no se paga: resume el año. Una diferencia se corrige con un 303 rectificativo.', 'The 390 involves no payment: it summarises the year. A difference is fixed with a corrected 303.'),
      ensuite: v.solo === 1 ? { texte: T(l, 'No presentas el 390: rellenas el apartado anual de tu último 303 del año.', 'You do not file the 390: fill in the annual section of your last 303 of the year.') } : enSede(l, ['el 390', 'the 390'], p.fin),
    };
  },
});
