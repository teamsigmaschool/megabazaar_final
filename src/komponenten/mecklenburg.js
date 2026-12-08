export default function Mecklenburg({ waehrung, rabatt }) {
  return (
    <div className="kachel bildkachel" style={{ background: '#e4ffd9' }}>
      <img className="bild" src="/images/traktor.png" width="150" />
      <div className="klein">Landmaschine -{rabatt}% ({waehrung})</div>
    </div>
  );
}
