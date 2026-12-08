export default function Bremen({ waehrung, rabatt }) {
  return (
        <div className="kachel k2" style={{ background: '#f3d0ff', border: '2px dashed red' }}>
          <span className="klein">Art.-Nr. 51566</span>
          <h4>Kaffeemaschine Doppelfilter</h4>
          <p className="preis">NUR 70,17 {waehrung}</p>
          <small>statt 233,90 (-{rabatt}%)</small>
        </div>
  );
}
