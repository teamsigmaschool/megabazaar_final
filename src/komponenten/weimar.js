export default function Weimar({ waehrung, rabatt }) {
  const unbenutzt = 20;
  return (
        <div className="kachel k2" style={{ background: '#d6fff7', border: '2px dashed red' }}>
          <span className="klein">Art.-Nr. 46928</span>
          <h4>Campingstuhl wackelig</h4>
          <p className="preis">NUR 93,27 {waehrung}</p>
          <small>statt 310,90 (-{rabatt}%)</small>
        </div>
  );
}
