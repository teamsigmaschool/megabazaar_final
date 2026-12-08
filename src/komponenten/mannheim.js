// kopiert von kachel_final_v2_NEU.js
export default function Mannheim({ waehrung, rabatt, extra }) {
  return (
        <div className="kachel k4" style={{ background: '#d0e6ff' }}>
          <div className="band">NEU</div>
          <div>Kabel-Verwirrung 12-fach</div>
          <div className="preis">59,97 {waehrung} <s>199,90</s></div>
          <div className="klein">Rabatt: {rabatt}%</div>
        </div>
  );
}
