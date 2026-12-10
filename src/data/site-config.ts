/** Configuration centrale du site (générée par new-site.py). */
export const SITE_URL = "https://modelosautonomo.com";
export const SITE_NAMES: Record<string, string> = {"es": "Modelos Autónomo", "en": "Modelos Autónomo"};
// Partie du nom affichée en couleur dans l'en-tête (RECETTE §10.3), « » pour aucune.
export const BRAND_ACCENT = "";
export const LANG_TAGS: Record<string, string> = {"es": "es-ES", "en": "en-ES"};
export const OG_LOCALES: Record<string, string> = {"es": "es_ES", "en": "en_GB"};
export const LOCALE_TAG = 'es-ES';
export const CURRENCY = 'EUR';
export const YEAR = 2026;
/** Année de création du site — signal d'ancienneté (RECETTE §8.0). */
export const SITE_FOUNDED = '2026-11-25';
/** Date du dernier vrai changement du contenu, tirée de git par scripts/date-maj.mjs (MASTERFACTORY IV.8.2). */
export { date as LAST_UPDATED } from './date-maj.json';
export const AUTHOR_NAME = 'Radif Partners';
export const AUTHOR_ROLE: Record<string, string> = {"es": "Editor de calculadoras independientes de los modelos de la AEAT para autónomos: IVA (303, 390, 349), IRPF (130, 131), retenciones (111, 115, 190, 180), censo (036) y declaraciones informativas (347)", "en": "Publisher of independent calculators for the Spanish tax-agency (AEAT) returns of the self-employed: VAT (303, 390, 349), income-tax prepayments (130, 131), withholdings (111, 115, 190, 180), registration (036) and information returns (347)"};
export const AUTHOR_DESC: Record<string, string> = {"es": "Radif Partners es un editor independiente. Para Modelos Autónomo lee en el BOE la Ley 37/1992 del IVA y su Reglamento, la Ley 35/2006 y el Reglamento del IRPF (RD 439/2007), las órdenes ministeriales que aprueban cada modelo y las instrucciones de la sede de la Agencia Tributaria; con ello construye calculadoras que funcionan solo en tu navegador. No es la Agencia Tributaria, no presenta declaraciones y no presta asesoramiento fiscal.", "en": "Radif Partners is an independent publisher. For Modelos Autónomo it reads, in the Spanish Official Gazette (BOE), the VAT Act 37/1992 and its Regulation, the Income Tax Act 35/2006 and its Regulation (RD 439/2007), the ministerial orders approving each return, and the instructions on the tax agency's website, and turns them into calculators that run only in your browser. It is not the tax agency, files no returns and gives no tax advice."};
/** Sujets sur lesquels l'editeur est competent (schema.org knowsAbout). Ce sont les
 *  themes reellement traites par le site, pas une liste de mots-cles : un sujet
 *  declare ici sans page qui le couvre est une declaration fausse. */
export const KNOWS_ABOUT: Record<string, string[]> = {"es": ["Modelo 303 de IVA trimestral", "Modelo 130 de pago fraccionado del IRPF", "Retenciones de los modelos 111 y 115", "Declaraciones informativas 347, 349, 190 y 180", "Censo de empresarios: modelo 036", "Calendario fiscal del autónomo"], "en": ["Spanish quarterly VAT return (modelo 303)", "Spanish income-tax prepayment (modelo 130)", "Withholding returns 111 and 115", "Information returns 347, 349, 190 and 180", "Spanish tax registration (modelo 036)", "Tax calendar of the self-employed in Spain"]};
export const CONTACT_EMAIL = "contacto@modelosautonomo.com";
export const THEME_COLOR = '#AA151B';
export const LOGO_SYMBOL = 'M';
export const BING_VERIFY_CODE = '';
export const GOOGLE_VERIFY_CODE = '';
/** Régime : 'none' pour tous les sites (RECETTE §15.6, décision de l'éditeur du 2026-10-06) :
 *  aucun bandeau ; Clarity chargé en mode sans cookie (consentv2 denied) ; GA4 avec cookies si GA4_ID.
 *  'opt-in' / 'notice' ne servent plus qu'aux sites anciens qui les portent encore. */
export const CONSENT_MODE: 'opt-in' | 'notice' | 'none' = 'none';
/** Propriété Google Analytics 4 (décision de l'éditeur du 2026-10-17, RECETTE §15.6) : GA4 normal,
 *  avec cookies _ga / _ga_<ID> (390 jours), sans bandeau, publicité refusée. Créée par
 *  `seo-platform/scripts/create-ga4.ts accounts/372759688` (RECETTE §15.3, étape 15), puis
 *  pages légales régénérées : `python3 scripts/gen-legal-pages.py .`. Vide = pas de GA4. */
export const GA4_ID = 'G-1Q8GNZ1PS2';
/** Projet Microsoft Clarity (compte amradif), chargé sans cookie. Vide = aucune mesure. */
export const CLARITY_ID = 'zkww87ogc4';
export const INDEXNOW_KEY = 'cb87310631a9c27f746b5da5032e0693';

/* ------------------------------------------------------------------------- *
 * IDENTITÉ LÉGALE — À COMPLÉTER AVANT LA MISE EN LIGNE
 * Ces champs alimentent la mention légale du pays, la politique de confidentialité,
 * la page contact et le schema Organization. Un champ vide s'affiche en jaune
 * sur le site. Contrôle : `npm run check:legal`.
 * ------------------------------------------------------------------------- */
export interface LegalHosting { name: string; address: string; phone: string; url: string }
export interface LegalIdentity {
  entityName: string; legalForm: string; street: string; postalCode: string; city: string;
  country: string; phone: string; registerLabel: string; registerNumber: string;
  vatLabel: string; vatNumber: string; jurisdiction: string;
  supervisoryAuthority: string; supervisoryAuthorityUrl: string; hosting: LegalHosting;
}
export const LEGAL: LegalIdentity = {
  entityName: "Radif Partners",  // raison sociale (portefeuille : Radif Partners)
  legalForm: '',             // ex. entreprise individuelle, SASU, GmbH, eenmanszaak
  street: "49 rue du Ressort",
  postalCode: "63000",
  city: "Clermont-Ferrand",
  country: "Francia / France",
  phone: '',                 // ligne de contact publiée
  registerLabel: "SIREN",
  registerNumber: '',
  vatLabel: "NIF-IVA",
  vatNumber: '',             // laisser vide si non assujetti
  jurisdiction: "France",
  supervisoryAuthority: "Commission nationale de l'informatique et des libertés (CNIL)",
  supervisoryAuthorityUrl: "https://www.cnil.fr",
  hosting: { name: 'GitHub, Inc. (GitHub Pages)', address: '88 Colin P Kelly Jr Street, San Francisco, CA 94107, United States', phone: '', url: 'https://pages.github.com' },
};

/** Champs sans lesquels le site ne doit pas être mis en ligne. */
export const LEGAL_REQUIRED: Array<keyof LegalIdentity> = ['entityName', 'street', 'postalCode', 'city']; // legalForm vide à dessein, convention du portefeuille (2026-11-13)

/** Profils publics de l'auteur (schema.org sameAs). Laisser vide si aucun. */
export const AUTHOR_SAME_AS: string[] = [];

/** Rythme de revue éditoriale annoncé sur le site, en mois. */
export const REVIEW_CYCLE_MONTHS = 12;
