// nicht anfassen!!!
export default function Dortmund({ waehrung, rabatt }) {
  return (
        <div className="kachel k3" style={{ background: '#c9f2c7' }}>
          <font color="red"><b>!!!</b></font> <u>USB-Kabel 5m vergoldet</u> <font color="red"><b>!!!</b></font>
          <br />
          <i>12,27 {waehrung}</i> <span className="blink">JETZT</span>
          <br />
          <span className="klein">(vorher 40,90, -{rabatt}%)</span>
        </div>
  );
}
