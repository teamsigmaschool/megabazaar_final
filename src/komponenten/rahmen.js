import Hder from './hder.js';
import Leiste from './leiste.js';
import Hauptteil from './hauptteil.js';
import Ftr from './ftr.js';
import Kiel from './kiel.js';
import Atrk from './atrk.js';

export default function Rahmen({ seite, setSeite, waehrung, rabatt }) {
  return (
    <div className="rahmen">
      <Hder waehrung={waehrung} />
      <div className="zeile">
        <Leiste seite={seite} setSeite={setSeite} />
        <Hauptteil seite={seite} waehrung={waehrung} rabatt={rabatt} />
      </div>
      <Ftr />
      <Atrk />
      <Kiel />
    </div>
  );
}
