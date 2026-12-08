// kopiert von kachel_final_v2_NEU.js
export default function Duisburg({ waehrung, rabatt }) {
  return (
        <div className="kachel" style={{ background: '#ffe9a8' }}>
          <b className="rot blink">SUPER ANGEBOT</b>
          <div className="titel">Zelt 12 Personen</div>
          <s>257,90 {waehrung}</s>
          <span className="preis"> -{rabatt}% = 77,37 {waehrung}</span>
        </div>
  );
}
