export default function Oldenburg({ waehrung, rabatt }) {
  const unbenutzt = 34;
  return (
        <div className="kachel" style={{ background: '#ffffff' }}>
          <b className="rot blink">SUPER ANGEBOT</b>
          <div className="titel">Regenschirm Sturm</div>
          <s>57,90 {waehrung}</s>
          <span className="preis"> -{rabatt}% = 17,37 {waehrung}</span>
        </div>
  );
}
