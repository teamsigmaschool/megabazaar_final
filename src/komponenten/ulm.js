// warum geht das nur mit 2 divs?
export default function Ulm({ waehrung, rabatt, extra }) {
  return (
        <div className="kachel k4" style={{ background: '#f3d0ff' }}>
          <div className="band">RESTPOSTEN</div>
          <div>Werkzeugkoffer leer</div>
          <div className="preis">5,97 {waehrung} <s>19,90</s></div>
          <div className="klein">Rabatt: {rabatt}%</div>
        </div>
  );
}
