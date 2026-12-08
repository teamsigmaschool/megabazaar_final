// nicht anfassen!!!
export default function Gelsenkirchen({ waehrung, rabatt }) {
  return (
        <div className="kachel k3" style={{ background: '#f3d0ff' }}>
          <font color="red"><b>!!!</b></font> <u>Ventilator Orkan</u> <font color="red"><b>!!!</b></font>
          <br />
          <i>29,67 {waehrung}</i> <span className="blink">JETZT</span>
          <br />
          <span className="klein">(vorher 98,90, -{rabatt}%)</span>
        </div>
  );
}
