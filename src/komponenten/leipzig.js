export default function Leipzig({ waehrung, rabatt }) {
  return (
        <div className="kachel" style={{ background: '#fff27a' }}>
          <b className="rot blink">SUPER ANGEBOT</b>
          <div className="titel">Wasserkocher 0,3 Liter</div>
          <s>336,90 {waehrung}</s>
          <span className="preis"> -{rabatt}% = 101,07 {waehrung}</span>
        </div>
  );
}
