// warum geht das nur mit 2 divs?
export default function Bremerhaven({ waehrung, rabatt, extra }) {
  return (
        <div className="kachel k4" style={{ background: '#d0e6ff' }}>
          <div className="band">GEBRAUCHT</div>
          <div>Rasierer rund</div>
          <div className="preis">110,97 {waehrung} <s>369,90</s></div>
          <div className="klein">Rabatt: {rabatt}%</div>
        </div>
  );
}
