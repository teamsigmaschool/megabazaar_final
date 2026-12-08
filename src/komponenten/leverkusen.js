// alt: <font color='red'>
export default function Leverkusen({ waehrung, rabatt }) {
  return (
        <div className="kachel k2" style={{ background: '#ffd0d0', border: '2px dashed red' }}>
          <span className="klein">Art.-Nr. 4027</span>
          <h4>Grillanzünder</h4>
          <p className="preis">NUR 75,27 {waehrung}</p>
          <small>statt 250,90 (-{rabatt}%)</small>
        </div>
  );
}
