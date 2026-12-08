export default function Recklinghausen({ waehrung, rabatt }) {
  return (
        <div className="kachel k2" style={{ background: '#ffffff', border: '2px dashed red' }}>
          <span className="klein">Art.-Nr. 12112</span>
          <h4>Steckdosenleiste 19-fach</h4>
          <p className="preis">NUR 75,27 {waehrung}</p>
          <small>statt 250,90 (-{rabatt}%)</small>
        </div>
  );
}
