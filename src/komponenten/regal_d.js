import Koeln from './koeln.js';
import Bremen from './bremen.js';
import Bielefeld from './bielefeld.js';
import Wiesbaden from './wiesbaden.js';
import Halle from './halle.js';
import Erfurt from './erfurt.js';
import Ludwigshafen from './ludwigshafen.js';
import Herne from './herne.js';
import Ulm from './ulm.js';
import Recklinghausen from './recklinghausen.js';
import Cottbus from './cottbus.js';
import Wolfsburg from './wolfsburg.js';

export default function RegalD({ waehrung, rabatt }) {
  return (
    <div className="regal">
      <Koeln waehrung={waehrung} rabatt={rabatt} />
      <Bremen waehrung={waehrung} rabatt={rabatt} />
      <Bielefeld waehrung={waehrung} rabatt={rabatt} />
      <Wiesbaden waehrung={waehrung} rabatt={rabatt} />
      <Halle waehrung={waehrung} rabatt={rabatt} />
      <Wolfsburg waehrung={waehrung} rabatt={rabatt} />
      <Erfurt waehrung={waehrung} rabatt={rabatt} />
      <Ludwigshafen waehrung={waehrung} rabatt={rabatt} />
      <Herne waehrung={waehrung} rabatt={rabatt} />
      <Ulm waehrung={waehrung} rabatt={rabatt} />
      <Recklinghausen waehrung={waehrung} rabatt={rabatt} />
      <Cottbus waehrung={waehrung} rabatt={rabatt} />
    </div>
  );
}
