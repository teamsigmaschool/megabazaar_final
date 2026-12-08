// warum geht das nur mit 2 divs?
export default function Reutlingen({ waehrung, rabatt }) {
  return (
        <div className="kachel k3" style={{ background: '#c9f2c7' }}>
          <font color="red"><b>!!!</b></font> <u>Taschenlampe mit Radio</u> <font color="red"><b>!!!</b></font>
          <br />
          <i>103,17 {waehrung}</i> <span className="blink">JETZT</span>
          <br />
          <span className="klein">(vorher 343,90, -{rabatt}%)</span>
        </div>
  );
}
