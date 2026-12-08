import Frankfurt from './frankfurt.js';
import Dresden from './dresden.js';
import Bonn from './bonn.js';
import Gelsenkirchen from './gelsenkirchen.js';
import Magdeburg from './magdeburg.js';
import Rostock from './rostock.js';
import Oldenburg from './oldenburg.js';
import Neuss from './neuss.js';
import Heilbronn from './heilbronn.js';
import Reutlingen from './reutlingen.js';
import Flensburg from './flensburg.js';

export default function RegalE({ waehrung, rabatt }) {
  return (
    <div className="regal">
      <Frankfurt waehrung={waehrung} rabatt={rabatt} />
      <Dresden waehrung={waehrung} rabatt={rabatt} />
      <Bonn waehrung={waehrung} rabatt={rabatt} />
      <Gelsenkirchen waehrung={waehrung} rabatt={rabatt} />
      <Magdeburg waehrung={waehrung} rabatt={rabatt} />
      <Rostock waehrung={waehrung} rabatt={rabatt} />
      <Oldenburg waehrung={waehrung} rabatt={rabatt} />
      <Neuss waehrung={waehrung} rabatt={rabatt} />
      <Heilbronn waehrung={waehrung} rabatt={rabatt} />
      <Reutlingen waehrung={waehrung} rabatt={rabatt} />
      <Flensburg waehrung={waehrung} rabatt={rabatt} />
    </div>
  );
}
