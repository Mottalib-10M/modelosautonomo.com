/**
 * Un <script is:inline>{`…`}</script> d'Astro sort le texte brut, accolades comprises : le script ne s'exécute pas
 * (bouton « Il est devant moi » de la page arnaque, 2026-11-23). Le contenu doit passer par set:html.
 */
import { describe, expect } from 'vitest';
import { itDist, pagesDist, lireDist } from '../../tests/_dist';

describe('scripts en ligne', () => {
  itDist('aucun <script> de dist/ ne commence par une accolade d’expression Astro', () => {
    const fautifs = pagesDist().filter((p) => /<script[^>]*>\s*\{\s*`/.test(lireDist(p)));
    expect(fautifs).toEqual([]);
  });
});
