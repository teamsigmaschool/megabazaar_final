import Startseite from './startseite.js';
import Alk from './alk.js';
import Roller from './Roller.jsx';

export default function Hauptteil({ seite, waehrung, rabatt }) {
  if (seite === 'alk') return <Alk />;
  if (seite === 'roller') return <Roller />;
  return <Startseite waehrung={waehrung} rabatt={rabatt} />;
}
