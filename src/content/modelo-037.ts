import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

// Ejemplos (hipótesis, no fechas legales).
const CAMBIO_TRANSICION = '2025-01-20'; // cambio ocurrido justo antes de la supresión del 037
const CAMBIO_HOY = '2026-09-07'; // cambio de actividad en 2026

const ej = (H: Helpers) => {
  const c = H.M.J(2026).censo;
  return {
    trans: H.M.plazoDesde(CAMBIO_TRANSICION, c.modificacion_meses, 'meses'),
    hoy: H.M.plazoDesde(CAMBIO_HOY, c.modificacion_meses, 'meses'),
    supr: H.P.supresion_037,
  };
};

export default defineGuide({
  id: 'modelo-037',
  group: 'censo',
  order: 20,
  mini: 'm037',
  related: ['modelo-036', 'baja-autonomo', 'home'],
  sources: ['orden037', 'rgat', 'rd84'],
  es: {
    slug: 'modelo-037',
    nav: 'Modelo 037 (suprimido)',
    card: 'El 037 ya no existe: qué lo sustituye y qué hacer con tus trámites antiguos.',
    title: 'Modelo 037 2026: suprimido, qué lo sustituye y qué hacer',
    description: 'Modelo 037 en 2026: suprimido desde febrero de 2025 por la Orden HAC/1526/2024. Qué presentar ahora, qué pasa con tus 037 antiguos y cómo hacer cada trámite.',
    h1: 'Modelo 037: por qué ya no existe y qué presentas ahora',
    intro: 'Si buscas el modelo 037 para darte de alta o comunicar un cambio, ya no lo encontrarás en la sede de la Agencia Tributaria. Fue suprimido y todo se hace con el 036. Aquí tienes qué cambió y qué no.',
    resume: (H) => {
      const e = ej(H);
      return `<p>El modelo 037, la declaración censal simplificada que usaban la mayoría de autónomos, dejó de existir el ${H.date(e.supr)}. Lo suprimió la Orden HAC/1526/2024, publicada en el BOE, el Boletín Oficial del Estado, el ${H.date(H.P.sources.orden037.published)}, que aprobó un nuevo modelo 036 y lo convirtió en la única declaración censal. Para una persona física, el nuevo 036 ofrece un recorrido guiado que cubre lo que antes hacía el 037. Las altas, modificaciones y bajas que presentaste con el 037 antes de esa fecha siguen siendo válidas: no tienes que repetirlas ni «pasarte» al 036. Solo usarás el 036 cuando vuelva a cambiar algún dato. Los plazos no han cambiado: alta antes de empezar, modificación y baja en un mes. Si un cambio ocurrió antes de la supresión pero lo comunicas después, lo comunicas con el 036. Las guías y vídeos que aún explican cómo rellenar el 037 están desactualizados: sus casillas ya no existen y sus requisitos de uso ya no importan.</p>`;
    },
    body: (H) => {
      const e = ej(H), c = H.M.J(2026).censo;
      return `<h2>Qué era el 037 y por qué desapareció</h2>
<p>Durante años convivieron dos declaraciones censales. El 036 era el completo, para sociedades y casos complejos. El 037 era una versión reducida para personas físicas residentes con situaciones sencillas. No podías usarlo, por ejemplo, si eras gran empresa, si estabas en el registro de devolución mensual, si te inscribías en el registro de operadores intracomunitarios o si aplicabas ciertos regímenes especiales de IVA.</p>
<p>La ${H.src('orden037', 'Orden HAC/1526/2024')} rediseñó el 036 para que se adapte a quien lo rellena: una persona física solo ve las preguntas que le afectan. Con eso el 037 dejaba de tener sentido y se suprimió con efectos desde el ${H.date(e.supr)}. Desde ese día, la sede ya no admite el 037 y solo existe un modelo censal.</p>
<h2>Qué pasa con los 037 que ya presentaste</h2>
<p>Nada. Una declaración censal recoge tu situación en el censo, y esa situación sigue vigente aunque el formulario que usaste ya no exista. Si te diste de alta con un 037 en 2019, sigues de alta con los mismos datos: régimen de IVA, método del IRPF, epígrafe y obligaciones periódicas. No tienes que presentar un 036 para «actualizar» el modelo.</p>
<p>Tampoco cambian los justificantes. El número de registro de tu 037 sigue sirviendo para acreditar tu alta ante un banco o un cliente. Si necesitas un documento actual, puedes pedir en la sede un certificado de situación censal, que refleja tus datos con independencia del modelo usado.</p>
<h2>Equivalencias: lo que hacías con el 037 y cómo se hace ahora</h2>
${H.table(['Trámite', 'Antes', 'Ahora', 'Plazo'], [
  ['Alta como autónomo', 'Modelo 037', 'Modelo 036, recorrido de persona física', 'Antes de empezar'],
  ['Cambio de domicilio', 'Modelo 037, casilla de modificación', 'Modelo 036 de modificación', `${H.num(c.modificacion_meses)} mes`],
  ['Añadir una actividad o epígrafe', 'Modelo 037', 'Modelo 036 de modificación', `${H.num(c.modificacion_meses)} mes`],
  ['Contratar al primer trabajador', 'Modelo 037', 'Modelo 036 de modificación (retenciones)', `${H.num(c.modificacion_meses)} mes`],
  ['Facturar a clientes de la UE', 'No se podía con el 037', 'Modelo 036 (alta en el registro de operadores intracomunitarios)', 'Antes de la primera operación'],
  ['Cerrar la actividad', 'Modelo 037 de baja', 'Modelo 036 de baja', `${H.num(c.baja_meses)} mes`],
], 'Del 037 al 036: trámites de una persona física', ['l', 'l', 'l', 'l'])}
<p>Las reglas de fondo están en los artículos 9 a 11 del ${H.src('rgat', 'Reglamento de gestión e inspección tributaria')}, que no se modificaron con la supresión. Para lo que declara cada bloque del formulario, ve a la guía del ${H.a('modelo-036', 'modelo 036')}.</p>
<h2>Paso a paso: comunicar un cambio sin el 037</h2>
<p>Supón que el ${H.date(CAMBIO_HOY)} cambias de actividad: dejas la venta online y pasas a dar clases particulares. Antes lo habrías hecho con un 037; ahora:</p>
<ol>
<li>Entras en la sede de la AEAT, la Agencia Tributaria, con certificado digital, DNI electrónico o Cl@ve, y buscas «modelo 036».</li>
<li>Eliges presentar una declaración de modificación. El formulario carga tus datos censales actuales, incluidos los que diste en tu 037.</li>
<li>Das de baja el epígrafe antiguo y de alta el nuevo, con la fecha del cambio.</li>
<li>Revisas el IVA: algunas clases particulares están exentas, y si toda tu actividad pasa a ser exenta dejarás de presentar el 303.</li>
<li>Revisas el IRPF: el método de estimación y si sigues obligado al pago fraccionado.</li>
<li>Firmas y guardas el justificante.</li>
</ol>
<p>Tienes de plazo hasta el ${H.date(e.hoy)}. Si el cambio es un cierre total, además del 036 de baja hay una baja en la Seguridad Social con su propio plazo, mucho más corto: lo explicamos en ${H.a('baja-autonomo', 'darse de baja como autónomo')}.</p>
<h2>Los cambios que te pillaron en plena transición</h2>
<p>Hubo un caso límite. Si el cambio ocurrió el ${H.date(CAMBIO_TRANSICION)}, el plazo para comunicarlo vencía el ${H.date(e.trans)}, después de la supresión. Hasta el ${H.date(e.supr)} podías usar el 037; desde ese día, solo el 036. Si aún no lo has comunicado, presenta ahora un 036 de modificación con la fecha real del cambio. Lo haces fuera de plazo, pero hacerlo antes de que la AEAT te lo pida reduce la posible sanción.</p>
<p>Lo mismo vale para cualquier dato antiguo que no actualizaste en su día: el formulario es el 036, aunque el error venga de la época del 037.</p>
<h2>Cómo reconocer una guía desactualizada</h2>
<p>Internet sigue lleno de páginas que explican el 037. Desconfía si una guía:</p>
<ul>
<li>te dice que descargues o rellenes el «modelo 037» o te muestra sus casillas;</li>
<li>te explica los requisitos para «poder usar el 037 en lugar del 036»;</li>
<li>te ofrece un 037 en PDF para presentar en papel;</li>
<li>no menciona la Orden HAC/1526/2024 ni el ${H.date(e.supr)}.</li>
</ul>
<p>Estas guías pueden acertar en los plazos, que no han cambiado, pero te llevarán a buscar un formulario que ya no existe. Si encuentras un borrador de 037 guardado en la sede de antes de la supresión, no podrás enviarlo: empieza un 036 nuevo.</p>
<h2>Lo que no cambió con la supresión del 037</h2>
<p>Siguen igual los plazos censales, la obligación de comunicar los cambios, el sistema de sanciones y la separación entre Hacienda y la Seguridad Social. El alta y la baja en el RETA, el régimen de autónomos, se siguen tramitando en Import@ss y no tienen nada que ver con el 037 ni con el 036. Desde el Real Decreto 643/2026, la baja en el RETA se pide en ${H.num(c.baja_reta_dias)} días naturales (${H.src('rd84', 'Real Decreto 84/1996')}): si un cambio de actividad supone cerrar, no esperes al plazo de Hacienda para pedirla.</p>`;
    },
    faqs: (H) => {
      const e = ej(H), c = H.M.J(2026).censo;
      return [
        { q: '¿El modelo 037 se puede presentar todavía en algún caso?', a: `No. Desde el ${H.date(e.supr)} la sede de la Agencia Tributaria no admite el 037 para ningún trámite, ni alta, ni modificación, ni baja. Todas las declaraciones censales de personas físicas y de sociedades se presentan con el modelo 036, que tiene un recorrido simplificado para autónomos.` },
        { q: '¿Tengo que cambiar mi alta del modelo 037 al 036?', a: 'No. Tu alta presentada con el 037 sigue siendo válida con todos sus datos. No hay ninguna obligación de repetirla con el nuevo formulario. Solo presentarás un 036 cuando cambie algo de lo que declaraste: domicilio, actividad, régimen de IVA, trabajadores, un local alquilado o el cierre de la actividad.' },
        { q: '¿El modelo 037 tenía un plazo distinto al del 036?', a: `No, los plazos eran y siguen siendo los mismos: alta antes de empezar, modificación en ${H.num(c.modificacion_meses)} mes desde el cambio y baja en ${H.num(c.baja_meses)} mes desde el cese. La supresión del 037 solo cambió el formulario, no los plazos del Reglamento de gestión tributaria, que no se tocó.` },
        { q: '¿Dónde descargo el justificante de un modelo 037 antiguo?', a: 'En la sede electrónica de la AEAT, en el apartado de consulta de declaraciones presentadas, con tu certificado o Cl@ve. Los justificantes de los 037 presentados antes de la supresión siguen ahí. Si necesitas acreditar tu situación actual, pide además un certificado de situación censal, que es lo que suelen pedir bancos y administraciones.' },
        { q: '¿El modelo 037 servía para darse de alta en la Seguridad Social?', a: 'No, nunca sirvió para eso, y el 036 tampoco. El alta y la baja en el régimen de autónomos se tramitan en el portal Import@ss de la Tesorería General de la Seguridad Social. Son dos trámites separados que conviene hacer con la misma fecha y la misma actividad.' },
        { q: '¿Me sancionan por haber usado el modelo 037 en lugar del 036?', a: 'No, si lo presentaste antes de la supresión, cuando era un modelo válido y cumplías sus requisitos. Si después de la supresión no comunicaste un cambio porque no encontrabas el 037, sí estás fuera de plazo: preséntalo ahora con el 036, antes de cualquier requerimiento, para reducir la posible sanción.' },
      ];
    },
  },
  en: {
    slug: 'modelo-037-abolished',
    nav: 'Modelo 037 (abolished)',
    card: 'Modelo 037 no longer exists: what replaced it and what to do about old filings.',
    title: 'Modelo 037 2026: abolished, what replaced it, what to do',
    description: 'Modelo 037 in 2026: abolished since February 2025 by Order HAC/1526/2024. What to file now, what happens to your old 037 filings and how to handle each step.',
    h1: 'Modelo 037: why it is gone and what you file instead',
    intro: 'If you are looking for modelo 037 to register as an autónomo (self-employed) or report a change, you will not find it on the Spanish tax agency website any more. It was abolished and everything now goes through modelo 036. Here is what changed and what did not.',
    resume: (H) => {
      const e = ej(H);
      return `<p>Modelo 037, the simplified census return most autónomos used, ceased to exist on ${H.date(e.supr)}. It was abolished by Order HAC/1526/2024, published in the BOE, Spain's official gazette, on ${H.date(H.P.sources.orden037.published)}, which approved a new modelo 036 and made it the only census return. For an individual, the new 036 offers a guided route covering what the 037 used to do. Registrations, changes and closings filed on a 037 before that date remain valid: you do not need to repeat them or "move over" to the 036. You will only use the 036 the next time a detail changes. The deadlines are unchanged: register before you start, report changes and closing within one month. If a change happened before the abolition but you report it afterwards, you use the 036. Guides and videos that still explain how to fill in the 037 are out of date: its boxes no longer exist and its eligibility rules no longer matter.</p>`;
    },
    body: (H) => {
      const e = ej(H), c = H.M.J(2026).censo;
      return `<h2>What the 037 was and why it went</h2>
<p>For years there were two census returns. The 036 was the full one, for companies and complex cases. The 037 was a short version for resident individuals with simple situations. You could not use it if, for instance, you were a large business, were on the monthly VAT refund register, were registering as an intra-EU operator or applied certain special VAT schemes.</p>
<p>${H.src('orden037', 'Order HAC/1526/2024')} redesigned the 036 so that it adapts to whoever fills it in: an individual only sees the questions that apply. That left the 037 without a purpose, and it was abolished with effect from ${H.date(e.supr)}. Since then the tax agency website no longer accepts it and there is a single census form.</p>
<h2>What happens to 037s you already filed</h2>
<p>Nothing. A census return records your position in the register, and that position stays in force even though the form you used no longer exists. If you registered on a 037 in 2019, you are still registered with the same details: VAT regime, income tax method, activity heading and periodic filings. You do not have to file a 036 to "update" the form.</p>
<p>Receipts are unaffected too. The registration number on your 037 still proves your registration to a bank or a client. If you need a current document, you can request a census status certificate (certificado de situación censal) on the website, which shows your details whatever form you used.</p>
<h2>Equivalences: what you did with the 037 and how it is done now</h2>
${H.table(['Step', 'Before', 'Now', 'Deadline'], [
  ['Registering as an autónomo', 'Modelo 037', 'Modelo 036, individual route', 'Before you start'],
  ['Change of address', 'Modelo 037, change box', 'Modelo 036 modification', `${H.num(c.modificacion_meses)} month`],
  ['Adding an activity or heading', 'Modelo 037', 'Modelo 036 modification', `${H.num(c.modificacion_meses)} month`],
  ['Hiring your first employee', 'Modelo 037', 'Modelo 036 modification (withholding)', `${H.num(c.modificacion_meses)} month`],
  ['Billing EU clients', 'Not possible on the 037', 'Modelo 036 (entry in the intra-EU operators register)', 'Before the first transaction'],
  ['Closing the business', 'Modelo 037 closing', 'Modelo 036 closing', `${H.num(c.baja_meses)} month`],
], 'From 037 to 036: steps for an individual', ['l', 'l', 'l', 'l'])}
<p>The substantive rules are in articles 9 to 11 of the ${H.src('rgat', 'tax management and inspection regulation')}, which the abolition did not change. For what each block of the form declares, see the guide to ${H.a('modelo-036', 'modelo 036')}.</p>
<h2>Step by step: reporting a change without the 037</h2>
<p>Say that on ${H.date(CAMBIO_HOY)} you change activity: you stop selling online and start giving private lessons. You would once have used a 037; now:</p>
<ol>
<li>Log in to the AEAT (Spanish tax agency) website with a digital certificate, electronic ID card or Cl@ve, and search for "modelo 036".</li>
<li>Choose a modification return. The form loads your current census details, including those you gave on your 037.</li>
<li>Close the old heading and add the new one, with the date of the change.</li>
<li>Check VAT (IVA): some private tuition is exempt, and if your whole activity becomes exempt you stop filing the 303.</li>
<li>Check income tax (IRPF): the assessment method and whether you still owe quarterly prepayments.</li>
<li>Sign and keep the receipt.</li>
</ol>
<p>Your deadline is ${H.date(e.hoy)}. If the change is a full closure, besides the closing 036 there is a social security closing with its own, much shorter deadline: see ${H.a('baja-autonomo', 'closing as an autónomo')}.</p>
<h2>Changes caught in the transition</h2>
<p>There was one edge case. If the change happened on ${H.date(CAMBIO_TRANSICION)}, the deadline to report it was ${H.date(e.trans)}, after the abolition. Until ${H.date(e.supr)} you could use the 037; from that day, only the 036. If you have still not reported it, file a 036 modification now with the real date of the change. It is late, but filing before the tax agency asks reduces any penalty.</p>
<p>The same applies to any old detail you never updated: the form is the 036, even if the mistake dates from the 037 era.</p>
<h2>How to spot an out-of-date guide</h2>
<p>The internet is still full of pages explaining the 037. Be wary if a guide:</p>
<ul>
<li>tells you to download or fill in "modelo 037" or shows its boxes;</li>
<li>explains the conditions for "using the 037 instead of the 036";</li>
<li>offers a 037 PDF to file on paper;</li>
<li>does not mention Order HAC/1526/2024 or ${H.date(e.supr)}.</li>
</ul>
<p>Such guides may get the deadlines right, as those have not changed, but they will send you looking for a form that no longer exists. If you find a 037 draft saved on the website from before the abolition, you cannot send it: start a new 036.</p>
<h2>What did not change with the abolition</h2>
<p>Census deadlines, the duty to report changes, the penalty system and the split between the tax agency and social security are all the same. Registration and closing with RETA, the self-employed social security scheme, are still handled on Import@ss and have nothing to do with the 037 or the 036. Since Royal Decree 643/2026, the RETA closing must be requested within ${H.num(c.baja_reta_dias)} calendar days (${H.src('rd84', 'Royal Decree 84/1996')}): if a change of activity means closing, do not wait for the tax deadline to request it.</p>`;
    },
    faqs: (H) => {
      const e = ej(H), c = H.M.J(2026).censo;
      return [
        { q: 'Can modelo 037 still be filed in any case?', a: `No. Since ${H.date(e.supr)} the tax agency website does not accept the 037 for anything, whether registration, changes or closing. All census returns, for individuals and companies alike, are filed on modelo 036, which has a simplified route for autónomos.` },
        { q: 'Do I need to switch my modelo 037 registration to the 036?', a: 'No. Your registration filed on the 037 remains valid with all its details. There is no duty to repeat it on the new form. You only file a 036 when something you declared changes: address, activity, VAT regime, employees, rented premises or closing the business.' },
        { q: 'Did modelo 037 have a different deadline from the 036?', a: `No. The deadlines were and remain the same: register before you start, report changes within ${H.num(c.modificacion_meses)} month and closing within ${H.num(c.baja_meses)} month of stopping. Abolishing the 037 only changed the form, not the deadlines in the tax management regulation, which was not amended.` },
        { q: 'Where do I download the receipt for an old modelo 037?', a: 'On the AEAT website, in the section for consulting returns already filed, using your certificate or Cl@ve. Receipts for 037s filed before the abolition are still there. If you need to prove your current position, also request a census status certificate, which is what banks and public bodies usually ask for.' },
        { q: 'Did modelo 037 register me with social security?', a: 'No, it never did, and neither does the 036. Registering and closing with the self-employed scheme are handled on the Import@ss portal of the social security treasury. They are two separate steps, best done with the same date and the same activity.' },
        { q: 'Can I be penalised for having used modelo 037 instead of the 036?', a: 'No, if you filed it before the abolition, when it was a valid form and you met its conditions. If after the abolition you failed to report a change because you could not find the 037, you are late: file it now on the 036, before any request from the tax agency, to reduce any penalty.' },
      ];
    },
  },
});
