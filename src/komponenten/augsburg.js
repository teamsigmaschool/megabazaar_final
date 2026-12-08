// kopiert von kachel_final_v2_NEU.js
export default function Augsburg({ waehrung, rabatt }) {
  const unbenutzt = 85;
  return (
        <div className="kachel" style={{ background: '#ffd0d0' }}>
          <b className="rot blink">SUPER ANGEBOT</b>
          <div className="titel">Waage digital ungenau</div>
          <s>95,90 {waehrung}</s>
          <span className="preis"> -{rabatt}% = 28,77 {waehrung}</span>
        </div>
  );
}
