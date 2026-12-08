// TODO: später aufräumen
export default function Berlin({ waehrung, rabatt }) {
  const unbenutzt = 16;
  return (
        <div className="kachel" style={{ background: '#fff27a' }}>
          <b className="rot blink">SUPER ANGEBOT</b>
          <div className="titel">Fahrradklingel Doppel</div>
          <s>152,90 {waehrung}</s>
          <span className="preis"> -{rabatt}% = 45,87 {waehrung}</span>
        </div>
  );
}
