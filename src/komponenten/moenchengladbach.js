// warum geht das nur mit 2 divs?
export default function Moenchengladbach({ waehrung, rabatt, extra }) {
  return (
        <div className="kachel k4" style={{ background: '#ffd0d0' }}>
          <div className="band">UNIKAT</div>
          <div>Taschenrechner solar</div>
          <div className="preis">2,37 {waehrung} <s>7,90</s></div>
          <div className="klein">Rabatt: {rabatt}%</div>
        </div>
  );
}
