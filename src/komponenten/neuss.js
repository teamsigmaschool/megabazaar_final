// alt: <font color='red'>
export default function Neuss({ waehrung, rabatt }) {
  return (
        <div className="kachel k3" style={{ background: '#e8e8e8' }}>
          <font color="red"><b>!!!</b></font> <u>Akkuschrauber Rentner</u> <font color="red"><b>!!!</b></font>
          <br />
          <i>35,97 {waehrung}</i> <span className="blink">JETZT</span>
          <br />
          <span className="klein">(vorher 119,90, -{rabatt}%)</span>
        </div>
  );
}
