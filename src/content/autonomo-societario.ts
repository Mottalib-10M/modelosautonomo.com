import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

// Ejemplo (hipótesis, no valores legales): una administradora remunerada de una sociedad limitada.
const RETRIB = 30_000; // retribución anual por el cargo de administradora
const CIFRA_PEQ = 80_000; // cifra de negocios de una sociedad pequeña
const CIFRA_GRANDE = 250_000; // cifra de negocios de una sociedad mayor
const ANA = 0.4, LUIS = 0.3, HERMANO = 0.25, MARTA = 0.2; // participaciones de los tres ejemplos

const ret = (H: Helpers, cifra: number) => {
  const t = H.M.tipoAdministrador(cifra);
  return { t, imp: H.M.c2(RETRIB * t) };
};

export default defineGuide({
  id: 'autonomo-societario',
  group: 'censo',
  order: 30,
  mini: 'societario',
  related: ['modelo-111', 'modelo-036', 'irpf-autonomos', 'home'],
  sources: ['lgss', 'ordenCot', 'lirpf', 'rirpf', 'aeat111'],
  es: {
    slug: 'autonomo-societario',
    nav: 'Autónomo societario',
    card: 'Socio o administrador de tu sociedad: cuándo cotizas como autónomo y cómo tributas.',
    title: 'Autónomo societario 2026: quién lo es, base mínima e IRPF',
    description: 'Autónomo societario en 2026: control efectivo del art. 305 LGSS, base mínima de cotización, retención del 35 o 19 % como administrador y modelos de la sociedad.',
    h1: 'Autónomo societario: socio, administrador y autónomo a la vez',
    intro: 'Si tienes una sociedad y trabajas en ella, puede que la Seguridad Social te considere autónomo aunque no factures a tu nombre. Es el autónomo societario: cotiza en el RETA, cobra de su sociedad y tributa en el IRPF de forma distinta a un autónomo persona física.',
    resume: (H) => {
      const s = H.M.J(2026).societario, r = H.M.J(2026).retenciones;
      return `<p>Un autónomo societario es quien trabaja en una sociedad mercantil que controla, como administrador o prestándole servicios de forma habitual, personal y directa. El art. 305.2.b de la Ley General de la Seguridad Social le obliga a cotizar en el RETA, el régimen de autónomos, cuando tiene el control efectivo de la sociedad, que se presume si tiene, junto con su cónyuge y familiares hasta el segundo grado que convivan con él, al menos el ${H.pct(s.pct_familia, 0)} del capital; si tiene él solo un tercio; o si tiene al menos el ${H.pct(s.pct_direccion, 0)} y ejerce funciones de dirección y gerencia. En 2026 su base mínima de cotización es de ${H.eur(s.base_minima_mensual, 2)} al mes, aunque quien ya cotizaba en 2025 puede mantener su base anterior. En Hacienda, el autónomo societario no presenta los modelos de la actividad: los presenta la sociedad (303, 111, impuesto sobre sociedades). Lo que cobra como administrador es rendimiento del trabajo, con una retención del ${H.pct(r.administrador, 0)}, o del ${H.pct(r.administrador_pyme, 0)} si la sociedad factura menos de ${H.eur(r.administrador_pyme_cifra)}, que la sociedad ingresa en su modelo 111. Él declara esos ingresos en su renta.</p>`;
    },
    body: (H) => {
      const s = H.M.J(2026).societario, r = H.M.J(2026).retenciones;
      const p = ret(H, CIFRA_PEQ), g = ret(H, CIFRA_GRANDE);
      return `<h2>Quién es autónomo societario: el control efectivo</h2>
<p>La regla está en el art. 305.2.b del ${H.src('lgss', 'texto refundido de la Ley General de la Seguridad Social')}. Están en el RETA quienes ejercen funciones de dirección y gerencia como consejeros o administradores, o prestan otros servicios a una sociedad de capital, a título lucrativo y de forma habitual, personal y directa, siempre que tengan su control efectivo, directo o indirecto. La ley presume ese control en tres casos:</p>
${H.table(['Presunción', 'Participación en el capital'], [
  ['Con tu cónyuge y familiares hasta el segundo grado que conviven contigo', `Al menos el ${H.pct(s.pct_familia, 0)}`],
  ['Tú solo', 'Al menos un tercio'],
  ['Tú solo, ejerciendo funciones de dirección y gerencia', `Al menos el ${H.pct(s.pct_direccion, 0)}`],
], 'Presunciones de control efectivo del art. 305.2.b LGSS', ['l', 'l'])}
<p>Son presunciones: la Seguridad Social puede acreditar el control por otras vías, y tú puedes intentar demostrar que no lo tienes. Si no hay control efectivo y eres administrador retribuido, en principio cotizas en el régimen general como asimilado, sin desempleo ni Fogasa. La calculadora de arriba aplica las tres reglas a tu caso.</p>
<h3>Tres ejemplos rápidos</h3>
<ul>
<li>Ana tiene el ${H.pct(ANA, 0)} de una sociedad limitada y es su administradora única: supera el ${H.pct(s.pct_direccion, 0)} con funciones de dirección. Es autónoma societaria.</li>
<li>Luis tiene el ${H.pct(LUIS, 0)}, trabaja en la empresa y su hermano, que vive con él, otro ${H.pct(HERMANO, 0)}: juntos suman más del ${H.pct(s.pct_familia, 0)}. Se presume el control.</li>
<li>Marta tiene el ${H.pct(MARTA, 0)}, trabaja en la sociedad sin cargo y sin familiares socios: no se presume el control. En principio, es trabajadora por cuenta ajena.</li>
</ul>
<h2>La cotización: base mínima de 2026, sin calcular la cuota</h2>
<p>Desde la reforma de 2023 los autónomos cotizan por sus rendimientos reales, pero el autónomo societario tiene un suelo propio: su base de cotización no puede ser inferior a la base mínima del grupo 7 del régimen general. Para 2026, la ${H.src('ordenCot', 'Orden PJC/297/2026')} la fija en ${H.eur(s.base_minima_mensual, 2)} al mes. Su art. 18.4 permite a quien ya cotizaba en 2025 con una base distinta mantenerla en 2026.</p>
<p>La cuota sale de aplicar los tipos del RETA a esa base, y depende de tus rendimientos y de las bonificaciones a las que tengas derecho. No la calculamos aquí: depende de datos de cotización que esta web no trata. La orden de cotización de 2027 aún no se ha publicado, así que la base mínima de 2027 no se conoce.</p>
<p>Para la regularización anual, la Seguridad Social computa como rendimientos del societario lo que cobra de la sociedad y los rendimientos que obtiene por su participación en el capital, como los dividendos. Es un ámbito con reglas propias; conviene revisarlo en la información de la Tesorería.</p>
<h2>Qué presenta la sociedad y qué presentas tú</h2>
<p>Al trabajar a través de una sociedad, la mayoría de modelos de Hacienda son de la sociedad, no tuyos:</p>
${H.table(['Quién', 'Modelo', 'Para qué'], [
  ['La sociedad', 'Modelo 036', 'Alta, cambios y baja censal de la sociedad'],
  ['La sociedad', `${H.a('modelo-303', 'Modelo 303')} y 390`, 'IVA de sus facturas'],
  ['La sociedad', `${H.a('modelo-111', 'Modelo 111')} y 190`, 'Retenciones: tu retribución de administrador, nóminas y profesionales'],
  ['La sociedad', 'Modelo 200 y pagos fraccionados 202', 'Impuesto sobre sociedades'],
  ['La sociedad', 'Modelo 115, 347, 349', 'Si tiene un local alquilado, operaciones con terceros o con la UE'],
  ['Tú', 'Modelo 100 (renta)', 'Tu retribución, dividendos y demás rentas'],
], 'Reparto de obligaciones entre la sociedad y el socio', ['l', 'l', 'l'])}
<p>No presentas un ${H.a('modelo-036', '036')} a tu nombre ni el 130, salvo que además tengas una actividad propia como persona física. Como estás de alta en el RETA, la renta es obligatoria para ti cada año (art. 96 de la Ley del IRPF).</p>
<h2>La retención de tu retribución de administrador</h2>
<p>Lo que la sociedad te paga por el cargo de administrador o consejero es rendimiento del trabajo (art. 17.2.e de la ${H.src('lirpf', 'Ley del IRPF')}). No se aplica la escala de las nóminas: la retención es un tipo fijo del ${H.pct(r.administrador, 0)}, que baja al ${H.pct(r.administrador_pyme, 0)} si la sociedad tuvo una cifra de negocios inferior a ${H.eur(r.administrador_pyme_cifra)} en el último periodo impositivo terminado (art. 101.2 de la ley y art. 80 del ${H.src('rirpf', 'Reglamento')}).</p>
${H.table(['Sociedad', 'Tipo', `Retención sobre ${H.eur(RETRIB)} al año`], [
  [`Cifra de negocios de ${H.eur(CIFRA_PEQ)}`, H.pct(p.t, 0), H.eur(p.imp)],
  [`Cifra de negocios de ${H.eur(CIFRA_GRANDE)}`, H.pct(g.t, 0), H.eur(g.imp)],
], 'Retención del administrador según el tamaño de la sociedad', ['l', 'r', 'r'])}
<p>La sociedad ingresa la retención en su modelo 111 trimestral (${H.src('aeat111', 'instrucciones de la AEAT')}) y te la certifica en el 190 de enero. Para que la retribución sea gasto deducible en el impuesto sobre sociedades, el cargo de administrador tiene que ser retribuido según los estatutos. Es un requisito mercantil que conviene revisar antes de fijar el sueldo.</p>
<h2>Si además prestas servicios profesionales a tu sociedad</h2>
<p>Muchos societarios no solo administran: también trabajan en la actividad de la empresa. Si la sociedad se dedica a una actividad profesional (abogacía, ingeniería, consultoría…), tú prestas esos mismos servicios y estás en el RETA, lo que cobras por ese trabajo es rendimiento de actividad económica (art. 27.1 de la Ley del IRPF). Entonces facturas a la sociedad con IVA y la retención profesional del ${H.pct(r.profesional, 0)}, y sí necesitas tu propio 036. En los demás casos, ese trabajo es rendimiento del trabajo y la retención se calcula como en una nómina. Distinguir bien las dos retribuciones evita problemas con Hacienda y con la Seguridad Social.</p>
<h2>La cuota del RETA en tu renta</h2>
<p>Como tus ingresos de la sociedad son rendimientos del trabajo, tu cuota de autónomo se resta en la renta como cotización a la Seguridad Social, dentro de los gastos deducibles del trabajo (art. 19.2.a de la Ley del IRPF). Si la paga la sociedad por ti, para ti es una retribución más y a la vez una cotización deducible; en la sociedad, es gasto de personal. Para cómo se reparte el IRPF de un autónomo persona física, consulta la guía de ${H.a('irpf-autonomos', 'IRPF de autónomos')}.</p>`;
    },
    faqs: (H) => {
      const s = H.M.J(2026).societario, r = H.M.J(2026).retenciones;
      return [
        { q: '¿El autónomo societario tiene que presentar el modelo 130?', a: 'No, por su retribución de administrador ni por su trabajo asalariado en la sociedad, porque son rendimientos del trabajo y llevan retención. Solo presentaría el 130 si además tiene una actividad económica propia como persona física, o si factura servicios profesionales a su sociedad y no cumple la exención por estar sujeto a retención.' },
        { q: '¿El autónomo societario puede pagar la base mínima general de autónomos?', a: `No. Su base no puede ser inferior a la base mínima del grupo 7 del régimen general, que en 2026 es de ${H.eur(s.base_minima_mensual, 2)} al mes. La excepción es quien ya cotizaba en 2025 con otra base, que puede mantenerla durante 2026 según el art. 18.4 de la orden de cotización.` },
        { q: '¿El autónomo societario con un 25 % del capital cotiza en el RETA?', a: `Solo si además ejerce funciones de dirección y gerencia, por ejemplo como administrador o gerente. Con el ${H.pct(s.pct_direccion, 0)} y sin esas funciones, no se presume el control, salvo que con su familia conviviente llegue al ${H.pct(s.pct_familia, 0)}. La Seguridad Social también puede acreditar el control por otras vías.` },
        { q: '¿Qué retención aplica la sociedad al sueldo del autónomo societario administrador?', a: `Un tipo fijo del ${H.pct(r.administrador, 0)} sobre la retribución del cargo, o del ${H.pct(r.administrador_pyme, 0)} si la cifra de negocios de la sociedad en el último ejercicio cerrado fue inferior a ${H.eur(r.administrador_pyme_cifra)}. No se usa la escala de las nóminas. La sociedad ingresa la retención en el modelo 111 y la declara en el 190.` },
        { q: '¿El autónomo societario tiene que hacer la declaración de la renta?', a: 'Sí. Como está de alta en el RETA, el art. 96 de la Ley del IRPF le obliga a presentarla, sean cuales sean sus ingresos. En ella declara su retribución como rendimiento del trabajo, resta su cuota de autónomo como cotización y descuenta las retenciones que le practicó la sociedad.' },
      ];
    },
  },
  en: {
    slug: 'company-director-autonomo',
    nav: 'Company-director autónomo',
    card: 'Shareholder or director of your own company: when you pay in as an autónomo and how you are taxed.',
    title: 'Autónomo societario 2026: who qualifies, minimum base, tax',
    description: 'Autónomo societario in 2026: effective control under art. 305 LGSS, minimum contribution base, 35% or 19% director withholding, and the forms the company files.',
    h1: 'Autónomo societario: shareholder, director and self-employed at once',
    intro: 'If you own a company and work in it, Spanish social security may treat you as an autónomo (self-employed) even though you never invoice in your own name. This is the autónomo societario: registered with RETA, paid by the company, and taxed differently from a sole trader.',
    resume: (H) => {
      const s = H.M.J(2026).societario, r = H.M.J(2026).retenciones;
      return `<p>An autónomo societario is someone who works in a trading company they control, either as a director or by providing services to it regularly, personally and directly. Art. 305.2.b of the General Social Security Act requires them to pay into RETA, the self-employed social security scheme, when they have effective control of the company. Control is presumed if, together with their spouse and relatives up to the second degree living with them, they hold at least ${H.pct(s.pct_familia, 0)} of the capital; if they alone hold a third; or if they hold at least ${H.pct(s.pct_direccion, 0)} and carry out management functions. In 2026 their minimum contribution base is ${H.eur(s.base_minima_mensual, 2)} a month, although anyone already contributing in 2025 may keep their previous base. With the tax agency, the autónomo societario does not file the business forms: the company files them (303, 111, corporate tax). Director's pay is employment income, with ${H.pct(r.administrador, 0)} withheld, or ${H.pct(r.administrador_pyme, 0)} if the company's turnover is under ${H.eur(r.administrador_pyme_cifra)}, paid in by the company on its modelo 111. The individual reports that income on their own annual return.</p>`;
    },
    body: (H) => {
      const s = H.M.J(2026).societario, r = H.M.J(2026).retenciones;
      const p = ret(H, CIFRA_PEQ), g = ret(H, CIFRA_GRANDE);
      return `<h2>Who is an autónomo societario: effective control</h2>
<p>The rule is in art. 305.2.b of the ${H.src('lgss', 'General Social Security Act')}. RETA covers those who act as directors or board members, or provide other services to a capital company, for pay and on a regular, personal and direct basis, provided they have effective control of it, directly or indirectly. The law presumes control in three cases:</p>
${H.table(['Presumption', 'Share of the capital'], [
  ['With your spouse and relatives up to the second degree living with you', `At least ${H.pct(s.pct_familia, 0)}`],
  ['You alone', 'At least one third'],
  ['You alone, with management functions', `At least ${H.pct(s.pct_direccion, 0)}`],
], 'Presumptions of effective control, art. 305.2.b LGSS', ['l', 'l'])}
<p>These are presumptions: social security can prove control in other ways, and you can try to show you do not have it. Without effective control, a paid director normally contributes under the general scheme as an assimilated worker, without unemployment or wage-guarantee cover. The calculator above applies the three rules to your case.</p>
<h3>Three quick examples</h3>
<ul>
<li>Ana holds ${H.pct(ANA, 0)} of a limited company and is its sole director: above ${H.pct(s.pct_direccion, 0)} with management functions. She is an autónoma societaria.</li>
<li>Luis holds ${H.pct(LUIS, 0)}, works in the business, and his brother, who lives with him, holds another ${H.pct(HERMANO, 0)}: together they exceed ${H.pct(s.pct_familia, 0)}. Control is presumed.</li>
<li>Marta holds ${H.pct(MARTA, 0)}, works in the company with no post and no relatives among the shareholders: control is not presumed. In principle she is an employee.</li>
</ul>
<h2>Contributions: the 2026 minimum base, without working out the fee</h2>
<p>Since the 2023 reform, autónomos contribute on their real earnings, but the autónomo societario has a floor of their own: the contribution base cannot be lower than the minimum base of group 7 of the general scheme. For 2026, ${H.src('ordenCot', 'Order PJC/297/2026')} sets it at ${H.eur(s.base_minima_mensual, 2)} a month. Its art. 18.4 lets anyone already contributing in 2025 on a different base keep it in 2026.</p>
<p>The monthly fee comes from applying the RETA rates to that base, and depends on your earnings and any reductions you are entitled to. We do not calculate it here: it depends on contribution data this site does not cover. The 2027 contribution order has not been published yet, so the 2027 minimum base is not known.</p>
<p>For the annual adjustment (regularización), social security counts as the societario's earnings what they receive from the company and the income from their shareholding, such as dividends. It has its own rules; check the treasury's guidance.</p>
<h2>What the company files and what you file</h2>
<p>Working through a company, most tax forms belong to the company, not to you:</p>
${H.table(['Who', 'Form', 'What for'], [
  ['The company', 'Modelo 036', 'The company’s registration, changes and closing'],
  ['The company', `${H.a('modelo-303', 'Modelo 303')} and 390`, 'VAT (IVA) on its invoices'],
  ['The company', `${H.a('modelo-111', 'Modelo 111')} and 190`, 'Withholding: your director’s pay, salaries and professionals'],
  ['The company', 'Modelo 200 and 202 prepayments', 'Corporate income tax'],
  ['The company', 'Modelo 115, 347, 349', 'If it rents premises, deals with third parties or trades in the EU'],
  ['You', 'Modelo 100 (annual return)', 'Your pay, dividends and other income'],
], 'How obligations are split between the company and the shareholder', ['l', 'l', 'l'])}
<p>You do not file a ${H.a('modelo-036', '036')} in your own name or a modelo 130, unless you also run a business of your own as an individual. As you are registered with RETA, the annual income tax return is mandatory for you every year (art. 96 of the Income Tax Act).</p>
<h2>Withholding on your director’s pay</h2>
<p>What the company pays you for the post of director or board member is employment income (art. 17.2.e of the ${H.src('lirpf', 'Income Tax Act')}). The payroll scale does not apply: withholding is a flat ${H.pct(r.administrador, 0)}, reduced to ${H.pct(r.administrador_pyme, 0)} if the company's turnover in its last completed tax period was under ${H.eur(r.administrador_pyme_cifra)} (art. 101.2 of the Act and art. 80 of the ${H.src('rirpf', 'Regulation')}).</p>
${H.table(['Company', 'Rate', `Withholding on ${H.eur(RETRIB)} a year`], [
  [`Turnover of ${H.eur(CIFRA_PEQ)}`, H.pct(p.t, 0), H.eur(p.imp)],
  [`Turnover of ${H.eur(CIFRA_GRANDE)}`, H.pct(g.t, 0), H.eur(g.imp)],
], 'Director’s withholding by company size', ['l', 'r', 'r'])}
<p>The company pays the withholding in on its quarterly modelo 111 (${H.src('aeat111', 'AEAT instructions')}) and certifies it to you on modelo 190 in January. For the pay to be deductible for corporate tax, the articles of association must state that the director's post is paid. It is a company-law requirement worth checking before setting a salary.</p>
<h2>If you also provide professional services to your company</h2>
<p>Many societarios do more than direct: they also work in the business itself. If the company carries on a professional activity (law, engineering, consulting…), you provide those same services and you are in RETA, what you earn for that work is business income (art. 27.1 of the Income Tax Act). You then invoice the company with VAT and the ${H.pct(r.profesional, 0)} professional withholding, and you do need your own 036. Otherwise that work is employment income and withholding is worked out as on a payslip. Keeping the two kinds of pay clearly apart avoids trouble with both the tax agency and social security.</p>
<h2>Your RETA fee in your income tax return</h2>
<p>Because your income from the company is employment income, your autónomo fee is deducted in the annual return as a social security contribution, among the deductible employment expenses (art. 19.2.a of the Income Tax Act). If the company pays it for you, it is extra pay for you and at the same time a deductible contribution; for the company it is a staff cost. For how income tax works for a sole-trader autónomo, see the guide to ${H.a('irpf-autonomos', 'income tax for autónomos')}.</p>`;
    },
    faqs: (H) => {
      const s = H.M.J(2026).societario, r = H.M.J(2026).retenciones;
      return [
        { q: 'Does an autónomo societario file modelo 130?', a: 'Not for director’s pay or for salaried work in the company, as both are employment income with tax withheld. They would only file the 130 if they also run their own business as an individual, or invoice professional services to the company without meeting the withholding-based exemption.' },
        { q: 'Can an autónomo societario pay on the general autónomo minimum base?', a: `No. Their base cannot be lower than the group 7 minimum base of the general scheme, which in 2026 is ${H.eur(s.base_minima_mensual, 2)} a month. The exception is anyone already contributing on another base in 2025, who may keep it during 2026 under art. 18.4 of the contribution order.` },
        { q: 'Does an autónomo societario with 25% of the shares pay into RETA?', a: `Only if they also carry out management functions, for example as director or manager. With ${H.pct(s.pct_direccion, 0)} and no such functions, control is not presumed, unless together with relatives living with them they reach ${H.pct(s.pct_familia, 0)}. Social security can also prove control in other ways.` },
        { q: 'What withholding applies to the pay of an autónomo societario who is a director?', a: `A flat ${H.pct(r.administrador, 0)} on the pay for the post, or ${H.pct(r.administrador_pyme, 0)} if the company's turnover in its last closed year was under ${H.eur(r.administrador_pyme_cifra)}. The payroll scale is not used. The company pays the withholding in on modelo 111 and reports it on modelo 190.` },
        { q: 'Must an autónomo societario file an income tax return?', a: 'Yes. Being registered with RETA, art. 96 of the Income Tax Act requires them to file, whatever their income. On it they report their pay as employment income, deduct their autónomo fee as a social security contribution and subtract the tax the company withheld.' },
      ];
    },
  },
});
