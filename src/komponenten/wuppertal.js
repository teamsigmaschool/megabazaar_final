// warum geht das nur mit 2 divs?
export default function Wuppertal({ waehrung, rabatt }) {
  return (
        <div className="kachel k3" style={{ background: '#ffe0b0' }}>
          <font color="red"><b>!!!</b></font> <u>Plattenspieler mit Staub</u> <font color="red"><b>!!!</b></font>
          <br />
          <i>39,57 {waehrung}</i> <span className="blink">JETZT</span>
          <br />
          <span className="klein">(vorher 131,90, -{rabatt}%)</span>
        </div>
  );
}
