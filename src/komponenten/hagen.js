// alt: <font color='red'>
export default function Hagen({ waehrung, rabatt }) {
  return (
        <div className="kachel" style={{ background: '#ffffff' }}>
          <b className="rot blink">SUPER ANGEBOT</b>
          <div className="titel">Funkuhr (Zeit unbekannt)</div>
          <s>134,90 {waehrung}</s>
          <span className="preis"> -{rabatt}% = 40,47 {waehrung}</span>
        </div>
  );
}
