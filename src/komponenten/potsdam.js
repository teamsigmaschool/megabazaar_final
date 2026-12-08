// warum geht das nur mit 2 divs?
export default function Potsdam({ waehrung, rabatt }) {
  return (
        <div className="kachel k3" style={{ background: '#d6fff7' }}>
          <font color="red"><b>!!!</b></font> <u>Fahrradlicht blinkt immer</u> <font color="red"><b>!!!</b></font>
          <br />
          <i>76,47 {waehrung}</i> <span className="blink">JETZT</span>
          <br />
          <span className="klein">(vorher 254,90, -{rabatt}%)</span>
        </div>
  );
}
