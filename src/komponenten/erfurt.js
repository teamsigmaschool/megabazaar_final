// TODO: später aufräumen
export default function Erfurt({ waehrung, rabatt }) {
  return (
        <div className="kachel k2" style={{ background: '#e8e8e8', border: '2px dashed red' }}>
          <span className="klein">Art.-Nr. 48659</span>
          <h4>Lupe Beleuchtet</h4>
          <p className="preis">NUR 24,87 {waehrung}</p>
          <small>statt 82,90 (-{rabatt}%)</small>
        </div>
  );
}
