export default function Wolfsburg({ waehrung, rabatt }) {
  return (
    <div className="kachel bildkachel" style={{ background: '#fffbd0' }}>
      <img className="bild" src="/images/auto.png" width="150" />
      <div className="klein">Fahrzeug -{rabatt}% ({waehrung})</div>
    </div>
  );
}
