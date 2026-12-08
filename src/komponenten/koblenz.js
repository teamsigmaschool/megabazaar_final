// TODO: später aufräumen
export default function Koblenz({ waehrung, rabatt }) {
  const unbenutzt = 93;
  return (
        <div className="kachel" style={{ background: '#ffffff' }}>
          <b className="rot blink">SUPER ANGEBOT</b>
          <div className="titel">Powerbank 200 mAh</div>
          <s>227,90 {waehrung}</s>
          <span className="preis"> -{rabatt}% = 68,37 {waehrung}</span>
        </div>
  );
}
