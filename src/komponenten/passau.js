export default function Passau({ waehrung, rabatt, extra }) {
  return (
        <div className="kachel k4" style={{ background: '#ffe9a8' }}>
          <div className="band">NEU</div>
          <div>Monitor 14 Zoll Röhre</div>
          <div className="preis">4,77 {waehrung} <s>15,90</s></div>
          <div className="klein">Rabatt: {rabatt}%</div>
        </div>
  );
}
