import type { Locale } from './routes';
const es = {
  updatedOn: 'Actualizado el', editorialPolicy: 'Política editorial', contactLabel: 'Contacto', reviewedBy: 'Revisado por',
  skipToContent: 'Ir al contenido', mainNav: 'Navegación principal', breadcrumbLabel: 'Ruta de navegación', breadcrumbHome: 'Inicio', menuOpen: 'Abrir el menú',
  faqTitle: 'Preguntas frecuentes', relatedCalculators: 'Páginas y calculadoras relacionadas', sourcesTitle: 'Fuentes', writtenBy: 'Escrito por',
  asOf: 'Cifras de', lastUpdated: 'cifras revisadas el', footerValidated: 'Fuentes: BOE (Ley 37/1992 del IVA, Ley 35/2006 y Reglamento del IRPF, órdenes de cada modelo) e instrucciones de la sede de la Agencia Tributaria, citadas en cada página', footerBrowser: 'Sin registro · sin correo ni teléfono · resultado al instante · gratis',
  footerDisclaimer: 'Sitio independiente publicado por Radif Partners. No somos la Agencia Tributaria ni una asesoría: no presentamos declaraciones, no asesoramos casos concretos, no vendemos nada y no cobramos comisiones. Las calculadoras aplican la normativa publicada para 2026 y 2027; lo que cuenta es lo que presentas en la sede de la AEAT. Los resultados son orientativos y no constituyen asesoramiento fiscal.', footerPopular: '', notFound: 'Esta página no existe.',
  readMore: 'Seguir leyendo',
};
const en: typeof es = {
  updatedOn: 'Updated on', editorialPolicy: 'Editorial policy', contactLabel: 'Contact', reviewedBy: 'Checked by',
  skipToContent: 'Skip to content', mainNav: 'Main navigation', breadcrumbLabel: 'Breadcrumb', breadcrumbHome: 'Home', menuOpen: 'Open menu',
  faqTitle: 'Frequently asked questions', relatedCalculators: 'Related pages and calculators', sourcesTitle: 'Sources', writtenBy: 'Written by',
  asOf: 'Figures for', lastUpdated: 'figures checked on', footerValidated: 'Sources: the Spanish Official Gazette (VAT Act 37/1992, Income Tax Act 35/2006 and its Regulation, the order approving each return) and the instructions of the tax agency (AEAT), cited on every page', footerBrowser: 'No account · no email or phone number · instant result · free',
  footerDisclaimer: 'Independent site published by Radif Partners. We are not the Spanish tax agency (AEAT) nor a tax adviser: we file no returns, give no individual advice, sell nothing and take no commission. The calculators apply the rules published for 2026 and 2027; what counts is what you file on the AEAT website. Results are estimates and not tax advice.', footerPopular: '', notFound: 'This page does not exist.',
  readMore: 'Read more',
};
export function t(lang: Locale) { return lang === 'en' ? en : es; }
