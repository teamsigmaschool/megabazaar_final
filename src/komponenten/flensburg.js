// alt: <font color='red'>
export default function Flensburg({ waehrung, rabatt }) {
  return (
        <div className="kachel" style={{ background: '#ffd0d0' }}>
          <b className="rot blink">SUPER ANGEBOT</b>
          <div className="titel">Mauspad XXL</div>
          <s>243,90 {waehrung}</s>
          <span className="preis"> -{rabatt}% = 73,17 {waehrung}</span>
        </div>
  );
}
