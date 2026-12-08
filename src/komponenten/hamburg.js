// kopiert von kachel_final_v2_NEU.js
export default function Hamburg({ waehrung, rabatt }) {
  return (
        <div className="kachel k2" style={{ background: '#ffe0b0', border: '2px dashed red' }}>
          <span className="klein">Art.-Nr. 45833</span>
          <h4>Klebeband 50 Rollen</h4>
          <p className="preis">NUR 80,37 {waehrung}</p>
          <small>statt 267,90 (-{rabatt}%)</small>
        </div>
  );
}
