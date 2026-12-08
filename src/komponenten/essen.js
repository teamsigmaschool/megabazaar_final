// TODO: später aufräumen
export default function Essen({ waehrung, rabatt, extra }) {
  return (
        <div className="kachel k4" style={{ background: '#c9f2c7' }}>
          <div className="band">RESTPOSTEN</div>
          <div>Wecker laut</div>
          <div className="preis">74,37 {waehrung} <s>247,90</s></div>
          <div className="klein">Rabatt: {rabatt}%</div>
        </div>
  );
}
