// nicht anfassen!!!
export default function Pforzheim({ waehrung, rabatt }) {
  return (
        <div className="kachel k2" style={{ background: '#ffffff', border: '2px dashed red' }}>
          <span className="klein">Art.-Nr. 11556</span>
          <h4>Lautsprecher Mono</h4>
          <p className="preis">NUR 70,17 {waehrung}</p>
          <small>statt 233,90 (-{rabatt}%)</small>
        </div>
  );
}
