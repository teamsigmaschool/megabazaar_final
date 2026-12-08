import RegalA from './regal_a.js';
import RegalB from './regal_b.js';
import RegalC from './regal_c.js';
import RegalD from './regal_d.js';
import RegalE from './regal_e.js';
import RegalF from './regal_f.js';

export default function Mitte({ waehrung, rabatt }) {
  return (
    <div className="mitte">
      <RegalA waehrung={waehrung} rabatt={rabatt} />
      <RegalB waehrung={waehrung} rabatt={rabatt} />
      <RegalC waehrung={waehrung} rabatt={rabatt} />
      <RegalD waehrung={waehrung} rabatt={rabatt} />
      <RegalE waehrung={waehrung} rabatt={rabatt} />
      <RegalF waehrung={waehrung} rabatt={rabatt} />
    </div>
  );
}
