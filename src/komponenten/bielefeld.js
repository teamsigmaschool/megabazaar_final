// kopiert von kachel_final_v2_NEU.js
export default function Bielefeld({ waehrung, rabatt, extra }) {
  const unbenutzt = 52;
  return (
        <div className="kachel k4" style={{ background: '#c9f2c7' }}>
          <div className="band">DEFEKT?</div>
          <div>Disketten 100er Pack</div>
          <div className="preis">77,97 {waehrung} <s>259,90</s></div>
          <div className="klein">Rabatt: {rabatt}%</div>
        </div>
  );
}
