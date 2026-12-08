// TODO: später aufräumen
export default function Magdeburg({ waehrung, rabatt }) {
  return (
        <div className="kachel" style={{ background: '#ffe0b0' }}>
          <b className="rot blink">SUPER ANGEBOT</b>
          <div className="titel">Fernbedienung Universal</div>
          <s>209,90 {waehrung}</s>
          <span className="preis"> -{rabatt}% = 62,97 {waehrung}</span>
        </div>
  );
}
