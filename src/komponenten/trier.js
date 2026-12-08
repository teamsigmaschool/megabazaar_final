// TODO: später aufräumen
export default function Trier({ waehrung, rabatt }) {
  return (
        <div className="kachel" style={{ background: '#fff27a' }}>
          <b className="rot blink">SUPER ANGEBOT</b>
          <div className="titel">Handyhalter Saugnapf</div>
          <s>324,90 {waehrung}</s>
          <span className="preis"> -{rabatt}% = 97,47 {waehrung}</span>
        </div>
  );
}
