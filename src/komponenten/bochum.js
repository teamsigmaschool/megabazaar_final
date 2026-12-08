// kopiert von kachel_final_v2_NEU.js
export default function Bochum({ waehrung, rabatt }) {
  return (
        <div className="kachel k2" style={{ background: '#f3d0ff', border: '2px dashed red' }}>
          <span className="klein">Art.-Nr. 97778</span>
          <h4>Radio Küchenmodell</h4>
          <p className="preis">NUR 119,67 {waehrung}</p>
          <small>statt 398,90 (-{rabatt}%)</small>
        </div>
  );
}
