import { route, type Locale } from './routes';
import { PAGES, pageById } from '../lib/guides';
export interface NavLink { href: string; label: string } export interface NavCategory { label: string; links: NavLink[] }
const CORE: Record<Locale, Record<string, string>> = {
  es: { home: 'Calculadora trimestral del autónomo', method: 'Metodología y fuentes', about: 'Quiénes somos', widget: 'Insertar la calculadora', contact: 'Contacto', editorial: 'Política editorial', privacy: 'Privacidad', terms: 'Aviso legal', cookies: 'Cookies' },
  en: { home: 'Quarterly tax calculator', method: 'Method and sources', about: 'About', widget: 'Embed the calculator', contact: 'Contact', editorial: 'Editorial policy', privacy: 'Privacy', terms: 'Legal notice', cookies: 'Cookies' },
};
export const label = (id: string, lang: Locale) => CORE[lang][id] ?? pageById(id)?.[lang].nav ?? id;
const link = (id: string, lang: Locale): NavLink => ({ href: route(id, lang), label: label(id, lang) });
// Trame 2026-11-25 (§17.9) : menu par situation du lecteur, ≤ 7 rubriques, ≤ 7 liens, une ligne `sub` sur chacune ;
// libellés courts (en-tête à 1 024 px). Les groupes du contenu (`group`) ne servent plus au menu.
const SITUACIONES: Array<{ es: [string, string]; en: [string, string]; ids: string[] }> = [
  { es: ['Cada trimestre', 'IVA e IRPF que presentas cada tres meses'], en: ['Every quarter', 'VAT and income tax you file every three months'], ids: ['modelo-303', 'modelo-130', 'declaracion-trimestral-iva', 'iva-autonomos', 'modelo-131', 'modelo-349'] },
  { es: ['Cada año', 'Resúmenes de enero y la renta'], en: ['Every year', 'January summaries and the annual tax return'], ids: ['modelo-390', 'modelo-347', 'irpf-autonomos'] },
  { es: ['Pago a otros', 'Si pagas a profesionales, empleados o un alquiler'], en: ['Paying others', 'If you pay freelancers, staff or rent'], ids: ['modelo-111', 'modelo-190', 'modelo-115', 'modelo-180'] },
  { es: ['Empiezo o cierro', 'Alta, cambios, baja y sociedad'], en: ['Start or close', 'Registering, changes, closing and companies'], ids: ['modelo-036', 'modelo-037', 'baja-autonomo', 'autonomo-societario'] },
];
export const navCategories = (lang: Locale): Array<NavCategory & { sub: string }> => SITUACIONES.map((s) => ({ label: s[lang][0], sub: s[lang][1], links: s.ids.filter((id) => pageById(id)).map((id) => link(id, lang)) })).filter((c) => c.links.length);
// Toutes les pages du contenu sont dans le menu (une page oubliée dans SITUACIONES ferait échouer le test du site).
export const pagesHorsMenu = () => PAGES.filter((p) => !SITUACIONES.some((s) => s.ids.includes(p.id))).map((p) => p.id);
export const navDirect = (_lang: Locale): NavLink[] => [];
export const footerColumns = (lang: Locale): NavCategory[] => [...navCategories(lang), { label: lang === 'es' ? 'El sitio' : 'Site', links: ['home', 'method', 'about', 'contact', 'editorial', 'widget', 'terms', 'privacy', 'cookies'].map((i) => link(i, lang)) }];
export const popularLinks = (_lang: Locale): NavLink[] => [];
