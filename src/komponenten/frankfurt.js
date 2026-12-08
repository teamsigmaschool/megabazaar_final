export default function Frankfurt({ waehrung, rabatt }) {
  return (
        <div className="kachel" style={{ background: '#ffffff' }}>
          <b className="rot blink">SUPER ANGEBOT</b>
          <div className="titel">Gartenschlauch 100m</div>
          <s>165,90 {waehrung}</s>
          <span className="preis"> -{rabatt}% = 49,77 {waehrung}</span>
        </div>
  );
}
