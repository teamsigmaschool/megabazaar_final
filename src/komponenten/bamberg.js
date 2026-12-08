// kopiert von kachel_final_v2_NEU.js
export default function Bamberg({ waehrung, rabatt }) {
  return (
        <div className="kachel k3" style={{ background: '#e8e8e8' }}>
          <font color="red"><b>!!!</b></font> <u>Webcam Unschärfe Edition</u> <font color="red"><b>!!!</b></font>
          <br />
          <i>85,77 {waehrung}</i> <span className="blink">JETZT</span>
          <br />
          <span className="klein">(vorher 285,90, -{rabatt}%)</span>
        </div>
  );
}
