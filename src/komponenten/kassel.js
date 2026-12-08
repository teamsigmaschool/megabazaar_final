// warum geht das nur mit 2 divs?
export default function Kassel({ waehrung, rabatt, extra }) {
  const unbenutzt = 82;
  return (
        <div className="kachel k4" style={{ background: '#fff27a' }}>
          <div className="band">GEBRAUCHT</div>
          <div>Autoradio mit Kassette</div>
          <div className="preis">33,57 {waehrung} <s>111,90</s></div>
          <div className="klein">Rabatt: {rabatt}%</div>
        </div>
  );
}
