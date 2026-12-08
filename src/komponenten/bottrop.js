// nicht anfassen!!!
export default function Bottrop({ waehrung, rabatt, extra }) {
  const unbenutzt = 62;
  return (
        <div className="kachel k4" style={{ background: '#d0e6ff' }}>
          <div className="band">GEBRAUCHT</div>
          <div>Taschenmesser 47 Teile</div>
          <div className="preis">73,77 {waehrung} <s>245,90</s></div>
          <div className="klein">Rabatt: {rabatt}%</div>
        </div>
  );
}
