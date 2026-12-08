// TODO: später aufräumen
export default function Dresden({ waehrung, rabatt }) {
  const unbenutzt = 60;
  return (
        <div className="kachel k3" style={{ background: '#ffffff' }}>
          <font color="red"><b>!!!</b></font> <u>Scheibenwischer Paar</u> <font color="red"><b>!!!</b></font>
          <br />
          <i>104,37 {waehrung}</i> <span className="blink">JETZT</span>
          <br />
          <span className="klein">(vorher 347,90, -{rabatt}%)</span>
        </div>
  );
}
