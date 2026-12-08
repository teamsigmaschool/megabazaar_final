// TODO: später aufräumen
export default function Ludwigshafen({ waehrung, rabatt, extra }) {
  return (
        <div className="kachel k4" style={{ background: '#f3d0ff' }}>
          <div className="band">GEBRAUCHT</div>
          <div>Ladekabel Ersatz Ersatz</div>
          <div className="preis">75,87 {waehrung} <s>252,90</s></div>
          <div className="klein">Rabatt: {rabatt}%</div>
        </div>
  );
}
