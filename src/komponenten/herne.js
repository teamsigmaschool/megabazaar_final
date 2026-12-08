// nicht anfassen!!!
export default function Herne({ waehrung, rabatt }) {
  const unbenutzt = 46;
  return (
        <div className="kachel k2" style={{ background: '#e8e8e8', border: '2px dashed red' }}>
          <span className="klein">Art.-Nr. 22894</span>
          <h4>Fahrradpumpe</h4>
          <p className="preis">NUR 41,67 {waehrung}</p>
          <small>statt 138,90 (-{rabatt}%)</small>
        </div>
  );
}
