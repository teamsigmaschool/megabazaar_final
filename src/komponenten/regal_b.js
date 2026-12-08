import Hamburg from './hamburg.js';
import Essen from './essen.js';
import Bochum from './bochum.js';
import Mannheim from './mannheim.js';
import Chemnitz from './chemnitz.js';
import Luebeck from './luebeck.js';
import Saarbruecken from './saarbruecken.js';
import Solingen from './solingen.js';
import Ingolstadt from './ingolstadt.js';
import Bottrop from './bottrop.js';
import Siegen from './siegen.js';
import Passau from './passau.js';
import Mecklenburg from './mecklenburg.js';

export default function RegalB({ waehrung, rabatt }) {
  return (
    <div className="regal">
      <Hamburg waehrung={waehrung} rabatt={rabatt} />
      <Essen waehrung={waehrung} rabatt={rabatt} />
      <Bochum waehrung={waehrung} rabatt={rabatt} />
      <Mannheim waehrung={waehrung} rabatt={rabatt} />
      <Chemnitz waehrung={waehrung} rabatt={rabatt} />
      <Luebeck waehrung={waehrung} rabatt={rabatt} />
      <Mecklenburg waehrung={waehrung} rabatt={rabatt} />
      <Saarbruecken waehrung={waehrung} rabatt={rabatt} />
      <Solingen waehrung={waehrung} rabatt={rabatt} />
      <Ingolstadt waehrung={waehrung} rabatt={rabatt} />
      <Bottrop waehrung={waehrung} rabatt={rabatt} />
      <Siegen waehrung={waehrung} rabatt={rabatt} />
      <Passau waehrung={waehrung} rabatt={rabatt} />
    </div>
  );
}
