/** Calculatrice trimestrielle de l'accueil (303 + 130 + plazo) : la spec `trimestre` de lib/minis, rendue par MiniSim. */
import MiniSim from './MiniSim';
export default function TrimestreCalc({ lang, id }: { lang: string; id: string }) {
  return <MiniSim kind="trimestre" lang={lang} idPrefix={id} />;
}
