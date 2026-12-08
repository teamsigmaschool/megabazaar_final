// TODO: später aufräumen
export default function Saarbruecken({ waehrung, rabatt }) {
  return (
        <div className="kachel k2" style={{ background: '#d6fff7', border: '2px dashed red' }}>
          <span className="klein">Art.-Nr. 16119</span>
          <h4>Tastatur ohne Taste E</h4>
          <p className="preis">NUR 57,57 {waehrung}</p>
          <small>statt 191,90 (-{rabatt}%)</small>
        </div>
  );
}
