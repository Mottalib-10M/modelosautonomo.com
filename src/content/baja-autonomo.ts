import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

// Ejemplo (hipótesis, no fecha legal): un electricista que cierra a mediados del cuarto trimestre.
const CESE = '2026-10-16'; // último día de actividad

function fechas(H: Helpers) {
  const c = H.M.J(2026).censo;
  const t = Math.ceil(Number(CESE.slice(5, 7)) / 3) as 1 | 2 | 3 | 4;
  return {
    t, c,
    reta: H.M.plazoDesde(CESE, c.baja_reta_dias, 'dias'),
    censo: H.M.plazoDesde(CESE, c.baja_meses, 'meses'),
    m303: H.M.plazo('303', t, 2026).fin,
    m130: H.M.plazo('130', t, 2026).fin,
    m111: H.M.plazo('111', t, 2026).fin,
    m390: H.M.plazo('390', 0, 2026).fin,
    m190: H.M.plazo('190', 0, 2026).fin,
    m347: H.M.plazo('347', 0, 2026).fin,
  };
}

export default defineGuide({
  id: 'baja-autonomo',
  group: 'censo',
  order: 40,
  mini: 'baja',
  related: ['modelo-036', 'modelo-037', 'modelo-303', 'home'],
  sources: ['rd84', 'rgat', 'liva', 'lirpf', 'aeatCal'],
  es: {
    slug: 'baja-autonomo',
    nav: 'Baja de autónomo',
    card: 'Cerrar tu actividad sin dejar cabos sueltos: Seguridad Social, Hacienda y últimos modelos.',
    title: 'Baja de autónomo 2026: plazos, últimos modelos y la renta',
    description: 'Baja de autónomo en 2026: baja en el RETA en 6 días naturales, modelo 036 en un mes, últimos 303, 130, 111 y 115, resúmenes anuales, facturas y renta.',
    h1: 'Darse de baja como autónomo: el cierre paso a paso',
    intro: 'Si cierras tu actividad o te jubilas, son dos bajas distintas, una en la Seguridad Social y otra en Hacienda, con plazos diferentes. Después quedan los últimos modelos trimestrales, los resúmenes anuales y la renta. Esta guía los ordena con fechas reales.',
    resume: (H) => {
      const f = fechas(H);
      return `<p>Darse de baja como autónomo exige dos trámites separados. El primero es la baja en el RETA, el régimen de autónomos de la Seguridad Social: desde el Real Decreto 643/2026 tienes ${H.num(f.c.baja_reta_dias)} días naturales desde el cese para pedirla, en Import@ss o con el formulario TA.0521. Si la pides en plazo, surte efectos el día del cese, con un máximo de tres bajas al año con ese efecto. El segundo es la baja censal en Hacienda con el modelo 036, en el plazo de ${H.num(f.c.baja_meses)} mes. Si cierras el ${H.date(CESE)}, la baja en el RETA vence el ${H.date(f.reta)} y la del 036 el ${H.date(f.censo)}. Después presentas los modelos del trimestre del cierre: el 303 de IVA y el 130 de IRPF hasta el ${H.date(f.m303)}, y el 111 y el 115 si retenías, hasta el ${H.date(f.m111)}. En enero y febrero del año siguiente presentas los resúmenes anuales (390, 190, 180, 347) si te corresponden, y en primavera la renta, obligatoria porque estuviste de alta en el RETA durante el año. Las facturas de trabajos anteriores al cierre se emiten y se declaran igual.</p>`;
    },
    body: (H) => {
      const f = fechas(H);
      return `<h2>El calendario de un cierre, con un ejemplo</h2>
<p>Un electricista en estimación directa, con un aprendiz contratado y un local alquilado, decide cerrar. Su último día de actividad es el ${H.date(CESE)}, en el ${f.t}T. Estas son sus fechas límite:</p>
${H.table(['Paso', 'Trámite', 'Fecha límite'], [
  ['1', 'Baja en el RETA (Seguridad Social)', H.date(f.reta)],
  ['2', 'Baja censal, modelo 036 (Hacienda)', H.date(f.censo)],
  ['3', `Modelo 111 y modelo 115 del ${f.t}T`, H.date(f.m111)],
  ['4', `${H.a('modelo-303', 'Modelo 303')} y modelo 130 del ${f.t}T`, H.date(f.m303)],
  ['5', 'Resúmenes anuales 390, 190 y 180', H.date(f.m390)],
  ['6', 'Modelo 347, si hay operaciones que declarar', H.date(f.m347)],
  ['7', 'Declaración de la renta', 'Campaña de primavera del año siguiente'],
], 'Cierre el ' + H.date(CESE) + ' (plazos con la regla del art. 30.5 de la Ley 39/2015)', ['l', 'l', 'r'])}
<p>Las fechas de presentación de 2027 siguen esa misma regla y coinciden con el ${H.src('aeatCal', 'calendario del contribuyente de 2027')}. La calculadora de arriba hace lo mismo con tu fecha de cese.</p>
<h2>Paso 1: la baja en la Seguridad Social, en ${H.num(f.c.baja_reta_dias)} días naturales</h2>
<p>La baja en el RETA se pide en el portal Import@ss de la Tesorería General de la Seguridad Social, o con el formulario TA.0521 presentado por registro. El Real Decreto 643/2026 amplió el plazo a ${H.num(f.c.baja_reta_dias)} días naturales desde el cese, con efectos desde el 1 de agosto de 2026 (art. 32.3 del ${H.src('rd84', 'Real Decreto 84/1996')}).</p>
<p>Si la pides en plazo, la baja produce efectos el mismo día del cese, y pagas la cuota solo por los días trabajados de ese mes. Esta regla vale para hasta tres bajas al año; a partir de la cuarta, los efectos se rigen por las reglas generales. Si la pides tarde, la obligación de cotizar puede seguir hasta el día en que la comunicas, salvo que demuestres que cesaste antes. Por eso este es el primer paso, aunque el de Hacienda tenga más margen.</p>
<p>Si tienes trabajadores, antes de cerrar tienes que darles de baja en el régimen general, con su propio plazo, y liquidar sus nóminas y finiquitos. Sus retenciones irán en el último 111.</p>
<h2>Paso 2: la baja en Hacienda con el modelo 036</h2>
<p>La baja censal se presenta con el ${H.a('modelo-036', 'modelo 036')}, en el plazo de ${H.num(f.c.baja_meses)} mes desde el cese (art. 11 del ${H.src('rgat', 'Reglamento de gestión tributaria')}). En ella indicas la fecha de cese y das de baja todas tus obligaciones: IVA, pagos fraccionados, retenciones. Si buscas el modelo 037 para hacerlo, ya no existe: lo explicamos en ${H.a('modelo-037', 'modelo 037')}.</p>
<p>Si solo dejas una de varias actividades, no es una baja sino una modificación del 036: sigues de alta con las demás.</p>
<h2>Paso 3: los últimos modelos trimestrales</h2>
<p>La baja no te libra del trimestre en que cierras. Presentas, con normalidad, los modelos de ese trimestre con los datos hasta el cese:</p>
<ul>
<li><strong>Modelo 303 de IVA.</strong> Incluye las facturas emitidas y recibidas hasta el cese. Si te quedan cuotas a compensar de trimestres anteriores, ten en cuenta que, por regla general, la devolución solo se pide en la autoliquidación del último periodo del año (art. 115 de la ${H.src('liva', 'Ley del IVA')}). Revisa en las instrucciones del 303 cómo tratar ese saldo antes de dar de baja la obligación.</li>
<li><strong>Modelo 130 de IRPF.</strong> Con ingresos y gastos acumulados desde el 1 de enero hasta el cese. Si sale negativo, lo recuperas en la renta.</li>
<li><strong>Modelos 111 y 115.</strong> Si tenías trabajadores, pagabas a profesionales o alquilabas un local. Fíjate en que, en el cuarto trimestre, su plazo termina antes que el del 303 y el 130.</li>
</ul>
<p>Si el cierre cae al principio de un trimestre, ese trimestre aún tiene modelos: los del periodo entre su inicio y el cese.</p>
<h2>Paso 4: los resúmenes anuales de enero y febrero</h2>
<p>Aunque cierres en octubre, el año fiscal sigue entero. En enero presentas el resumen anual de IVA (390), salvo que estés exonerado, y los resúmenes de retenciones (190 de trabajadores y profesionales, 180 del alquiler) si presentaste los 111 y 115. En febrero, el 347 si tuviste operaciones con un mismo cliente o proveedor por encima del umbral. Los plazos los encuentras en el ${H.src('aeatCal', 'calendario del contribuyente')}.</p>
<h2>Facturas pendientes y bienes de la actividad</h2>
<p>Los trabajos hechos antes del cese se facturan aunque la factura salga después: el IVA se devenga cuando se realiza la operación y se declara en el periodo correspondiente, y en el IRPF el ingreso se imputa al año en que se devenga, aunque lo cobres después. Si un cliente te paga meses más tarde, ese cobro no reabre la actividad.</p>
<p>Si te quedas con bienes de la actividad para uso personal, como herramientas o una furgoneta cuyo IVA dedujiste, su paso a tu patrimonio personal puede ser un autoconsumo sujeto a IVA (art. 9 de la Ley del IVA) que tienes que repercutir en el último 303. Guarda tus libros y facturas al menos hasta que prescriba el derecho de la AEAT a revisarlos.</p>
<h2>Paso 5: la renta del año del cierre</h2>
<p>Al año siguiente presentas la declaración de la renta. Es obligatoria: el art. 96 de la ${H.src('lirpf', 'Ley del IRPF')} obliga a declarar a quien haya estado de alta en el RETA en algún momento del año. En ella incluyes el rendimiento de la actividad hasta el cese y restas los pagos fraccionados y las retenciones. Si después del cierre trabajaste por cuenta ajena, sumas también ese sueldo. La guía de ${H.a('irpf-autonomos', 'IRPF de autónomos')} explica cómo se calcula.</p>
<h2>La prestación por cese de actividad</h2>
<p>Si cierras por motivos económicos, técnicos, productivos u organizativos, por fuerza mayor u otras causas legales, puedes tener derecho a la prestación por cese de actividad, el «paro» de los autónomos. Depende de haber cotizado por esa contingencia el tiempo mínimo, de acreditar la causa y de estar al corriente de pago. Se pide a la mutua colaboradora con la que cotizas, en un plazo limitado desde el cese. Las condiciones y cuantías las publica la Seguridad Social; esta web no las calcula.</p>`;
    },
    faqs: (H) => {
      const f = fechas(H);
      return [
        { q: '¿La baja de autónomo en la Seguridad Social y en Hacienda es el mismo trámite?', a: `No. Son dos trámites separados con plazos distintos: la baja en el RETA se pide en Import@ss en ${H.num(f.c.baja_reta_dias)} días naturales desde el cese, y la baja censal se presenta con el modelo 036 en ${H.num(f.c.baja_meses)} mes. Ninguno de los dos organismos tramita el del otro, aunque compartan datos.` },
        { q: '¿Qué pasa si pido la baja de autónomo fuera de plazo?', a: `En la Seguridad Social, la baja comunicada después de los ${H.num(f.c.baja_reta_dias)} días puede no tener efectos desde el día del cese, y seguirías obligado a cotizar hasta que la comunicas, salvo prueba de que cesaste antes. En Hacienda, presentar tarde el 036 de baja es una infracción censal, menor si lo presentas antes de que te lo requieran.` },
        { q: '¿Después de la baja de autónomo tengo que presentar algo más?', a: 'Sí. Los modelos del trimestre en que cierras, con los datos hasta el cese; los resúmenes anuales de enero y, en su caso, el 347 de febrero; y la declaración de la renta del año siguiente, que es obligatoria porque estuviste de alta en el RETA durante el año.' },
        { q: '¿Puedo facturar después de la baja de autónomo?', a: 'Puedes emitir facturas por trabajos que hiciste antes del cese, y declararlas en el periodo en que se devengaron. Lo que no puedes es hacer trabajos nuevos sin estar de alta. Si vuelves a trabajar por tu cuenta, tienes que presentar un nuevo alta en Hacienda y en la Seguridad Social antes de empezar.' },
        { q: '¿La baja de autónomo me da derecho a paro?', a: 'Solo si cumples los requisitos de la prestación por cese de actividad: haber cotizado por esa contingencia el tiempo mínimo, cerrar por una causa legal acreditada y estar al corriente de pago. Se solicita a tu mutua colaboradora en plazo. No es automática y no depende de la baja en Hacienda.' },
        { q: '¿Cuántas veces al año puedo darme de baja de autónomo con efectos del día del cese?', a: 'Hasta tres veces en el mismo año natural, siempre que pidas cada baja en plazo. Es la regla que permite a quien trabaja por temporadas cotizar solo los días de actividad. A partir de la cuarta baja del año, los efectos se rigen por las reglas generales del reglamento de altas y bajas.' },
      ];
    },
  },
  en: {
    slug: 'closing-as-autonomo-spain',
    nav: 'Closing as an autónomo',
    card: 'Close your business with nothing left hanging: social security, tax agency and final forms.',
    title: 'Closing as an autónomo 2026: deadlines, final forms, return',
    description: 'Closing as an autónomo in 2026: RETA closing within 6 calendar days, modelo 036 within a month, final 303, 130, 111, 115, annual summaries, late invoices.',
    h1: 'Closing as an autónomo: step by step',
    intro: 'Closing your business or retiring as an autónomo (self-employed) means two separate closings, one with social security and one with the tax agency, each with its own deadline. After that come the last quarterly forms, the annual summaries and the income tax return. This guide puts them in order with real dates.',
    resume: (H) => {
      const f = fechas(H);
      return `<p>Closing as an autónomo takes two separate steps. The first is leaving RETA, the self-employed social security scheme: since Royal Decree 643/2026 you have ${H.num(f.c.baja_reta_dias)} calendar days from your last day to request it, on Import@ss or with form TA.0521. Requested on time, it takes effect on the day you stop, for up to three closings a year. The second is the census closing with the tax agency on modelo 036, within ${H.num(f.c.baja_meses)} month. If you stop on ${H.date(CESE)}, the RETA closing is due by ${H.date(f.reta)} and the 036 by ${H.date(f.censo)}. You then file the forms for the quarter you closed in: modelo 303 for VAT (IVA) and modelo 130 for income tax (IRPF) by ${H.date(f.m303)}, and modelos 111 and 115 if you withheld tax, by ${H.date(f.m111)}. In January and February of the following year you file the annual summaries (390, 190, 180, 347) that apply to you, and in spring the income tax return, which is mandatory because you were registered with RETA during the year. Invoices for work done before closing are still issued and declared.</p>`;
    },
    body: (H) => {
      const f = fechas(H);
      return `<h2>The calendar of a closure, with an example</h2>
<p>An electrician on direct assessment, with one apprentice and rented premises, decides to close. His last working day is ${H.date(CESE)}, in Q${f.t}. These are his deadlines:</p>
${H.table(['Step', 'What', 'Deadline'], [
  ['1', 'RETA closing (social security)', H.date(f.reta)],
  ['2', 'Census closing, modelo 036 (tax agency)', H.date(f.censo)],
  ['3', `Modelo 111 and modelo 115 for Q${f.t}`, H.date(f.m111)],
  ['4', `${H.a('modelo-303', 'Modelo 303')} and modelo 130 for Q${f.t}`, H.date(f.m303)],
  ['5', 'Annual summaries 390, 190 and 180', H.date(f.m390)],
  ['6', 'Modelo 347, if there is anything to report', H.date(f.m347)],
  ['7', 'Income tax return', 'Spring campaign of the following year'],
], 'Closing on ' + H.date(CESE) + ' (deadlines under art. 30.5 of Act 39/2015)', ['l', 'l', 'r'])}
<p>Filing dates in 2027 follow the same rule and match the ${H.src('aeatCal', '2027 taxpayer calendar')}. The calculator above does the same with your own closing date.</p>
<h2>Step 1: leaving social security within ${H.num(f.c.baja_reta_dias)} calendar days</h2>
<p>You request the RETA closing on the Import@ss portal of the social security treasury (TGSS), or with form TA.0521 filed at a registry. Royal Decree 643/2026 extended the period to ${H.num(f.c.baja_reta_dias)} calendar days from stopping, with effect from 1 August 2026 (art. 32.3 of ${H.src('rd84', 'Royal Decree 84/1996')}).</p>
<p>Requested on time, the closing takes effect on your last day, and you pay the fee only for the days worked that month. This applies to up to three closings a year; from the fourth, the general rules decide the effective date. If you request it late, the duty to contribute can run until the day you report it, unless you prove you stopped earlier. That is why this comes first, even though the tax step allows more time.</p>
<p>If you have employees, you must first take them off the general scheme, with its own deadline, and settle their final pay. Their withholding goes on the last 111.</p>
<h2>Step 2: closing with the tax agency on modelo 036</h2>
<p>The census closing is filed on ${H.a('modelo-036', 'modelo 036')}, within ${H.num(f.c.baja_meses)} month of stopping (art. 11 of the ${H.src('rgat', 'tax management regulation')}). You give the closing date and end all your obligations: VAT, prepayments, withholding. If you are looking for modelo 037 to do this, it no longer exists: see ${H.a('modelo-037', 'modelo 037')}.</p>
<p>If you drop just one of several activities, it is not a closing but a 036 modification: you stay registered for the others.</p>
<h2>Step 3: the last quarterly forms</h2>
<p>Closing does not excuse you from the quarter in which you close. You file that quarter's forms as usual, with figures up to your last day:</p>
<ul>
<li><strong>Modelo 303 (VAT).</strong> Include invoices issued and received up to closing. If you still have credit carried forward from earlier quarters, note that as a rule a refund can only be claimed on the return for the last period of the year (art. 115 of the ${H.src('liva', 'VAT Act')}). Check the 303 instructions on how to handle that balance before ending the VAT obligation.</li>
<li><strong>Modelo 130 (income tax).</strong> With income and expenses from 1 January to closing. A negative result is recovered in the annual return.</li>
<li><strong>Modelos 111 and 115.</strong> If you had employees, paid professionals or rented premises. Note that in the fourth quarter their deadline comes before that of the 303 and 130.</li>
</ul>
<p>If you close early in a quarter, that quarter still has forms: those for the period from its start to your closing date.</p>
<h2>Step 4: the annual summaries in January and February</h2>
<p>Even if you close in October, the tax year runs in full. In January you file the annual VAT summary (390), unless exempt, and the withholding summaries (190 for employees and professionals, 180 for rent) if you filed 111s and 115s. In February, the 347 if you dealt with a single client or supplier above the threshold. The deadlines are in the ${H.src('aeatCal', 'taxpayer calendar')}.</p>
<h2>Late invoices and business assets</h2>
<p>Work done before closing is invoiced even if the invoice goes out later: VAT is due when the work is carried out and is declared in that period, and for income tax the income belongs to the year it was earned, even if paid later. A client who pays months afterwards does not reopen your business.</p>
<p>If you keep business assets for private use, such as tools or a van whose VAT you deducted, moving them into your personal estate may count as self-supply subject to VAT (art. 9 of the VAT Act), which you must charge on your last 303. Keep your books and invoices at least until the tax agency's right to review them has lapsed.</p>
<h2>Step 5: the income tax return for the closing year</h2>
<p>The following year you file the annual return. It is mandatory: art. 96 of the ${H.src('lirpf', 'Income Tax Act')} requires anyone registered with RETA at any point in the year to file. You include business income up to closing and subtract prepayments and withholding. If you took a job after closing, you add that salary too. The guide to ${H.a('irpf-autonomos', 'income tax for autónomos')} explains how it is worked out.</p>
<h2>The self-employed cessation benefit</h2>
<p>If you close for economic, technical, production or organisational reasons, force majeure or other legal causes, you may be entitled to the cessation of activity benefit (prestación por cese de actividad), the autónomo version of unemployment pay. It depends on having contributed for that cover for the minimum period, proving the cause and being up to date with payments. You apply to the mutual insurer (mutua) you contribute through, within a limited time after closing. Conditions and amounts are published by social security; this site does not calculate them.</p>`;
    },
    faqs: (H) => {
      const f = fechas(H);
      return [
        { q: 'Are the social security and tax closings for an autónomo the same step?', a: `No. They are two separate steps with different deadlines: the RETA closing is requested on Import@ss within ${H.num(f.c.baja_reta_dias)} calendar days of stopping, and the census closing is filed on modelo 036 within ${H.num(f.c.baja_meses)} month. Neither body handles the other's step, even though they share data.` },
        { q: 'What happens if I request my autónomo closing late?', a: `With social security, a closing reported after the ${H.num(f.c.baja_reta_dias)} days may not take effect from your last day, and you may have to keep contributing until you report it, unless you prove you stopped earlier. With the tax agency, a late closing 036 is a census offence, with a smaller penalty if filed before you are asked.` },
        { q: 'Do I have to file anything after closing as an autónomo?', a: 'Yes. The forms for the quarter in which you closed, with figures up to your last day; the annual summaries in January and, where relevant, modelo 347 in February; and next year’s income tax return, which is mandatory because you were registered with RETA during the year.' },
        { q: 'Can I invoice after closing as an autónomo?', a: 'You can issue invoices for work done before closing and declare them in the period in which they arose. What you cannot do is take on new work without being registered. If you go back to self-employment, you must register again with the tax agency and with social security before you start.' },
        { q: 'Does closing as an autónomo give me unemployment benefit?', a: 'Only if you meet the conditions of the cessation of activity benefit: having contributed for that cover for the minimum period, closing for a proven legal cause and being up to date with payments. You apply to your mutual insurer within the time limit. It is not automatic and does not depend on the tax closing.' },
        { q: 'How many autónomo closings a year take effect on the last working day?', a: 'Up to three in the same calendar year, as long as each is requested on time. This is the rule that lets seasonal workers pay only for the days they work. From the fourth closing in a year, the effective date follows the general rules of the registration regulation.' },
      ];
    },
  },
});
