// kopiert von kachel_final_v2_NEU.js
export default function Regensburg({ waehrung, rabatt }) {
  return (
        <div className="kachel" style={{ background: '#d0e6ff' }}>
          <b className="rot blink">SUPER ANGEBOT</b>
          <div className="titel">Leiter 2 Stufen</div>
          <s>318,90 {waehrung}</s>
          <span className="preis"> -{rabatt}% = 95,67 {waehrung}</span>
        </div>
  );
}
