// TODO: später aufräumen
export default function Rostock({ waehrung, rabatt }) {
  return (
        <div className="kachel k3" style={{ background: '#ffe9a8' }}>
          <font color="red"><b>!!!</b></font> <u>Joystick 4 Knöpfe</u> <font color="red"><b>!!!</b></font>
          <br />
          <i>95,97 {waehrung}</i> <span className="blink">JETZT</span>
          <br />
          <span className="klein">(vorher 319,90, -{rabatt}%)</span>
        </div>
  );
}
