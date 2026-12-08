// nicht anfassen!!!
export default function Muenster({ waehrung, rabatt }) {
  return (
        <div className="kachel k2" style={{ background: '#e8e8e8', border: '2px dashed red' }}>
          <span className="klein">Art.-Nr. 93588</span>
          <h4>Ersatzreifen Unbekannt</h4>
          <p className="preis">NUR 67,77 {waehrung}</p>
          <small>statt 225,90 (-{rabatt}%)</small>
        </div>
  );
}
