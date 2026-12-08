import Muenchen from './muenchen.js';
import Leipzig from './leipzig.js';
import Wuppertal from './wuppertal.js';
import Augsburg from './augsburg.js';
import Aachen from './aachen.js';
import Mainz from './mainz.js';
import Potsdam from './potsdam.js';
import Heidelberg from './heidelberg.js';
import Wuerzburg from './wuerzburg.js';
import Trier from './trier.js';
import Hildesheim from './hildesheim.js';

export default function RegalC({ waehrung, rabatt }) {
  return (
    <div className="regal">
      <Muenchen waehrung={waehrung} rabatt={rabatt} />
      <Leipzig waehrung={waehrung} rabatt={rabatt} />
      <Wuppertal waehrung={waehrung} rabatt={rabatt} />
      <Augsburg waehrung={waehrung} rabatt={rabatt} />
      <Aachen waehrung={waehrung} rabatt={rabatt} />
      <Mainz waehrung={waehrung} rabatt={rabatt} />
      <Potsdam waehrung={waehrung} rabatt={rabatt} />
      <Heidelberg waehrung={waehrung} rabatt={rabatt} />
      <Wuerzburg waehrung={waehrung} rabatt={rabatt} />
      <Trier waehrung={waehrung} rabatt={rabatt} />
      <Hildesheim waehrung={waehrung} rabatt={rabatt} />
    </div>
  );
}
