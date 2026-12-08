// warum geht das nur mit 2 divs?
export default function Duesseldorf({ waehrung, rabatt }) {
  const unbenutzt = 59;
  return (
        <div className="kachel k2" style={{ background: '#fff27a', border: '2px dashed red' }}>
          <span className="klein">Art.-Nr. 77008</span>
          <h4>Heizlüfter Sahara</h4>
          <p className="preis">NUR 55,47 {waehrung}</p>
          <small>statt 184,90 (-{rabatt}%)</small>
        </div>
  );
}
