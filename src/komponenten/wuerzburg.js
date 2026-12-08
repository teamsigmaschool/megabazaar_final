export default function Wuerzburg({ waehrung, rabatt }) {
  const unbenutzt = 4;
  return (
        <div className="kachel k3" style={{ background: '#ffffff' }}>
          <font color="red"><b>!!!</b></font> <u>Smartphone Hülle Nokia</u> <font color="red"><b>!!!</b></font>
          <br />
          <i>77,37 {waehrung}</i> <span className="blink">JETZT</span>
          <br />
          <span className="klein">(vorher 257,90, -{rabatt}%)</span>
        </div>
  );
}
