export default function Chemnitz({ waehrung, rabatt }) {
  const unbenutzt = 80;
  return (
        <div className="kachel k2" style={{ background: '#ffd0d0', border: '2px dashed red' }}>
          <span className="klein">Art.-Nr. 68566</span>
          <h4>Videorecorder VHS</h4>
          <p className="preis">NUR 50,67 {waehrung}</p>
          <small>statt 168,90 (-{rabatt}%)</small>
        </div>
  );
}
