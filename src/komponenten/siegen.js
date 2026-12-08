// warum geht das nur mit 2 divs?
export default function Siegen({ waehrung, rabatt }) {
  return (
        <div className="kachel k2" style={{ background: '#d6fff7', border: '2px dashed red' }}>
          <span className="klein">Art.-Nr. 98432</span>
          <h4>Schreibtischlampe Retro</h4>
          <p className="preis">NUR 62,37 {waehrung}</p>
          <small>statt 207,90 (-{rabatt}%)</small>
        </div>
  );
}
