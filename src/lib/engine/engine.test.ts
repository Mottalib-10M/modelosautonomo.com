import { describe, it, expect } from 'vitest';
import { liquidar303, factura, baseDesdeTotal, pago130, pago131, minoracion, dificilJustificacion, tipo130, exento130, modelo115, modelo111, tipoProfesional, tipoAdministrador, alquilerSinRetencion, en347, periodicidad349, plazo, siguienteHabil, calendarioTrimestre, plazoDesde, trimestreEnCurso, resumen390 } from './index';

describe('303', () => {
  it('ventas 21 % − gastos 21 %', () => {
    const r = liquidar303({ ventas: { general: 9000 }, compras: { general: 2500 }, trimestre: 1 });
    expect(r).toMatchObject({ devengado: 1890, deducible: 525, resultado: 1365, tipo: 'ingresar' });
  });
  it('négatif T1-T3 : a compensar, reporté', () => {
    const r = liquidar303({ ventas: { general: 1000 }, compras: { general: 3000 }, trimestre: 2 });
    expect(r.tipo).toBe('compensar'); expect(r.resultado).toBe(-420); expect(r.pendiente).toBe(420);
  });
  it('cuotas a compensar imputées sans rendre négatif (T1-T3)', () => {
    const r = liquidar303({ ventas: { general: 1000 }, compras: {}, compensarAnterior: 500, trimestre: 3 });
    expect(r.compensado).toBe(210); expect(r.resultado).toBe(0); expect(r.pendiente).toBe(290);
  });
  it('4T : tout le solde imputé, devolución', () => {
    const r = liquidar303({ ventas: { general: 1000 }, compras: {}, compensarAnterior: 500, trimestre: 4 });
    expect(r.compensado).toBe(500); expect(r.resultado).toBe(-290); expect(r.tipo).toBe('devolver');
  });
  it('taux réduits', () => {
    const r = liquidar303({ ventas: { reducido: 1000, superreducido: 1000 }, compras: {}, trimestre: 1 });
    expect(r.devengado).toBe(140);
  });
  it('390 = somme des 303', () => {
    const t = [1, 2, 3, 4].map((q) => liquidar303({ ventas: { general: 1000 }, compras: { general: 100 }, trimestre: q as 1 }));
    expect(resumen390(t)).toMatchObject({ devengado: 840, deducible: 84, diferencia: 756, ingresado: 756 });
  });
});

describe('factura', () => {
  it('1 000 € + 21 % − 15 %', () => expect(factura({ base: 1000, tipo: 'general', retencion: 0.15 })).toMatchObject({ iva: 210, retencion: 150, total: 1060 }));
  it('recargo 5,2 %', () => expect(factura({ base: 100, tipo: 'general', recargo: true }).recargo).toBe(5.2));
  it('exento', () => expect(factura({ base: 500, tipo: 'exento' }).total).toBe(500));
  it('base desde total', () => expect(baseDesdeTotal(121, 'general')).toBe(100));
});

describe('130', () => {
  it('minoración par tranche (art. 110.3.c RIRPF)', () => {
    expect([9000, 9000.01, 10000, 11000, 12000, 12000.01].map((x) => minoracion(x))).toEqual([100, 75, 75, 50, 25, 0]);
  });
  it('cas de base, directa normal', () => {
    const r = pago130({ ingresos: 30000, gastos: 9000, pagosAnteriores: 2000, retenciones: 500, trimestre: 3 });
    expect(r).toMatchObject({ c03: 21000, c04: 4200, c07: 1700, resultado: 1700 });
  });
  it('simplificada : 5 % plafonné à 2 000 € T1-T3 2026, 10 % / 3 000 € au 4T 2026 (RDL 43/2026)', () => {
    expect(dificilJustificacion(20000, 3, 2026)).toBe(1000);
    expect(dificilJustificacion(60000, 3, 2026)).toBe(2000);
    expect(dificilJustificacion(20000, 4, 2026)).toBe(2000);
    expect(dificilJustificacion(60000, 4, 2026)).toBe(3000);
    expect(dificilJustificacion(60000, 4, 2027)).toBe(2000);
  });
  it('minoración déduite chaque trimestre', () => {
    const r = pago130({ ingresos: 4000, gastos: 1000, rendAnterior: 8000, trimestre: 1 });
    expect(r.c04).toBe(600); expect(r.c13).toBe(100); expect(r.resultado).toBe(500);
  });
  it('négatif : rien à payer, négatif conservé', () => {
    const r = pago130({ ingresos: 10000, gastos: 4000, pagosAnteriores: 1500, trimestre: 2 });
    expect(r.resultado).toBe(0); expect(r.negativo).toBe(-300);
  });
  it('taux 2027 : 19 % sous 250 000 €', () => {
    expect(tipo130(100000, 2027)).toBe(0.19); expect(tipo130(300000, 2027)).toBe(0.2); expect(tipo130(100000, 2026)).toBe(0.2);
  });
  it('dispense 70 %', () => { expect(exento130(0.7)).toBe(true); expect(exento130(0.69)).toBe(false); });
});

describe('131', () => {
  it('4 % / 3 % / 2 % selon les salariés', () => {
    expect(pago131({ rendModulos: 20000, asalariados: 0 }).cuota).toBe(400);
    expect(pago131({ rendModulos: 20000, asalariados: 1 }).cuota).toBe(600);
    expect(pago131({ rendModulos: 20000, asalariados: 3 }).cuota).toBe(800);
  });
});

describe('retenciones', () => {
  it('7 % les trois premières années', () => { expect(tipoProfesional(0)).toBe(0.07); expect(tipoProfesional(2)).toBe(0.07); expect(tipoProfesional(3)).toBe(0.15); });
  it('111', () => expect(modelo111({ profesionalesBase: 1500, profesionalesTipo: 0.15, nominasRetenido: 300 }).total).toBe(525));
  it('115 brut et net', () => {
    expect(modelo115({ renta: 800 })).toMatchObject({ mensual: 152, trimestre: 456, alArrendador: 648 });
    expect(modelo115({ renta: 810, neto: true }).base).toBe(1000);
  });
  it('115 : pas de retención jusqu’à 900 €/an', () => { expect(alquilerSinRetencion(900)).toBe(true); expect(alquilerSinRetencion(901)).toBe(false); });
  it('administrateur 19 % / 35 %', () => { expect(tipoAdministrador(99999)).toBe(0.19); expect(tipoAdministrador(100000)).toBe(0.35); });
});

describe('informativas', () => {
  it('347 strictement au-dessus de 3 005,06 €', () => { expect(en347(3005.06).declara).toBe(false); expect(en347(3005.07).declara).toBe(true); });
  it('349 mensuel au-dessus de 50 000 €', () => { expect(periodicidad349(50000, 0)).toBe('trimestral'); expect(periodicidad349(1000, 50001)).toBe('mensual'); });
});

describe('plazos', () => {
  it('2026 : calendrier AEAT', () => {
    expect(plazo('303', 1, 2026).fin).toBe('2026-04-20');
    expect(plazo('303', 2, 2026).fin).toBe('2026-07-20');
    expect(plazo('303', 3, 2026).fin).toBe('2026-10-20');
    expect(plazo('303', 4, 2025).fin).toBe('2026-01-30');
    expect(plazo('303', 1, 2026).domiciliacion).toBe('2026-04-15');
  });
  it('4T 2026 : samedi 30 janvier 2027 → lundi 1er février', () => {
    expect(plazo('303', 4, 2026).fin).toBe('2027-02-01');
    expect(plazo('130', 4, 2026).fin).toBe('2027-02-01');
    expect(plazo('111', 4, 2026).fin).toBe('2027-01-20');
    expect(plazo('390', 0, 2026).fin).toBe('2027-02-01');
    expect(plazo('190', 0, 2026).fin).toBe('2027-02-01');
    expect(plazo('347', 0, 2026).fin).toBe('2027-03-01');
    expect(plazo('303', 4, 2026).domiciliacion).toBe('2027-01-27');
    expect(plazo('111', 4, 2026).domiciliacion).toBe('2027-01-15');
    expect(plazo('303', 4, 2027).domiciliacion).toBeUndefined();
  });
  it('2027 : calendrier AEAT', () => {
    expect([1, 2, 3].map((t) => plazo('303', t as 1 | 2 | 3, 2027).fin)).toEqual(['2027-04-20', '2027-07-20', '2027-10-20']);
    expect(plazo('130', 1, 2027).domiciliacion).toBe('2027-04-15');
  });
  it('jours ouvrables', () => { expect(siguienteHabil('2026-12-25')).toBe('2026-12-28'); });
  it('trimestre en cours', () => {
    expect(trimestreEnCurso('2026-11-25')).toEqual({ trimestre: 4, ejercicio: 2026 });
    expect(trimestreEnCurso('2027-01-10')).toEqual({ trimestre: 4, ejercicio: 2026 });
    expect(trimestreEnCurso('2027-03-01')).toEqual({ trimestre: 1, ejercicio: 2027 });
  });
  it('calendrier du 4T trié', () => {
    const c = calendarioTrimestre(['303', '130', '111', '390', '347'], 4, 2026);
    expect(c[0].modelo).toBe('111'); expect(c[c.length - 1].modelo).toBe('347');
  });
  it('délais depuis un fait', () => {
    expect(plazoDesde('2026-11-25', 1, 'meses')).toBe('2026-12-28');
    expect(plazoDesde('2026-11-25', 6, 'dias')).toBe('2026-12-01');
  });
});
