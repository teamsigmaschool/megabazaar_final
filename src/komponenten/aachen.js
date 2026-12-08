// warum geht das nur mit 2 divs?
export default function Aachen({ waehrung, rabatt }) {
  return (
        <div className="kachel k3" style={{ background: '#ffe9a8' }}>
          <font color="red"><b>!!!</b></font> <u>Mauszeiger Aufkleber</u> <font color="red"><b>!!!</b></font>
          <br />
          <i>102,27 {waehrung}</i> <span className="blink">JETZT</span>
          <br />
          <span className="klein">(vorher 340,90, -{rabatt}%)</span>
        </div>
  );
}
