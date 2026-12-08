// TODO: später aufräumen
export default function Freiburg({ waehrung, rabatt }) {
  return (
        <div className="kachel k2" style={{ background: '#ffe0b0', border: '2px dashed red' }}>
          <span className="klein">Art.-Nr. 25983</span>
          <h4>Gartenzwerg LED</h4>
          <p className="preis">NUR 75,57 {waehrung}</p>
          <small>statt 251,90 (-{rabatt}%)</small>
        </div>
  );
}
