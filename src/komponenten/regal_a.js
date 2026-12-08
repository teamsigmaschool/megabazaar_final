import Berlin from './berlin.js';
import Dortmund from './dortmund.js';
import Duisburg from './duisburg.js';
import Karlsruhe from './karlsruhe.js';
import Braunschweig from './braunschweig.js';
import Krefeld from './krefeld.js';
import Hagen from './hagen.js';
import Osnabrueck from './osnabrueck.js';
import Regensburg from './regensburg.js';
import Goettingen from './goettingen.js';
import Koblenz from './koblenz.js';
import Bamberg from './bamberg.js';

export default function RegalA({ waehrung, rabatt }) {
  return (
    <div className="regal">
      <Berlin waehrung={waehrung} rabatt={rabatt} />
      <Dortmund waehrung={waehrung} rabatt={rabatt} />
      <Duisburg waehrung={waehrung} rabatt={rabatt} />
      <Karlsruhe waehrung={waehrung} rabatt={rabatt} />
      <Braunschweig waehrung={waehrung} rabatt={rabatt} />
      <Krefeld waehrung={waehrung} rabatt={rabatt} />
      <Hagen waehrung={waehrung} rabatt={rabatt} />
      <Osnabrueck waehrung={waehrung} rabatt={rabatt} />
      <Regensburg waehrung={waehrung} rabatt={rabatt} />
      <Goettingen waehrung={waehrung} rabatt={rabatt} />
      <Koblenz waehrung={waehrung} rabatt={rabatt} />
      <Bamberg waehrung={waehrung} rabatt={rabatt} />
    </div>
  );
}
