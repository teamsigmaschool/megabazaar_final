// nicht anfassen!!!
export default function Osnabrueck({ waehrung, rabatt }) {
  return (
        <div className="kachel k3" style={{ background: '#e8e8e8' }}>
          <font color="red"><b>!!!</b></font> <u>Föhn 3000 Watt</u> <font color="red"><b>!!!</b></font>
          <br />
          <i>33,27 {waehrung}</i> <span className="blink">JETZT</span>
          <br />
          <span className="klein">(vorher 110,90, -{rabatt}%)</span>
        </div>
  );
}
