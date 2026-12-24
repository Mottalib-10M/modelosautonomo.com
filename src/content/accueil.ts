/**
 * Accueil (page pilier « autónomo ») : texte autour de la calculatrice trimestrielle (303 + 130 + plazo).
 * Tous les montants, taux, seuils et dates viennent de params (H.M.J) ou du moteur (liquidar303, pago130, plazo).
 */
import type { PageText, Helpers } from '../lib/guide-types';
import type { SourceKey } from '../lib/engine/params';

// Hypothèses de l'exemple : un electricista en estimación directa simplificada, ventas al 21 %, sin retención.
const VENTAS = [12_000, 15_000, 9_000, 14_000]; // bases facturadas por trimestre, sin IVA
const COMPRAS = [3_000, 4_500, 11_000, 3_500]; // compras y gastos con IVA al 21 %, por trimestre (3T: material de una obra grande)
const SIN_IVA = 1_100; // gastos sin IVA por trimestre (cuota de autónomo, seguro), hipótesis
const REND_ANTERIOR = 30_000; // rendimiento neto del año anterior (sin minoración)
const ANIO = 2026;
const T = [1, 2, 3, 4] as const;

/** El año completo del ejemplo, trimestre a trimestre, con el motor de la web. */
function anio(H: Helpers) {
  let comp = 0, ing = 0, gas = 0, pagos = 0, neg = 0;
  return T.map((t, i) => {
    const iva = H.M.liquidar303({ ventas: { general: VENTAS[i] }, compras: { general: COMPRAS[i] }, compensarAnterior: comp, trimestre: t, anio: ANIO });
    comp = iva.pendiente;
    ing += VENTAS[i]; gas += COMPRAS[i] + SIN_IVA;
    const irpf = H.M.pago130({ ingresos: ing, gastos: gas, simplificada: true, pagosAnteriores: pagos, rendAnterior: REND_ANTERIOR, negativosAnteriores: neg, trimestre: t, anio: ANIO });
    pagos += Math.max(0, irpf.c07);
    neg = irpf.negativo ? -irpf.negativo : 0;
    return { t, iva, irpf, plazo: H.M.plazo('303', t, ANIO) };
  });
}
const totales = (H: Helpers) => {
  const a = anio(H);
  return { a, iva: H.M.c2(a.reduce((s, x) => s + Math.max(0, x.iva.resultado), 0)), irpf: H.M.c2(a.reduce((s, x) => s + x.irpf.resultado, 0)) };
};

function tablaEjemplo(H: Helpers): string {
  const es = H.lang === 'es';
  const { a, iva, irpf } = totales(H);
  const fila = (x: ReturnType<typeof anio>[number], i: number) => [
    es ? `${x.t}T` : `Q${x.t}`,
    H.eur(VENTAS[i]),
    H.eur(x.iva.regimenGeneral),
    x.iva.resultado >= 0 ? H.eur(x.iva.resultado) : (es ? `${H.eur(-x.iva.resultado)} a compensar` : `${H.eur(-x.iva.resultado)} to offset`),
    H.eur(x.irpf.c03),
    x.irpf.c19 >= 0 ? H.eur(x.irpf.resultado) : (es ? `0 € (negativo ${H.eur(-x.irpf.c19)})` : `€0 (negative ${H.eur(-x.irpf.c19)})`),
    H.date(x.plazo.fin),
  ];
  const rows: Array<Array<string>> = [...a.map(fila), [es ? '<strong>Año</strong>' : '<strong>Year</strong>', H.eur(VENTAS.reduce((s, v) => s + v, 0)), '', `<strong>${H.eur(iva)}</strong>`, '', `<strong>${H.eur(irpf)}</strong>`, '']];
  return H.table(
    es ? ['Trimestre', 'Facturado', 'IVA del trimestre (casilla 46)', 'Modelo 303', 'Rendimiento acumulado (casilla 03)', 'Modelo 130', 'Plazo'] : ['Quarter', 'Invoiced', 'Quarter’s VAT (box 46)', 'Modelo 303', 'Cumulative net income (box 03)', 'Modelo 130', 'Deadline'],
    rows,
    es ? `Ejemplo calculado con el motor de esta web para ${ANIO}: estimación directa simplificada, IVA al ${H.pct(H.M.J(ANIO).iva.general, 0)}, sin retenciones ni minoración.` : `Example computed with this site’s engine for ${ANIO}: simplified direct assessment, VAT at ${H.pct(H.M.J(ANIO).iva.general, 0)}, no withholding and no reduction.`,
    ['l', 'r', 'r', 'r', 'r', 'r', 'l'],
  );
}

const ETIQUETA: Record<string, [string, string]> = {
  '303': ['303 · IVA trimestral', '303 · quarterly VAT'],
  '130': ['130 · pago fraccionado IRPF (también el 131)', '130 · income-tax prepayment (131 too)'],
  '111': ['111 · retenciones de trabajadores y profesionales', '111 · withholding on staff and freelancers'],
  '115': ['115 · retenciones del alquiler del local', '115 · withholding on premises rent'],
  '349': ['349 · operaciones intracomunitarias (trimestral)', '349 · intra-EU transactions (quarterly)'],
  '390': ['390 · resumen anual de IVA', '390 · annual VAT summary'],
  '190': ['190 · resumen anual del 111', '190 · annual summary of the 111'],
  '180': ['180 · resumen anual del 115', '180 · annual summary of the 115'],
  '347': ['347 · operaciones con terceros', '347 · transactions with third parties'],
};
function calendario(H: Helpers, ejercicio: number): string {
  const es = H.lang === 'es';
  const lab = (m: string) => ETIQUETA[m][es ? 0 : 1];
  const trim = (['303', '130', '111', '115', '349'] as const).map((m) => [lab(m), ...T.map((t) => H.date(H.M.plazo(m, t, ejercicio).fin))]);
  const anual = (['390', '190', '180', '347'] as const).map((m) => [lab(m), '', '', '', H.date(H.M.plazo(m, 0, ejercicio).fin)]);
  const cap = es
    ? `Ejercicio ${ejercicio}: último día de presentación, ya movido al siguiente día hábil cuando cae en sábado, domingo o festivo nacional.${ejercicio > ANIO ? ` Hasta el 3T, las fechas del calendario ${ejercicio} de la AEAT; las de ${ejercicio + 1} se calculan con la regla.` : ''}`
    : `Tax year ${ejercicio}: last filing day, already moved to the next working day when it falls on a weekend or national holiday.${ejercicio > ANIO ? ` Up to Q3, the dates of the AEAT ${ejercicio} calendar; those falling in ${ejercicio + 1} are computed from the rule.` : ''}`;
  return H.table(es ? ['Modelo', '1T', '2T', '3T', '4T o anual'] : ['Modelo', 'Q1', 'Q2', 'Q3', 'Q4 or annual'], [...trim, ...anual], cap, ['l', 'l', 'l', 'l', 'l']);
}

const es: PageText = {
  slug: '',
  nav: 'Calculadora del trimestre',
  card: 'Los modelos de Hacienda que presenta un autónomo, lo que pagas cada trimestre y todos los plazos de 2026 y 2027.',
  title: 'Autónomo 2026: modelos de Hacienda, cuánto pagas y plazos',
  description: 'Autónomo en 2026: qué modelos presentas (303, 130, 111, 115, 390, 347), cuánto pagas cada trimestre, los plazos de 2026 y 2027 y cambios del RDL 43/2026.',
  h1: 'Autónomo en 2026: tus modelos, lo que pagas y cuándo',
  intro: 'Si eres autónomo, escribe lo que has facturado y tus gastos del trimestre: la calculadora te da el IVA del modelo 303, el pago a cuenta del IRPF del modelo 130 y el último día para presentar los dos.',
  resume: (H) => {
    const w = H.M.J(2026), p4 = H.M.plazo('303', 4, 2026);
    return `Un autónomo en estimación directa presenta cada trimestre dos autoliquidaciones ante la Agencia Tributaria (AEAT): el modelo 303 del IVA, el impuesto sobre el valor añadido, que es el IVA cobrado a tus clientes menos el IVA soportado en tus compras, y el modelo 130 del IRPF, el impuesto sobre la renta, que es un pago a cuenta del ${H.pct(w.irpf130.tipo, 0)} de tu rendimiento neto acumulado desde enero, menos lo ya pagado y las retenciones. Los tres primeros trimestres se presentan hasta el día ${H.num(Number(H.M.plazo('303', 1, 2026).finLegal.slice(8)))} de abril, julio y octubre; el cuarto trimestre de 2026, hasta el ${H.date(p4.fin)}, porque el 30 de enero de 2027 es sábado. Si contratas personal o pagas a profesionales sumas el modelo 111, si alquilas un local el 115, y en enero presentas los resúmenes anuales 390, 190 y 180; en febrero, el 347 si superas ${H.eur(w.m347.umbral, 2)} con un mismo cliente o proveedor. La cuota de autónomo a la Seguridad Social es aparte y es un gasto deducible. El Real Decreto-ley 43/2026 baja el pago del 130 al ${H.pct(H.M.J(2027).irpf130.tipo_reducido!, 0)} en 2027 para quien facturó menos de ${H.eur(H.M.J(2027).irpf130.tipo_reducido_cifra!)}.`;
  },
  faqs: (H) => {
    const w = H.M.J(2026), v = H.M.J(2027);
    return [
      { q: '¿Qué modelos presenta un autónomo cada trimestre?', a: `En estimación directa, el ${H.a('modelo-303', 'modelo 303')} del IVA y el ${H.a('modelo-130', 'modelo 130')} del IRPF. En módulos, el ${H.a('modelo-131', 'modelo 131')} en lugar del 130. Si pagas nóminas o facturas de profesionales con retención, el ${H.a('modelo-111', '111')}; si alquilas un local, el ${H.a('modelo-115', '115')}; si vendes o prestas servicios a empresas de otros países de la Unión Europea, el ${H.a('modelo-349', '349')}. Todos vencen el mismo día del mes, salvo el 111 y el 115 del cuarto trimestre, que acaban antes.` },
      { q: '¿Un autónomo que no ha facturado nada en el trimestre presenta el 303 y el 130?', a: `Sí, mientras sigas de alta en el censo. El 303 se presenta sin actividad o con resultado cero, y el 130 también, aunque salga a cero. No presentarlo, aunque no haya nada que pagar, puede acarrear una sanción por no presentar en plazo. Si has dejado la actividad de verdad, lo correcto es la ${H.a('baja-autonomo', 'baja')} en el censo con el ${H.a('modelo-036', 'modelo 036')} en el plazo de ${H.num(w.censo.baja_meses)} mes.` },
      { q: '¿El autónomo puede dejar de presentar el modelo 130?', a: `Sí, si eres profesional y el año anterior al menos el ${H.pct(w.irpf130.exencion_retencion, 0)} de tus ingresos llevó retención de IRPF en factura (art. 109 del Reglamento del IRPF). Tus clientes ya ingresan por ti esa parte. En 2027, el Real Decreto-ley 43/2026 añade otra dispensa: cifra de negocios inferior a ${H.eur(v.irpf130.exencion_cifra!)} y una última renta con cuota diferencial negativa al menos igual a los pagos fraccionados hechos.` },
      { q: '¿Qué pasa si el modelo 303 del autónomo sale negativo?', a: `En el primer, segundo y tercer trimestre el resultado negativo no se devuelve: queda «a compensar» en la casilla 72 y lo restas en los siguientes 303 durante cuatro años (art. 99 de la Ley del IVA). Solo en el cuarto trimestre puedes elegir pedir la devolución. Si alguna vez compras mucho más de lo que vendes, como en el tercer trimestre del ejemplo de esta página, el saldo pasa al siguiente.` },
      { q: '¿Cuándo vence el cuarto trimestre de 2026 para un autónomo?', a: `El 303, el 130, el 131 y el 349 del cuarto trimestre vencen el ${H.date(H.M.plazo('303', 4, 2026).fin)}, porque el 30 de enero de 2027 cae en sábado. El 111 y el 115 acaban antes, el ${H.date(H.M.plazo('111', 4, 2026).fin)}. El 390, el 190 y el 180 vencen también el ${H.date(H.M.plazo('390', 0, 2026).fin)}, y el 347 el ${H.date(H.M.plazo('347', 0, 2026).fin)}.` },
      { q: '¿La cuota de autónomo se resta en el modelo 130?', a: `Sí. La cuota que pagas al RETA, el régimen de autónomos de la Seguridad Social, es un gasto deducible de tu actividad: la sumas a los gastos del trimestre en el 130 y en la renta. No lleva IVA, así que no entra en el 303. Esta web no calcula la cuota: el importe que pongas en la calculadora es el que te cargue la Seguridad Social.` },
      { q: '¿Qué cambia para el autónomo con el Real Decreto-ley 43/2026?', a: `Para 2026, los gastos de difícil justificación suben al ${H.pct(w.eds.dificil_t4!, 0)} con un tope de ${H.eur(w.eds.dificil_tope_t4!)} y se aplican en el 130 del cuarto trimestre. Para 2027, pago del 130 al ${H.pct(v.irpf130.tipo_reducido!, 0)} con cifra de negocios bajo ${H.eur(v.irpf130.tipo_reducido_cifra!)} y un régimen anual optativo de IVA bajo ${H.eur(v.iva.regimen_anual_limite!)}. La Diputación Permanente del Congreso convalidó el decreto-ley el 22 de diciembre de 2026.` },
    ];
  },
  body: (H) => {
    const w = H.M.J(2026), v = H.M.J(2027);
    const { a, iva, irpf } = totales(H);
    const [t1, t2, t3, t4] = a;
    const rend4 = H.M.c2(VENTAS.reduce((s, x) => s + x, 0) - COMPRAS.reduce((s, x) => s + x, 0) - SIN_IVA * 4);
    const dj5 = H.M.dificilJustificacion(rend4, 3, 2026);
    const n = (H.M.TRIMESTRALES.length * 4 + H.M.ANUALES.length) * 2;
    const p1 = H.M.plazo('303', 1, 2026);
    return `
<h2>Qué hace la calculadora de arriba</h2>
<p>La calculadora junta en una sola pantalla las dos cuentas que haces cada trimestre como autónomo en estimación directa. Primero el IVA del ${H.a('modelo-303', 'modelo 303')}: el IVA que has repercutido en tus facturas menos el IVA que has soportado en las facturas de tus compras y gastos. Después el pago fraccionado del ${H.a('modelo-130', 'modelo 130')}: el ${H.pct(w.irpf130.tipo, 0)} de lo que has ganado desde el 1 de enero, menos los 130 que ya pagaste ese año y las retenciones que te han hecho tus clientes. Al final te da la suma de los dos y el último día para presentarlos.</p>
<p>Pon las cifras sin IVA. En gastos, incluye los que no llevan IVA, como tu cuota de autónomo o el seguro: restan en el 130 pero no en el 303. Si estás en el segundo trimestre o después, responde qué facturaste en los trimestres anteriores (lo mismo, nada o tu cifra), porque el 130 es acumulativo. Si tus clientes son empresas y te retienen el ${H.pct(w.retenciones.profesional, 0)} (o el ${H.pct(w.retenciones.profesional_inicio, 0)} en tus primeros años), elige la retención: verás que muchas veces el 130 sale a cero.</p>

<h2>Por qué estas calculadoras y no una hoja de cálculo</h2>
<p>Detrás de cada número de esta web hay un mismo conjunto de datos, leído en el BOE (Boletín Oficial del Estado) y en la sede de la AEAT: los tipos, los umbrales y las reglas de plazo de cada modelo, para cada trimestre y cada régimen, con su fuente. De ahí salen ${H.num(n)} plazos fechados para los ejercicios 2026 y 2027, ya movidos al siguiente día hábil cuando el último día cae en fin de semana o festivo nacional, como manda el ${H.src('ley39', 'artículo 30 de la Ley 39/2015')}. Cada resultado se expresa en las casillas del formulario oficial (46, 71, 72 y 110 del 303; 01 a 19 del 130), para que copies la cifra en el lugar exacto.</p>
<p>Lo que cambia frente a una hoja hecha a mano es que el dato ya está al día. El ${H.src('rdl43', 'Real Decreto-ley 43/2026')}, publicado en el BOE del 25 de noviembre de 2026, ya está aplicado: el ${H.pct(w.eds.dificil_t4!, 0)} de gastos de difícil justificación en el cuarto trimestre de 2026, el pago del 130 al ${H.pct(v.irpf130.tipo_reducido!, 0)} en 2027 cuando procede y los nuevos umbrales de 2027. Cada página de modelo usa ese mismo motor, cubierto por pruebas automáticas, así que el 303 de esta portada y el de la página del 303 nunca dan cifras distintas. Todo se calcula en tu navegador.</p>

<h2>Los modelos de un autónomo, según tu perfil</h2>
<p>No todos los autónomos presentan lo mismo. Lo que te toca depende de cómo calculas el IRPF, de si tienes empleados o local alquilado y de con quién trabajas. Empieza por tu caso y entra en la página de cada modelo.</p>
<h3>Al empezar y al cambiar algo: el censo</h3>
<p>Antes de emitir tu primera factura te das de alta en el censo de empresarios con el ${H.a('modelo-036', 'modelo 036')}: actividad, régimen de IVA, forma de calcular el IRPF y obligaciones. El ${H.a('modelo-037', 'modelo 037')}, la versión simplificada, ya no existe: lo suprimió la Orden HAC/1526/2024 desde febrero de 2025. Cualquier cambio se comunica en el plazo de ${H.num(w.censo.modificacion_meses)} mes, y el cierre con la ${H.a('baja-autonomo', 'baja de autónomo')}, que en la Seguridad Social tiene ahora un plazo de ${H.num(w.censo.baja_reta_dias)} días naturales. Si trabajas a través de tu propia sociedad, lee la página del ${H.a('autonomo-societario', 'autónomo societario')}.</p>
<h3>Profesional o empresario en estimación directa</h3>
<p>Es el caso más común: diseñadores, programadores, consultores, fontaneros o comercios que no están en módulos. Presentas cada trimestre el ${H.a('modelo-303', '303')} (también lo encontrarás como ${H.a('declaracion-trimestral-iva', 'declaración trimestral de IVA')}) y el ${H.a('modelo-130', '130')}; en enero, el resumen anual ${H.a('modelo-390', '390')}, salvo que estés exonerado; y en primavera la renta, donde se regulariza todo el año (${H.a('irpf-autonomos', 'IRPF de autónomos')}). La estimación directa simplificada es posible si tu cifra de negocios no pasó de ${H.eur(w.eds.limite_cifra)} el año anterior. Para entender qué IVA cobras y cuál te puedes deducir, la guía de ${H.a('iva-autonomos', 'IVA para autónomos')}.</p>
<h3>Autónomo en módulos</h3>
<p>En estimación objetiva no presentas el 130 sino el ${H.a('modelo-131', 'modelo 131')}: un porcentaje del rendimiento anual que resulta de los módulos (${H.pct(w.irpf131.tipo_general, 0)} con dos o más asalariados, ${H.pct(w.irpf131.tipo_un_asalariado, 0)} con un asalariado, ${H.pct(w.irpf131.tipo_sin_asalariado, 0)} sin asalariados). El IVA suele ir por el régimen simplificado, que también se declara en el 303. Si eres comerciante minorista en recargo de equivalencia, no presentas 303 por esas ventas: el recargo lo pagas a tu proveedor en cada factura.</p>
<h3>Si tienes empleados, pagas a profesionales o alquilas un local</h3>
<p>Las retenciones que practicas a otros las ingresas tú. Las de nóminas y facturas de profesionales van en el ${H.a('modelo-111', 'modelo 111')} cada trimestre y se resumen en enero en el ${H.a('modelo-190', '190')}. Las del alquiler de tu local, el ${H.pct(w.retenciones.alquiler, 0)} de la renta sin IVA, van en el ${H.a('modelo-115', 'modelo 115')} y se resumen en el ${H.a('modelo-180', '180')}. No retienes si los alquileres anuales al mismo arrendador no pasan de ${H.eur(w.retenciones.alquiler_exento_hasta)}.</p>
<h3>Si trabajas con otros países de la UE o con importes altos</h3>
<p>Las ventas de bienes y servicios a empresas de otros Estados miembros exigen estar en el ROI, el Registro de Operadores Intracomunitarios, y presentar el ${H.a('modelo-349', 'modelo 349')}: trimestral si esas operaciones no pasan de ${H.eur(w.m349.mensual)} en el trimestre ni en los cuatro anteriores, mensual si las superan. Y si con un mismo cliente o proveedor has superado ${H.eur(w.m347.umbral, 2)} en el año, IVA incluido, lo declaras en febrero (por el ejercicio 2026, hasta el ${H.date(H.M.plazo('347', 0, 2026).fin)}) en el ${H.a('modelo-347', 'modelo 347')}, salvo que esas operaciones ya consten en otro modelo.</p>

<h2>Calendario de plazos del autónomo en 2026 y 2027</h2>
<p>La regla general está en el ${H.src('riva', 'Reglamento del IVA (art. 71)')} y en el ${H.src('rirpf', 'Reglamento del IRPF (arts. 108 a 111)')}: los trimestrales se presentan del 1 al 20 del mes siguiente al trimestre (abril, julio y octubre), y el cuarto trimestre en enero, hasta el 30 para el 303, el 130 y el 349, y hasta el 20 para el 111 y el 115; si ese día cae en fin de semana o festivo, el plazo pasa al siguiente día hábil, y por eso en el calendario ves fechas como el 1 de febrero. Si quieres pagar por domiciliación bancaria, el plazo acaba antes: el ${H.date(p1.domiciliacion!)} en el primer trimestre de 2026, por ejemplo. La del cuarto trimestre la fija cada año la AEAT: para el de 2026, hasta el ${H.date(H.M.plazo('303', 4, 2026).domiciliacion!)} en el 303 y el 130 y hasta el ${H.date(H.M.plazo('111', 4, 2026).domiciliacion!)} en el 111 y el 115, según el ${H.src('aeatCal', 'calendario del contribuyente de 2027')}.</p>
${calendario(H, 2026)}
${calendario(H, 2027)}
<p>Fíjate en enero de 2027: el 30 cae en sábado y el 31 en domingo, así que el 4T, el 390, el 190 y el 180 vencen todos el ${H.date(H.M.plazo('303', 4, 2026).fin)}. Y en 2028, el 347 vence el ${H.date(H.M.plazo('347', 0, 2027).fin)} porque es año bisiesto. Cuando la AEAT publique su calendario de 2027, comprobaremos que coincide con la regla.</p>

<h2>Ejemplo: un año completo de un autónomo</h2>
<p>Lucía es electricista, trabaja en estimación directa simplificada y factura a particulares y comunidades de vecinos al ${H.pct(w.iva.general, 0)} de IVA, sin retención. Cada trimestre tiene ${H.eur(SIN_IVA)} de gastos sin IVA (su cuota de autónomo y un seguro, como hipótesis). En el tercer trimestre compra el material de una obra grande que cobrará después. El año anterior ganó ${H.eur(REND_ANTERIOR)}, así que no tiene minoración en el 130. Este es su año, calculado trimestre a trimestre:</p>
${tablaEjemplo(H)}
<p><strong>Primer trimestre.</strong> Factura ${H.eur(VENTAS[0])}: repercute ${H.eur(t1.iva.devengado)} de IVA y soporta ${H.eur(t1.iva.deducible)}, así que paga ${H.eur(t1.iva.resultado)} en el 303. En el 130, su rendimiento es ${H.eur(t1.irpf.c03)} después de restar también ${H.eur(t1.irpf.dificil)} de gastos de difícil justificación (${H.pct(w.eds.dificil_justificacion, 0)} del rendimiento), y paga el ${H.pct(w.irpf130.tipo, 0)}: ${H.eur(t1.irpf.resultado)}. Lo presenta todo hasta el ${H.date(t1.plazo.fin)}.</p>
<p><strong>Segundo trimestre.</strong> El 303 solo mira el trimestre: ${H.eur(t2.iva.resultado)}. El 130 mira el año entero hasta junio: ${H.pct(w.irpf130.tipo, 0)} de ${H.eur(t2.irpf.c03)} son ${H.eur(t2.irpf.c04)}, menos los ${H.eur(t2.irpf.c05)} ya pagados en el primero (casilla 05): ${H.eur(t2.irpf.resultado)}.</p>
<p><strong>Tercer trimestre.</strong> Las compras le dan más IVA soportado que repercutido: el 303 sale ${H.eur(t3.iva.resultado)}, que no se devuelve sino que queda a compensar. En el 130, el ${H.pct(w.irpf130.tipo, 0)} del acumulado (${H.eur(t3.irpf.c04)}) es menor que lo ya pagado (${H.eur(t3.irpf.c05)}): resultado negativo de ${H.eur(-t3.irpf.c19)}, presenta a cero y guarda ese negativo.</p>
<p><strong>Cuarto trimestre.</strong> En el 303 resta los ${H.eur(t4.iva.compensado)} pendientes (casilla 78) y paga ${H.eur(t4.iva.resultado)}. En el 130 entra ya el Real Decreto-ley 43/2026: sus gastos de difícil justificación del año son ${H.eur(t4.irpf.dificil)} (${H.pct(w.eds.dificil_t4!, 0)}, con tope de ${H.eur(w.eds.dificil_tope_t4!)}) en lugar de ${H.eur(dj5)} con la regla anterior. Además descuenta el negativo del tercero en la casilla 15 (${H.eur(t4.irpf.c15)}) y paga ${H.eur(t4.irpf.resultado)} hasta el ${H.date(t4.plazo.fin)}.</p>
<p>En total, Lucía ingresa ${H.eur(iva)} de IVA, que no es suyo sino de sus clientes, y ${H.eur(irpf)} a cuenta del IRPF. Esos pagos a cuenta no son el impuesto final: en la renta de la primavera siguiente se calcula el IRPF real con la escala progresiva y se resta lo pagado. Como regla práctica, aparta en una cuenta el IVA cobrado y una parte de lo que ganas desde el primer día.</p>

<h2>Lo que cambia en 2027</h2>
<p>El ${H.src('rdl43', 'Real Decreto-ley 43/2026')} entró en vigor el 26 de noviembre de 2026. La ${H.src('convalida43', 'Diputación Permanente del Congreso convalidó el decreto-ley')} el 22 de diciembre de 2026 (art. 86 de la Constitución). Esta web aplica su texto. Sus medidas para 2027:</p>
<ul>
<li><strong>IRPF, modelo 130 al ${H.pct(v.irpf130.tipo_reducido!, 0)}.</strong> Si la cifra de negocios de tu última renta presentada (la de 2025) es inferior a ${H.eur(v.irpf130.tipo_reducido_cifra!)}, el pago fraccionado de 2027 se calcula al ${H.pct(v.irpf130.tipo_reducido!, 0)} en lugar del ${H.pct(v.irpf130.tipo, 0)}. La calculadora lo aplica si eliges el año 2027.</li>
<li><strong>Dispensa de pagos fraccionados.</strong> Con cifra de negocios inferior a ${H.eur(v.irpf130.exencion_cifra!)} y una última renta cuya cuota diferencial fue negativa en un importe al menos igual a los pagos fraccionados hechos, no tendrás que presentar el 130 en 2027.</li>
<li><strong>Régimen anual optativo de IVA.</strong> Si tu volumen de operaciones del año anterior no pasa de ${H.eur(v.iva.regimen_anual_limite!)}, podrás sustituir los cuatro 303 por una declaración anual y tres pagos a cuenta, cada uno igual a la cuarta parte de la cuota del año anterior, que la AEAT cargará en tu cuenta el ${H.date(H.M.plazo('303', 1, 2027).finLegal)}, el ${H.date(H.M.plazo('303', 2, 2027).finLegal)} y el ${H.date(H.M.plazo('303', 3, 2027).finLegal)}. Se opta en marzo de 2027 con el 036. Quedan fuera el régimen simplificado, el criterio de caja y quien liquida por meses.</li>
<li><strong>Módulos.</strong> Los límites de ${H.eur(v.irpf131.limite_rendimientos)} y ${H.eur(v.irpf131.limite_empresarios)} se prorrogan hasta 2027, la reducción general del rendimiento de los módulos de 2026 sube hasta el ${H.pct(w.irpf131.reduccion_general, 0)}, aplicada en el 131 del cuarto trimestre, y para 2027 la Orden HAC/1161/2026 fija una reducción del ${H.pct(v.irpf131.reduccion_general, 0)}.</li>
<li><strong>Verifactu.</strong> La obligación de usar software de facturación verificable se aplaza para alinearla con la factura electrónica entre empresas, previsiblemente hacia octubre de 2028.</li>
</ul>
<p>Los tipos de IVA de 2027 no cambian según lo publicado hasta hoy. Las fechas de la tabla hasta octubre de 2027 coinciden con el ${H.src('aeatCal', 'calendario del contribuyente de 2027')}.</p>

<h2>Errores frecuentes del autónomo con sus modelos</h2>
<ul>
<li><strong>Tratar el IVA cobrado como ingreso.</strong> No lo es: lo ingresas en el 303. Ni entra en el 130 ni en la renta.</li>
<li><strong>Calcular el 130 solo con el trimestre.</strong> Es acumulativo: siempre desde el 1 de enero, restando lo ya pagado.</li>
<li><strong>No presentar porque sale cero.</strong> Si estás de alta, presentas aunque no haya actividad.</li>
<li><strong>Olvidar los anuales.</strong> El 390 y el 347 no salen de la nada: revisa en enero los cuatro 303 y las sumas por cliente y proveedor.</li>
<li><strong>Confundir Hacienda con Seguridad Social.</strong> La cuota de autónomo se paga a la Tesorería General de la Seguridad Social, no a la AEAT. Para Hacienda es un gasto deducible más.</li>
</ul>
<p>Esta web la publica un editor independiente: no es la Agencia Tributaria ni una asesoría, y no sustituye al consejo profesional en tu caso concreto. Las cifras se apoyan en la ${H.src('liva', 'Ley 37/1992 del IVA')}, la ${H.src('lirpf', 'Ley 35/2006 del IRPF')}, sus reglamentos y las ${H.src('aeat303', 'instrucciones del modelo 303')} y del ${H.src('aeat130', 'modelo 130')} de la AEAT.</p>
`;
  },
};

const en: PageText = {
  slug: '',
  nav: 'Quarterly calculator',
  card: 'The tax returns (modelos) a Spanish autónomo files, what you pay each quarter and every deadline for 2026 and 2027.',
  title: 'Autónomo 2026: Spanish tax modelos, what you pay, deadlines',
  description: 'Self-employed (autónomo) in Spain in 2026: which modelos you file (303, 130, 111, 115, 390, 347), what you pay each quarter, 2026-2027 deadlines, RDL 43/2026.',
  h1: 'Autónomo in Spain in 2026: your returns, what you pay and when',
  intro: 'Autónomo in Spain? Enter what you invoiced and spent in the quarter: the calculator gives you the VAT on modelo 303, the income-tax prepayment on modelo 130 and the last day to file both.',
  resume: (H) => {
    const w = H.M.J(2026), p4 = H.M.plazo('303', 4, 2026);
    return `A self-employed person in Spain (autónomo) under direct assessment files two returns with the tax agency (AEAT, Agencia Tributaria) every quarter: modelo 303 for IVA, Spanish VAT, which is the VAT charged to your clients minus the VAT paid on your purchases, and modelo 130 for IRPF, Spanish income tax, which is a prepayment of ${H.pct(w.irpf130.tipo, 0)} of your cumulative net income since January, minus what you already paid and any tax withheld by clients. The first three quarters are due by ${H.date(H.M.plazo('303', 1, 2026).finLegal).replace(/ \d{4}$/, '')} and the same day of July and October; the fourth quarter of 2026 is due by ${H.date(p4.fin)}, because 30 January 2027 is a Saturday. Hire staff or pay freelancers and you add modelo 111; rent premises and you add the 115; in January come the annual summaries 390, 190 and 180, and in February the 347 if you passed ${H.eur(w.m347.umbral, 2)} with one client or supplier. Your Social Security fee is separate and is a deductible expense. Royal Decree-law 43/2026 cuts the 130 rate to ${H.pct(H.M.J(2027).irpf130.tipo_reducido!, 0)} in 2027 for those who invoiced under ${H.eur(H.M.J(2027).irpf130.tipo_reducido_cifra!)}, pending approval by Parliament.`;
  },
  faqs: (H) => {
    const w = H.M.J(2026), v = H.M.J(2027);
    return [
      { q: 'Which modelos does an autónomo file every quarter?', a: `Under direct assessment, ${H.a('modelo-303', 'modelo 303')} for VAT and ${H.a('modelo-130', 'modelo 130')} for income tax. Under the module system (módulos), ${H.a('modelo-131', 'modelo 131')} instead of the 130. If you pay salaries or freelancer invoices with withholding, the ${H.a('modelo-111', '111')}; if you rent premises, the ${H.a('modelo-115', '115')}; if you sell to businesses elsewhere in the European Union, the ${H.a('modelo-349', '349')}. All fall on the same day, except the fourth-quarter 111 and 115, which close earlier.` },
      { q: 'Does an autónomo with no invoices in the quarter still file the 303 and the 130?', a: `Yes, as long as you remain registered. The 303 is filed as "no activity" or with a zero result, and the 130 too, even at zero. Not filing, even with nothing to pay, can lead to a penalty for late filing. If you have genuinely stopped working, the right step is to ${H.a('baja-autonomo', 'deregister')} using ${H.a('modelo-036', 'modelo 036')} within ${H.num(w.censo.baja_meses)} month.` },
      { q: 'Can an autónomo stop filing modelo 130?', a: `Yes, if you are a professional and in the previous year at least ${H.pct(w.irpf130.exencion_retencion, 0)} of your income had income tax withheld on the invoice (art. 109 of the Income Tax Regulation). Your clients already pay that part for you. For 2027, Royal Decree-law 43/2026 adds another exemption: turnover below ${H.eur(v.irpf130.exencion_cifra!)} and a last income-tax return whose final balance was negative by at least the prepayments made.` },
      { q: 'What happens when an autónomo’s modelo 303 comes out negative?', a: `In the first three quarters a negative result is not refunded: it stays "to offset" (a compensar, box 72) and you deduct it in later 303s for up to four years (art. 99 of the VAT Act). Only in the fourth quarter can you choose to ask for a refund. If you ever buy far more than you sell, as in the third quarter of this page’s example, the balance rolls forward.` },
      { q: 'When is the fourth quarter of 2026 due for an autónomo?', a: `The fourth-quarter 303, 130, 131 and 349 are due by ${H.date(H.M.plazo('303', 4, 2026).fin)}, because 30 January 2027 is a Saturday. The 111 and 115 close earlier, on ${H.date(H.M.plazo('111', 4, 2026).fin)}. The 390, 190 and 180 are also due on ${H.date(H.M.plazo('390', 0, 2026).fin)}, and the 347 on ${H.date(H.M.plazo('347', 0, 2026).fin)}.` },
      { q: 'Is the autónomo Social Security fee deducted on modelo 130?', a: `Yes. The fee you pay to RETA, the Social Security scheme for the self-employed, is a deductible business expense: add it to the quarter’s expenses on the 130 and in your annual return. It carries no VAT, so it stays out of the 303. This site does not calculate the fee itself: enter the amount Social Security actually charges you.` },
      { q: 'What does Royal Decree-law 43/2026 change for an autónomo?', a: `For 2026, the flat allowance for hard-to-prove expenses rises to ${H.pct(w.eds.dificil_t4!, 0)} with a cap of ${H.eur(w.eds.dificil_tope_t4!)}, applied on the fourth-quarter 130. For 2027: a 130 rate of ${H.pct(v.irpf130.tipo_reducido!, 0)} with turnover under ${H.eur(v.irpf130.tipo_reducido_cifra!)}, and an optional annual VAT scheme under ${H.eur(v.iva.regimen_anual_limite!)}. The Standing Committee of Congress (Diputación Permanente) ratified the decree-law on 22 December 2026.` },
    ];
  },
  body: (H) => {
    const w = H.M.J(2026), v = H.M.J(2027);
    const { a, iva, irpf } = totales(H);
    const [t1, t2, t3, t4] = a;
    const rend4 = H.M.c2(VENTAS.reduce((s, x) => s + x, 0) - COMPRAS.reduce((s, x) => s + x, 0) - SIN_IVA * 4);
    const dj5 = H.M.dificilJustificacion(rend4, 3, 2026);
    const n = (H.M.TRIMESTRALES.length * 4 + H.M.ANUALES.length) * 2;
    const p1 = H.M.plazo('303', 1, 2026);
    return `
<h2>What the calculator above does</h2>
<p>The calculator puts on one screen the two sums you do every quarter as an autónomo under direct assessment (estimación directa). First the VAT on ${H.a('modelo-303', 'modelo 303')}: the VAT you charged on your invoices minus the VAT you paid on your purchase and expense invoices. Then the prepayment on ${H.a('modelo-130', 'modelo 130')}: ${H.pct(w.irpf130.tipo, 0)} of what you have earned since 1 January, minus the 130s you already paid that year and any tax your clients withheld. It ends with the total of the two and the last day to file them.</p>
<p>Enter amounts excluding VAT. Under expenses, include those that carry no VAT, such as your Social Security fee or insurance: they reduce the 130 but not the 303. From the second quarter on, enter in the fields that appear what you invoiced and spent in earlier quarters, because the 130 is cumulative. If your clients are businesses that withhold ${H.pct(w.retenciones.profesional, 0)} (or ${H.pct(w.retenciones.profesional_inicio, 0)} in your first years), pick the withholding: you will often see the 130 come out at zero.</p>

<h2>Why these calculators rather than a spreadsheet</h2>
<p>Every number on this site comes from one data set, read in the BOE (Spain’s Official Gazette) and on the AEAT website: the rates, thresholds and deadline rules of each modelo, for each quarter and each regime, each with its source. From it come ${H.num(n)} dated deadlines for tax years 2026 and 2027, already moved to the next working day when the last day falls on a weekend or national holiday, as ${H.src('ley39', 'article 30 of Act 39/2015')} requires. Every result is expressed in the boxes (casillas) of the official form (46, 71, 72 and 110 on the 303; 01 to 19 on the 130), so you can copy each figure into the right place.</p>
<p>What a home-made spreadsheet lacks is that the data is already current. ${H.src('rdl43', 'Royal Decree-law 43/2026')}, published in the BOE on 25 November 2026, is already applied: the ${H.pct(w.eds.dificil_t4!, 0)} allowance for hard-to-prove expenses in the fourth quarter of 2026, the ${H.pct(v.irpf130.tipo_reducido!, 0)} rate on the 130 in 2027 where it applies, and the new 2027 thresholds. Every modelo page runs the same engine, covered by automated tests, so the 303 on this home page and on the 303 page never disagree. Everything is computed in your browser.</p>

<h2>The modelos of an autónomo, by profile</h2>
<p>Not every autónomo files the same returns. Yours depend on how your income tax is assessed, whether you employ staff or rent premises, and who your clients are. Start with your case and follow the link to each modelo.</p>
<h3>Starting out and changing details: the tax register</h3>
<p>Before your first invoice you register with the AEAT’s business register (censo) on ${H.a('modelo-036', 'modelo 036')}: activity, VAT regime, income-tax method and obligations. ${H.a('modelo-037', 'Modelo 037')}, the simplified version you may still read about, no longer exists: Order HAC/1526/2024 abolished it from February 2025. Any change must be reported within ${H.num(w.censo.modificacion_meses)} month, and closing down goes through ${H.a('baja-autonomo', 'deregistration (baja)')}, which at Social Security now has a ${H.num(w.censo.baja_reta_dias)}-calendar-day deadline. If you work through your own company, see the page on the ${H.a('autonomo-societario', 'company-director autónomo (autónomo societario)')}.</p>
<h3>Freelancer or business owner under direct assessment</h3>
<p>This is the most common case: designers, developers, consultants, plumbers or shops not on the module system. Each quarter you file the ${H.a('modelo-303', '303')} (also called the ${H.a('declaracion-trimestral-iva', 'quarterly VAT return')}) and the ${H.a('modelo-130', '130')}; in January, the annual ${H.a('modelo-390', '390')} summary unless you are exempt; and in spring your annual income-tax return, which settles the whole year (${H.a('irpf-autonomos', 'income tax for autónomos')}). Simplified direct assessment (estimación directa simplificada) is open to you if your turnover did not exceed ${H.eur(w.eds.limite_cifra)} the year before. To understand which VAT you charge and which you can reclaim, read ${H.a('iva-autonomos', 'VAT for autónomos')}.</p>
<h3>Autónomo on the module system</h3>
<p>Under objective assessment (estimación objetiva, or módulos) you file ${H.a('modelo-131', 'modelo 131')} instead of the 130: a percentage of the annual income set by the modules (${H.pct(w.irpf131.tipo_general, 0)} with two or more employees, ${H.pct(w.irpf131.tipo_un_asalariado, 0)} with one employee, ${H.pct(w.irpf131.tipo_sin_asalariado, 0)} with none). VAT usually follows the simplified VAT regime, also declared on the 303. If you are a retailer under the equivalence surcharge (recargo de equivalencia), you file no 303 for those sales: you pay the surcharge to your supplier on each invoice.</p>
<h3>If you employ staff, pay freelancers or rent premises</h3>
<p>Tax you withhold from others is paid in by you. Withholding on salaries and freelancer invoices goes on ${H.a('modelo-111', 'modelo 111')} each quarter and is summarised in January on the ${H.a('modelo-190', '190')}. Withholding on the rent of your premises, ${H.pct(w.retenciones.alquiler, 0)} of the rent excluding VAT, goes on ${H.a('modelo-115', 'modelo 115')} and is summarised on the ${H.a('modelo-180', '180')}. There is no withholding if annual rent paid to the same landlord does not exceed ${H.eur(w.retenciones.alquiler_exento_hasta)}.</p>
<h3>If you trade with other EU countries or with large amounts</h3>
<p>Supplying goods and services to businesses in other member states requires registration in the ROI, Spain’s register of intra-EU operators, and filing ${H.a('modelo-349', 'modelo 349')}: quarterly if those transactions stay within ${H.eur(w.m349.mensual)} in the quarter and in each of the four previous ones, monthly if they exceed it. And if you passed ${H.eur(w.m347.umbral, 2)} in the year with one client or supplier, VAT included, you declare it in February on ${H.a('modelo-347', 'modelo 347')}, unless those transactions already appear on another return.</p>

<h2>Autónomo deadline calendar for 2026 and 2027</h2>
<p>The general rule is in the ${H.src('riva', 'VAT Regulation (art. 71)')} and the ${H.src('rirpf', 'Income Tax Regulation (arts. 108 to 111)')}: quarterly returns are filed from the 1st to the 20th of the month after the quarter (April, July and October), and the fourth quarter in January, by the 30th for the 303, 130 and 349 and by the 20th for the 111 and 115. If you pay by direct debit (domiciliación), the deadline is earlier: ${H.date(p1.domiciliacion!)} for the first quarter of 2026, for example. The AEAT sets the fourth-quarter date each year: for Q4 2026, ${H.date(H.M.plazo('303', 4, 2026).domiciliacion!)} for the 303 and 130 and ${H.date(H.M.plazo('111', 4, 2026).domiciliacion!)} for the 111 and 115, according to the ${H.src('aeatCal', '2027 taxpayer calendar')}.</p>
${calendario(H, 2026)}
${calendario(H, 2027)}
<p>Look at January 2027: the 30th is a Saturday and the 31st a Sunday, so the fourth quarter, the 390, the 190 and the 180 are all due on ${H.date(H.M.plazo('303', 4, 2026).fin)}. And in 2028 the 347 is due on ${H.date(H.M.plazo('347', 0, 2027).fin)} because it is a leap year. The 2027 dates match the ${H.src('aeatCal', '2027 taxpayer calendar')} of the AEAT.</p>

<h2>Example: one autónomo’s full year</h2>
<p>Lucía is an electrician under simplified direct assessment, invoicing households and residents’ associations at ${H.pct(w.iva.general, 0)} VAT with no withholding. Each quarter she has ${H.eur(SIN_IVA)} of expenses without VAT (her Social Security fee and an insurance policy, as an assumption). In the third quarter she buys the materials for a large job she will be paid for later. Last year she earned ${H.eur(REND_ANTERIOR)}, so she gets no reduction (minoración) on the 130. Here is her year, quarter by quarter:</p>
${tablaEjemplo(H)}
<p><strong>First quarter.</strong> She invoices ${H.eur(VENTAS[0])}: she charges ${H.eur(t1.iva.devengado)} of VAT and pays ${H.eur(t1.iva.deducible)} on purchases, so the 303 is ${H.eur(t1.iva.resultado)}. On the 130, her net income is ${H.eur(t1.irpf.c03)} after also deducting ${H.eur(t1.irpf.dificil)} for hard-to-prove expenses (${H.pct(w.eds.dificil_justificacion, 0)} of net income), and she pays ${H.pct(w.irpf130.tipo, 0)}: ${H.eur(t1.irpf.resultado)}. Both are due by ${H.date(t1.plazo.fin)}.</p>
<p><strong>Second quarter.</strong> The 303 looks at the quarter only: ${H.eur(t2.iva.resultado)}. The 130 looks at the whole year to June: ${H.pct(w.irpf130.tipo, 0)} of ${H.eur(t2.irpf.c03)} is ${H.eur(t2.irpf.c04)}, minus the ${H.eur(t2.irpf.c05)} already paid in the first quarter (box 05): ${H.eur(t2.irpf.resultado)}.</p>
<p><strong>Third quarter.</strong> Her purchases bring more input VAT than output VAT: the 303 is ${H.eur(t3.iva.resultado)}, which is not refunded but carried forward. On the 130, ${H.pct(w.irpf130.tipo, 0)} of the cumulative figure (${H.eur(t3.irpf.c04)}) is less than what she already paid (${H.eur(t3.irpf.c05)}): a negative result of ${H.eur(-t3.irpf.c19)}, so she files at zero and keeps that negative amount.</p>
<p><strong>Fourth quarter.</strong> On the 303 she deducts the ${H.eur(t4.iva.compensado)} carried forward (box 78) and pays ${H.eur(t4.iva.resultado)}. On the 130, Royal Decree-law 43/2026 kicks in: her hard-to-prove expenses for the year are ${H.eur(t4.irpf.dificil)} (${H.pct(w.eds.dificil_t4!, 0)}, capped at ${H.eur(w.eds.dificil_tope_t4!)}) instead of ${H.eur(dj5)} under the old rule. She also deducts the third-quarter negative in box 15 (${H.eur(t4.irpf.c15)}) and pays ${H.eur(t4.irpf.resultado)} by ${H.date(t4.plazo.fin)}.</p>
<p>In total, Lucía pays in ${H.eur(iva)} of VAT, which was never hers but her clients’, and ${H.eur(irpf)} on account of income tax. Those prepayments are not the final tax: the following spring her annual return computes the real income tax on the progressive scale and deducts what she paid. A practical rule: from day one, set aside the VAT you collect and part of what you earn in a separate account.</p>

<h2>What changes in 2027</h2>
<p>${H.src('rdl43', 'Royal Decree-law 43/2026')} came into force on 26 November 2026. The Standing Committee of Congress (Diputación Permanente) ${H.src('convalida43', 'ratified the decree-law')} on 22 December 2026 (art. 86 of the Constitution). This site applies its text. Its measures for 2027:</p>
<ul>
<li><strong>Income tax, modelo 130 at ${H.pct(v.irpf130.tipo_reducido!, 0)}.</strong> If the turnover in your last filed return (2025) is below ${H.eur(v.irpf130.tipo_reducido_cifra!)}, the 2027 prepayment is computed at ${H.pct(v.irpf130.tipo_reducido!, 0)} instead of ${H.pct(v.irpf130.tipo, 0)}. The calculator applies it when you choose 2027.</li>
<li><strong>Exemption from prepayments.</strong> With turnover below ${H.eur(v.irpf130.exencion_cifra!)} and a last annual return whose final balance was negative by at least the prepayments made, you will not file the 130 in 2027.</li>
<li><strong>Optional annual VAT scheme.</strong> If your previous year’s volume of transactions does not exceed ${H.eur(v.iva.regimen_anual_limite!)}, you can replace the four 303s with one annual return and three payments on account, each a quarter of the previous year’s VAT, debited by the AEAT on ${H.date(H.M.plazo('303', 1, 2027).finLegal)}, ${H.date(H.M.plazo('303', 2, 2027).finLegal)} and ${H.date(H.M.plazo('303', 3, 2027).finLegal)}. You opt in during March 2027 on the 036. The simplified VAT regime, cash accounting (criterio de caja) and monthly filers are excluded.</li>
<li><strong>Module system.</strong> The ${H.eur(v.irpf131.limite_rendimientos)} and ${H.eur(v.irpf131.limite_empresarios)} limits are extended to 2027, the general reduction of 2026 module income rises to ${H.pct(w.irpf131.reduccion_general, 0)}, applied on the fourth-quarter 131, and for 2027 Order HAC/1161/2026 sets a reduction of ${H.pct(v.irpf131.reduccion_general, 0)}.</li>
<li><strong>Verifactu.</strong> The duty to use verifiable invoicing software is postponed to align it with business-to-business e-invoicing, expected around October 2028.</li>
</ul>
<p>No change to VAT rates for 2027 has been published so far. The dates in the table up to October 2027 match the ${H.src('aeatCal', '2027 taxpayer calendar')}.</p>

<h2>Common mistakes with an autónomo’s returns</h2>
<ul>
<li><strong>Treating VAT collected as income.</strong> It is not: you pay it in on the 303. It goes neither into the 130 nor into your annual return.</li>
<li><strong>Working out the 130 from the quarter alone.</strong> It is cumulative: always from 1 January, minus what you already paid.</li>
<li><strong>Not filing because the result is zero.</strong> While registered, you file even with no activity.</li>
<li><strong>Forgetting the annual returns.</strong> The 390 and the 347 do not fill themselves: in January, review your four 303s and the totals per client and supplier.</li>
<li><strong>Mixing up the tax agency and Social Security.</strong> The autónomo fee is paid to the Social Security Treasury, not to the AEAT. For tax purposes it is simply a deductible expense.</li>
</ul>
<p>This site is run by an independent publisher: it is not the tax agency or an advisory firm and does not replace professional advice on your own situation. The figures rest on the ${H.src('liva', 'VAT Act 37/1992')}, the ${H.src('lirpf', 'Income Tax Act 35/2006')}, their regulations and the AEAT’s ${H.src('aeat303', 'modelo 303 instructions')} and ${H.src('aeat130', 'modelo 130 instructions')}.</p>
`;
  },
};

export const HOME: { es: PageText; en: PageText; sources: SourceKey[] } = {
  es,
  en,
  sources: ['rdl43', 'convalida43', 'liva', 'riva', 'lirpf', 'rirpf', 'ley39', 'rgat', 'aeatCal', 'aeat303', 'aeat130'],
};
