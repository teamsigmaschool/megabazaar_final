// kopiert von kachel_final_v2_NEU.js
export default function Hildesheim({ waehrung, rabatt }) {
  return (
        <div className="kachel k3" style={{ background: '#ffd0d0' }}>
          <font color="red"><b>!!!</b></font> <u>Router (fast neu)</u> <font color="red"><b>!!!</b></font>
          <br />
          <i>14,67 {waehrung}</i> <span className="blink">JETZT</span>
          <br />
          <span className="klein">(vorher 48,90, -{rabatt}%)</span>
        </div>
  );
}
