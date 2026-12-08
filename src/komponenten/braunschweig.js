// alt: <font color='red'>
export default function Braunschweig({ waehrung, rabatt }) {
  return (
        <div className="kachel" style={{ background: '#fff27a' }}>
          <b className="rot blink">SUPER ANGEBOT</b>
          <div className="titel">Antenne Zimmer</div>
          <s>194,90 {waehrung}</s>
          <span className="preis"> -{rabatt}% = 58,47 {waehrung}</span>
        </div>
  );
}
