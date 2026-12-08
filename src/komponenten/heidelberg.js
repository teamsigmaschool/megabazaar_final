export default function Heidelberg({ waehrung, rabatt }) {
  return (
        <div className="kachel" style={{ background: '#c9f2c7' }}>
          <b className="rot blink">SUPER ANGEBOT</b>
          <div className="titel">Sonnenbrille Nachtmodus</div>
          <s>157,90 {waehrung}</s>
          <span className="preis"> -{rabatt}% = 47,37 {waehrung}</span>
        </div>
  );
}
