// nicht anfassen!!!
export default function Heilbronn({ waehrung, rabatt }) {
  return (
        <div className="kachel" style={{ background: '#fff27a' }}>
          <b className="rot blink">SUPER ANGEBOT</b>
          <div className="titel">Armbanduhr Taucher</div>
          <s>104,90 {waehrung}</s>
          <span className="preis"> -{rabatt}% = 31,47 {waehrung}</span>
        </div>
  );
}
