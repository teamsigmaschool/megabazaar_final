// warum geht das nur mit 2 divs?
export default function Wiesbaden({ waehrung, rabatt }) {
  return (
        <div className="kachel k2" style={{ background: '#ffe9a8', border: '2px dashed red' }}>
          <span className="klein">Art.-Nr. 78217</span>
          <h4>Wasserwaage schief</h4>
          <p className="preis">NUR 37,47 {waehrung}</p>
          <small>statt 124,90 (-{rabatt}%)</small>
        </div>
  );
}
