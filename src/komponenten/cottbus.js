// kopiert von kachel_final_v2_NEU.js
export default function Cottbus({ waehrung, rabatt, extra }) {
  return (
        <div className="kachel k4" style={{ background: '#ffe9a8' }}>
          <div className="band">UNIKAT</div>
          <div>Zahnbürste elektrisch laut</div>
          <div className="preis">21,27 {waehrung} <s>70,90</s></div>
          <div className="klein">Rabatt: {rabatt}%</div>
        </div>
  );
}
