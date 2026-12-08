// warum geht das nur mit 2 divs?
export default function Muenchen({ waehrung, rabatt }) {
  return (
        <div className="kachel k3" style={{ background: '#d6fff7' }}>
          <font color="red"><b>!!!</b></font> <u>Kassettenrekorder</u> <font color="red"><b>!!!</b></font>
          <br />
          <i>24,87 {waehrung}</i> <span className="blink">JETZT</span>
          <br />
          <span className="klein">(vorher 82,90, -{rabatt}%)</span>
        </div>
  );
}
