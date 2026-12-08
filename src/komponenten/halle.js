// warum geht das nur mit 2 divs?
export default function Halle({ waehrung, rabatt, extra }) {
  return (
        <div className="kachel k4" style={{ background: '#e8e8e8' }}>
          <div className="band">DEFEKT?</div>
          <div>Toaster Turbo</div>
          <div className="preis">106,17 {waehrung} <s>353,90</s></div>
          <div className="klein">Rabatt: {rabatt}%</div>
        </div>
  );
}
