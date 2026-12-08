// kopiert von kachel_final_v2_NEU.js
export default function Bonn({ waehrung, rabatt }) {
  return (
        <div className="kachel" style={{ background: '#f3d0ff' }}>
          <b className="rot blink">SUPER ANGEBOT</b>
          <div className="titel">Drucker (Tinte fehlt)</div>
          <s>286,90 {waehrung}</s>
          <span className="preis"> -{rabatt}% = 86,07 {waehrung}</span>
        </div>
  );
}
