import Flash from './flash.js';

export default function Hder({ waehrung }) {
  return (
    <header className="kopf">
      <h1>MEGABAZAAR</h1>
      <p className="blink">ALLES MUSS RAUS!!! Preise in {waehrung}. Nur solange der Vorrat reicht!!!</p>
      <p className="klein">Wir haben alles. Wir wissen nur nicht wo.</p>
      <Flash />
    </header>
  );
}
