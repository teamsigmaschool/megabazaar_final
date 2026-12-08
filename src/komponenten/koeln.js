// alt: <font color='red'>
export default function Koeln({ waehrung, rabatt, extra }) {
  return (
        <div className="kachel k4" style={{ background: '#c9f2c7' }}>
          <div className="band">UNIKAT</div>
          <div>Spielkonsole Retro</div>
          <div className="preis">7,77 {waehrung} <s>25,90</s></div>
          <div className="klein">Rabatt: {rabatt}%</div>
        </div>
  );
}
