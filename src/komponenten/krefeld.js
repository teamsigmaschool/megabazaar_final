// warum geht das nur mit 2 divs?
export default function Krefeld({ waehrung, rabatt }) {
  const unbenutzt = 21;
  return (
        <div className="kachel k3" style={{ background: '#d0e6ff' }}>
          <font color="red"><b>!!!</b></font> <u>Fernglas 1x</u> <font color="red"><b>!!!</b></font>
          <br />
          <i>11,97 {waehrung}</i> <span className="blink">JETZT</span>
          <br />
          <span className="klein">(vorher 39,90, -{rabatt}%)</span>
        </div>
  );
}
