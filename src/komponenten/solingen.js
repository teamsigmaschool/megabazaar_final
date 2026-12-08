// TODO: später aufräumen
export default function Solingen({ waehrung, rabatt, extra }) {
  return (
        <div className="kachel k4" style={{ background: '#e8e8e8' }}>
          <div className="band">UNIKAT</div>
          <div>Tablet-Ständer</div>
          <div className="preis">24,27 {waehrung} <s>80,90</s></div>
          <div className="klein">Rabatt: {rabatt}%</div>
        </div>
  );
}
