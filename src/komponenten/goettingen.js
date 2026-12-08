// kopiert von kachel_final_v2_NEU.js
export default function Goettingen({ waehrung, rabatt }) {
  return (
        <div className="kachel k3" style={{ background: '#c9f2c7' }}>
          <font color="red"><b>!!!</b></font> <u>Navigationsgerät 2004</u> <font color="red"><b>!!!</b></font>
          <br />
          <i>35,37 {waehrung}</i> <span className="blink">JETZT</span>
          <br />
          <span className="klein">(vorher 117,90, -{rabatt}%)</span>
        </div>
  );
}
