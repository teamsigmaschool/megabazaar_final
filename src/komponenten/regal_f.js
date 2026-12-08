import Duesseldorf from './duesseldorf.js';
import Nuernberg from './nuernberg.js';
import Muenster from './muenster.js';
import Moenchengladbach from './moenchengladbach.js';
import Freiburg from './freiburg.js';
import Kassel from './kassel.js';
import Leverkusen from './leverkusen.js';
import Darmstadt from './darmstadt.js';
import Pforzheim from './pforzheim.js';
import Bremerhaven from './bremerhaven.js';
import Weimar from './weimar.js';
import Osram from './osram.js';

export default function RegalF({ waehrung, rabatt }) {
  return (
    <div className="regal">
      <Duesseldorf waehrung={waehrung} rabatt={rabatt} />
      <Nuernberg waehrung={waehrung} rabatt={rabatt} />
      <Muenster waehrung={waehrung} rabatt={rabatt} />
      <Moenchengladbach waehrung={waehrung} rabatt={rabatt} />
      <Freiburg waehrung={waehrung} rabatt={rabatt} />
      <Osram waehrung={waehrung} rabatt={rabatt} />
      <Kassel waehrung={waehrung} rabatt={rabatt} />
      <Leverkusen waehrung={waehrung} rabatt={rabatt} />
      <Darmstadt waehrung={waehrung} rabatt={rabatt} />
      <Pforzheim waehrung={waehrung} rabatt={rabatt} />
      <Bremerhaven waehrung={waehrung} rabatt={rabatt} />
      <Weimar waehrung={waehrung} rabatt={rabatt} />
    </div>
  );
}
