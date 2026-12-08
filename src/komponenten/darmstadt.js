export default function Darmstadt({ waehrung, rabatt, extra }) {
  return (
        <div className="kachel k4" style={{ background: '#ffffff' }}>
          <div className="band">GEBRAUCHT</div>
          <div>Schlafsack Arktis</div>
          <div className="preis">78,87 {waehrung} <s>262,90</s></div>
          <div className="klein">Rabatt: {rabatt}%</div>
        </div>
  );
}
