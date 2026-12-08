// alt: <font color='red'>
export default function Mainz({ waehrung, rabatt }) {
  return (
        <div className="kachel" style={{ background: '#ffe9a8' }}>
          <b className="rot blink">SUPER ANGEBOT</b>
          <div className="titel">Mikroskop Anfänger</div>
          <s>57,90 {waehrung}</s>
          <span className="preis"> -{rabatt}% = 17,37 {waehrung}</span>
        </div>
  );
}
