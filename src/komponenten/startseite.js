import Lnv from './lnv.js';
import Flug from './flug.js';
import Mitte from './mitte.js';

export default function Startseite({ waehrung, rabatt }) {
  return (
    <main className="startseite">
      <div className="rechts_spalte">
        <Lnv />
        <Flug />
      </div>
      <Mitte waehrung={waehrung} rabatt={rabatt} />
    </main>
  );
}
