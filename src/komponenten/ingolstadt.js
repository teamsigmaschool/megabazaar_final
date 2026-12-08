// kopiert von kachel_final_v2_NEU.js
export default function Ingolstadt({ waehrung, rabatt }) {
  return (
        <div className="kachel k2" style={{ background: '#d0e6ff', border: '2px dashed red' }}>
          <span className="klein">Art.-Nr. 68847</span>
          <h4>Netzteil Universal-ish</h4>
          <p className="preis">NUR 63,27 {waehrung}</p>
          <small>statt 210,90 (-{rabatt}%)</small>
        </div>
  );
}
