import { useState } from 'react';
import Bodiss from './Bodiss.jsx';

export default function Roller() {
  const [powerStatus, setPowerStatus] = useState('off');

  return (
    <main className="roller">
      <h2>elschooter</h2>
      <p>Der elschooter mit allen Teilen. Zum Einschalten auf den Lenker klicken.</p>
      <div className="roller_feld">
        <img src="/images/elschooter.png" width="420" />
        <button className="lenker" onClick={() => setPowerStatus('on')}>Lenker</button>
        <Bodiss powerStatus={powerStatus} />
      </div>
    </main>
  );
}
