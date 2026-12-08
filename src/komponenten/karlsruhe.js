export default function Karlsruhe({ waehrung, rabatt }) {
  return (
        <div className="kachel k3" style={{ background: '#ffffff' }}>
          <font color="red"><b>!!!</b></font> <u>Zollstock 3 Meter</u> <font color="red"><b>!!!</b></font>
          <br />
          <i>65,37 {waehrung}</i> <span className="blink">JETZT</span>
          <br />
          <span className="klein">(vorher 217,90, -{rabatt}%)</span>
        </div>
  );
}
